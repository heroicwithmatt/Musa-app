// The scheduler. Runs every few minutes (a cron job or a Supabase scheduled function).
// Picks up approved posts that are due, publishes them, and records what happened.
// Kept free of any one database client: pass in the three small functions it needs.

import { GraphError, Kind, publish, remainingToday } from './instagram';

export type DuePost = {
  id: string;
  userId: string;
  kind: Kind;
  caption: string;
  mediaPaths: string[];
  audioId?: string;
  attempts: number;
};

export type Deps = {
  /** Approved posts due now, oldest first, locked so two runs never take the same post. */
  claimDue: (limit: number) => Promise<DuePost[]>;
  /** Her Instagram id and a decrypted token, or null if she has disconnected or it expired. */
  account: (userId: string) => Promise<{ igUserId: string; token: string } | null>;
  /** A signed URL Meta can fetch for the next hour. */
  signedUrl: (path: string) => Promise<string>;
  save: (id: string, patch: { status: string; igContainerId?: string; igMediaId?: string; error?: string; attempts?: number }) => Promise<void>;
  /** Tell her, by push notification, when something needs her. */
  notify: (userId: string, message: string) => Promise<void>;
};

const MAX_ATTEMPTS = 4;

export async function runOnce(d: Deps, batch = 20) {
  const due = await d.claimDue(batch);
  const results: { id: string; ok: boolean; error?: string }[] = [];

  for (const post of due) {
    const acct = await d.account(post.userId);
    if (!acct) {
      await d.save(post.id, { status: 'failed', error: 'Instagram not connected' });
      await d.notify(post.userId, 'Your Instagram needs reconnecting so Musa can keep posting.');
      results.push({ id: post.id, ok: false, error: 'no account' });
      continue;
    }
    try {
      if ((await remainingToday(acct.igUserId, acct.token)) < 1) throw new GraphError('Daily posting limit reached', 4, true);
      const urls = await Promise.all(post.mediaPaths.map(d.signedUrl));
      const r = await publish({ igUserId: acct.igUserId, token: acct.token, kind: post.kind, caption: post.caption, mediaUrls: urls, audioId: post.audioId });
      await d.save(post.id, { status: 'published', igContainerId: r.containerId, igMediaId: r.mediaId });
      results.push({ id: post.id, ok: true });
    } catch (e) {
      const err = e instanceof GraphError ? e : new GraphError(String(e));
      const attempts = post.attempts + 1;
      const giveUp = !err.retryable || attempts >= MAX_ATTEMPTS;
      // Retryable errors go back to approved; the next run tries again.
      await d.save(post.id, { status: giveUp ? 'failed' : 'approved', error: err.message, attempts });
      if (giveUp) await d.notify(post.userId, "One of today's posts couldn't go out. Tap to see what happened.");
      results.push({ id: post.id, ok: false, error: err.message });
    }
  }
  return results;
}
