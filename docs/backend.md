# Musa back end

How the app goes from her camera roll to posts on Instagram. Written ahead of the hosting
decision, so it assumes Postgres with auth, private file storage, scheduled jobs and server
functions. Supabase gives all four in one place, which is the current suggestion, but nothing
here locks us in.

## The pieces

1. **Database** (`backend/sql/001_schema.sql`). Profiles, Get to know me answers, Talk to Musa
   notes, her distilled voice, the Instagram connection, her library, posting rhythm, weekly
   plans, posts and referrals. Row level security means each user can only ever read her own rows.
   Instagram tokens have no client access at all.
2. **Storage.** Two private buckets: `moments/<user>/` for what she adds, `renders/<user>/` for
   finished reels and slides. Meta needs a public URL while it builds a post, so the publisher hands
   it a signed link that lasts an hour.
3. **Tagger.** When a moment lands, a vision model tags it (scene, outfit, light, where her face
   is, mood) and writes the tags to `moments.tags`. That's what lets the planner pick the right clip.
4. **Voice builder.** After onboarding and whenever she answers more questions or keeps facts from
   Talk to Musa, an AI pass rewrites `voice_profiles`: a short summary of who she is, phrases she
   uses and topics to avoid. Every post is written from this.
5. **Planner.** Once a week (Saturday night her time), it writes next week: picks formats from the
   trend list for her niche, matches moments, writes hooks and captions in her voice, and picks
   audio from the Instagram Audio API. It respects holiday mode, her rhythm and the ease-in.
   The writing half is built in `backend/writer/`: `slots.ts` sets the week's slots and focuses, `prompt.ts`
   holds the prompt, `write.ts` calls Claude, and `checks.ts` tests every post against the playbook and sends
   a week back once if it breaks a rule. `backend/writer/eval/` is the quality test: 12 made-up creators, the
   weeks written for them, and a runner. After any prompt change, run it again and read the posts.
   Not covered yet: the voice builder (the writer reads the raw answers), trend research, and saving slides,
   style and the questions for the creator to the database.
6. **Renderer.** Cuts and colour-grades clips, places text away from her face, sets slides for
   carousels. Output goes to `renders/`.
7. **Publisher** (`backend/publisher/`). Runs every few minutes. Takes approved posts that are due,
   creates the Instagram container, waits until Meta has processed it, publishes, and records the
   result. Rate limits and outages go back in the queue. Anything else fails the post and sends her a
   notification. Covered by 8 tests (`npx tsx --test backend/publisher/publisher.test.ts`).
8. **Notifications.** Expo push: "your week is ready to approve", "12 new moments to add", and
   anything that needs her (reconnect Instagram, a post failed).

## A week in her life

| When | What happens |
| --- | --- |
| Any time | She adds moments. The tagger runs. |
| Friday | Push: new photos since last week, add your favourites before Sunday's plan. |
| Saturday night | Planner writes the week. Renderer makes the posts. |
| Sunday morning | Push: your week is ready. She swipes through, edits or redoes. |
| Through the week | Publisher posts each approved post at its time. |
| Next Saturday | Weekly report (later): what worked, and the next plan leans on it. |

## Instagram rules that shape this

From Meta's content publishing docs (checked 13 Dec 2026):

- Publishing is three calls: create a container, check `status_code` until `FINISHED`, then
  `media_publish`. Containers expire after 24 hours.
- Up to 100 API posts per account in a rolling 24 hours. Musa stays well under that on purpose.
- Reels use `media_type=REELS`; trial reels add `trial_params` with a graduation strategy.
  Carousels are up to 10 children.
- Permissions: `instagram_basic`, `instagram_content_publish`, `pages_read_engagement`.
- Long-lived tokens last about 60 days, so a job refreshes them before they expire.

## Rough running cost per active user per month (estimates to test in the beta)

| Item | Estimate (AUD) |
| --- | --- |
| AI writing (voice profile, weekly plan, captions) | $1 to $3 |
| Tagging photos and clips | $0.50 to $1.50 |
| Video rendering | $2 to $6 |
| Storage and bandwidth | $0.50 to $2 |
| Hosting share | $0.50 to $1 |
| **Total** | **$4.50 to $13.50** |

That sits inside the $5 to $15 in the business plan. Rendering is the number to watch, which is
why a storage cap per plan makes sense.

## What needs Matt before it can go live

- Pick the host (Supabase suggested) and create the account.
- Meta developer app, business verification and app review (see the Meta thread).
- An AI provider account and key, plus a video rendering service.
- Apple Developer account for push notifications and TestFlight.
