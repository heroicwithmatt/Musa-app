// Run: npx tsx --test backend/publisher/publisher.test.ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { publish } from './instagram';
import { runOnce, type Deps } from './run';

type Call = { method: string; url: string; params: Record<string, string> };

function fakeGraph(handler: (c: Call) => unknown) {
  const calls: Call[] = [];
  globalThis.fetch = (async (input: string, init?: { method?: string; body?: URLSearchParams }) => {
    const method = init?.method ?? 'GET';
    const u = new URL(input);
    const params = Object.fromEntries((method === 'GET' ? u.searchParams : init!.body!).entries());
    const call = { method, url: u.pathname, params };
    calls.push(call);
    const out = handler(call);
    const status = (out as { __status?: number })?.__status ?? 200;
    return new Response(JSON.stringify(out), { status });
  }) as typeof fetch;
  return calls;
}

const noWait = async () => {};

test('a reel makes one container and publishes it', async () => {
  const calls = fakeGraph((c) => (c.url.endsWith('/media_publish') ? { id: 'M1' } : { id: 'C1' }));
  const r = await publish({ igUserId: 'IG', token: 't', kind: 'reel', caption: 'hi', mediaUrls: ['https://x/a.mp4'] }, noWait);
  assert.deepEqual(r, { containerId: 'C1', mediaId: 'M1' });
  assert.equal(calls[0].params.media_type, 'REELS');
  assert.equal(calls[0].params.video_url, 'https://x/a.mp4');
  assert.equal(calls[1].params.creation_id, 'C1');
});

test('a trial reel sends trial_params', async () => {
  const calls = fakeGraph((c) => (c.url.endsWith('/media_publish') ? { id: 'M' } : { id: 'C' }));
  await publish({ igUserId: 'IG', token: 't', kind: 'trial_reel', caption: 'x', mediaUrls: ['https://x/a.mp4'] }, noWait);
  assert.match(calls[0].params.trial_params, /SS_PERFORMANCE/);
});

test('a carousel makes children, then a parent with them', async () => {
  let n = 0;
  const calls = fakeGraph((c) => (c.url.endsWith('/media_publish') ? { id: 'M' } : { id: `C${++n}` }));
  await publish({ igUserId: 'IG', token: 't', kind: 'carousel', caption: 'x', mediaUrls: ['https://x/1.jpg', 'https://x/2.jpg', 'https://x/3.mp4'] }, noWait);
  assert.equal(calls.filter((c) => c.params.is_carousel_item === 'true').length, 3);
  assert.equal(calls[2].params.media_type, 'VIDEO');
  const parent = calls.find((c) => c.params.media_type === 'CAROUSEL')!;
  assert.equal(parent.params.children, 'C1,C2,C3');
  assert.equal(calls.at(-1)!.params.creation_id, 'C4');
});

test('a carousel of one is refused before calling Meta', async () => {
  const calls = fakeGraph(() => ({ id: 'C' }));
  await assert.rejects(publish({ igUserId: 'IG', token: 't', kind: 'carousel', caption: 'x', mediaUrls: ['https://x/1.jpg'] }, noWait));
  assert.equal(calls.length, 0);
});

function deps(over: Partial<Deps> = {}) {
  const saved: Record<string, unknown>[] = [];
  const told: string[] = [];
  const d: Deps = {
    claimDue: async () => [{ id: 'P1', userId: 'U', kind: 'image', caption: 'c', mediaPaths: ['a.jpg'], attempts: 0 }],
    account: async () => ({ igUserId: 'IG', token: 't' }),
    signedUrl: async (p) => `https://cdn/${p}`,
    save: async (id, patch) => void saved.push({ id, ...patch }),
    notify: async (_u, m) => void told.push(m),
    ...over,
  };
  return { d, saved, told };
}

test('runOnce publishes a due post', async () => {
  fakeGraph((c) =>
    c.url.endsWith('content_publishing_limit')
      ? { data: [{ quota_usage: 1, config: { quota_total: 100 } }] }
      : c.url.endsWith('/media_publish')
        ? { id: 'M9' }
        : c.params.fields === 'status_code'
          ? { status_code: 'FINISHED' }
          : { id: 'C9' },
  );
  const { d, saved } = deps();
  const r = await runOnce(d);
  assert.equal(r[0].ok, true);
  assert.deepEqual(saved[0], { id: 'P1', status: 'published', igContainerId: 'C9', igMediaId: 'M9' });
});

test('a rate limit puts the post back for the next run', async () => {
  fakeGraph(() => ({ __status: 400, error: { message: 'Too many calls', code: 4 } }));
  const { d, saved, told } = deps();
  await runOnce(d);
  assert.equal(saved[0].status, 'approved');
  assert.equal(saved[0].attempts, 1);
  assert.equal(told.length, 0);
});

test('a hard error fails the post and tells her', async () => {
  fakeGraph(() => ({ __status: 400, error: { message: 'Bad media', code: 100 } }));
  const { d, saved, told } = deps();
  await runOnce(d);
  assert.equal(saved[0].status, 'failed');
  assert.equal(told.length, 1);
});

test('a disconnected account fails the post and asks her to reconnect', async () => {
  const { d, saved, told } = deps({ account: async () => null });
  await runOnce(d);
  assert.equal(saved[0].status, 'failed');
  assert.match(told[0], /reconnect/);
});
