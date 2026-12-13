// Instagram publishing through the Instagram API with Facebook Login.
// Flow from Meta's content publishing docs: create a container, wait until it's FINISHED, then publish.
// Containers expire after 24 hours. Accounts can publish up to 100 API posts in a rolling 24 hours,
// but Musa stays far below that on purpose (see ease-in in plan.ts).

export const GRAPH_VERSION = 'v25.0'; // bump with Meta's changelog
const GRAPH = `https://graph.facebook.com/${GRAPH_VERSION}`;

export type Kind = 'reel' | 'trial_reel' | 'carousel' | 'image';

export type PublishJob = {
  igUserId: string;
  token: string;
  kind: Kind;
  caption: string;
  mediaUrls: string[]; // short-lived signed URLs; Meta fetches them while building the container
  audioId?: string;
};

export class GraphError extends Error {
  constructor(
    message: string,
    public code?: number,
    public retryable = false,
  ) {
    super(message);
  }
}

async function call<T>(method: 'GET' | 'POST', path: string, token: string, params: Record<string, string> = {}): Promise<T> {
  const body = new URLSearchParams({ ...params, access_token: token });
  const url = method === 'GET' ? `${GRAPH}${path}?${body}` : `${GRAPH}${path}`;
  const res = await fetch(url, method === 'POST' ? { method, body } : { method });
  const json = (await res.json()) as T & { error?: { message: string; code: number; is_transient?: boolean } };
  if (!res.ok || json.error) {
    const e = json.error;
    // 4 and 17 are rate limits, 2 is a temporary outage: safe to try again later.
    const retryable = !!e?.is_transient || [2, 4, 17].includes(e?.code ?? 0) || res.status >= 500;
    throw new GraphError(e?.message ?? `HTTP ${res.status}`, e?.code, retryable);
  }
  return json;
}

async function container(job: PublishJob, url: string, opts: { child?: boolean } = {}) {
  const isVideo = /\.(mp4|mov)(\?|$)/i.test(url);
  const p: Record<string, string> = {};
  if (opts.child) {
    p.is_carousel_item = 'true';
    if (isVideo) {
      p.media_type = 'VIDEO';
      p.video_url = url;
    } else p.image_url = url;
  } else if (job.kind === 'reel' || job.kind === 'trial_reel') {
    p.media_type = 'REELS';
    p.video_url = url;
    p.caption = job.caption;
    if (job.audioId) p.audio_id = job.audioId; // confirm the exact field against the Audio API docs before launch
    if (job.kind === 'trial_reel') p.trial_params = JSON.stringify({ graduation_strategy: 'SS_PERFORMANCE' });
  } else {
    p.image_url = url;
    p.caption = job.caption;
  }
  const { id } = await call<{ id: string }>('POST', `/${job.igUserId}/media`, job.token, p);
  return id;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Meta suggests checking about once a minute, for up to five minutes. */
async function waitUntilReady(id: string, token: string, tries = 6, gapMs = 60_000) {
  for (let i = 0; i < tries; i++) {
    const { status_code } = await call<{ status_code: string }>('GET', `/${id}`, token, { fields: 'status_code' });
    if (status_code === 'FINISHED') return;
    if (status_code === 'ERROR' || status_code === 'EXPIRED') throw new GraphError(`Container ${status_code.toLowerCase()}`);
    await sleep(gapMs);
  }
  throw new GraphError('Container still processing', undefined, true);
}

export async function remainingToday(igUserId: string, token: string) {
  const r = await call<{ data: { quota_usage: number; config?: { quota_total: number } }[] }>(
    'GET',
    `/${igUserId}/content_publishing_limit`,
    token,
    { fields: 'quota_usage,config' },
  );
  const row = r.data[0];
  return (row?.config?.quota_total ?? 100) - (row?.quota_usage ?? 0);
}

/** Builds the container(s) and publishes. Returns the Instagram media id. */
export async function publish(job: PublishJob, wait = waitUntilReady): Promise<{ containerId: string; mediaId: string }> {
  let containerId: string;
  if (job.kind === 'carousel') {
    if (job.mediaUrls.length < 2 || job.mediaUrls.length > 10) throw new GraphError('A carousel needs 2 to 10 items');
    const children: string[] = [];
    for (const u of job.mediaUrls) children.push(await container(job, u, { child: true }));
    for (const c of children) await wait(c, job.token);
    const r = await call<{ id: string }>('POST', `/${job.igUserId}/media`, job.token, {
      media_type: 'CAROUSEL',
      children: children.join(','),
      caption: job.caption,
    });
    containerId = r.id;
  } else {
    containerId = await container(job, job.mediaUrls[0]);
  }
  await wait(containerId, job.token);
  const { id: mediaId } = await call<{ id: string }>('POST', `/${job.igUserId}/media_publish`, job.token, { creation_id: containerId });
  return { containerId, mediaId };
}
