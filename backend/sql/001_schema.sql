-- Musa back end, first cut. Plain Postgres, written for Supabase (auth.users, RLS, storage),
-- but nothing here depends on Supabase beyond auth.uid() in the policies.

create extension if not exists pgcrypto;

-- One row per user. Mirrors the app's onboarding state.
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '',
  niche text,
  city text,
  aesthetic text,
  font text,
  palette text,
  feel text[] not null default '{}',
  message text,
  picture jsonb not null default '{}',          -- dream escape, drink, dress, home, car, sunday
  stories jsonb not null default '{}',          -- three onboarding stories in their own words, both plans
  plan text not null default 'trial' check (plan in ('trial', 'musa', 'musa_year', 'muse', 'lapsed')),
  trial_ends_at timestamptz,
  talks_used int not null default 0,             -- base plan gets 3 Talk to Musa uses in total
  age_confirmed_at timestamptz,                  -- 18 plus check
  timezone text not null default 'Australia/Brisbane',
  referral_code text unique,
  referred_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

-- Get to know me. One row per answered question, so new packs need no migration.
create table answers (
  user_id uuid references profiles(id) on delete cascade,
  question_key text not null,                    -- e.g. 'story.hardest' or 'story.hardest.through'
  choices text[] not null,
  answered_at timestamptz not null default now(),
  primary key (user_id, question_key)
);

-- Talk to Musa: what she said, and the facts she chose to keep.
create table notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  source text not null check (source in ('voice', 'text')),
  transcript text not null,
  kept_facts text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- Her voice, distilled. Rebuilt by the AI from profile + answers + notes; read when writing posts.
create table voice_profiles (
  user_id uuid primary key references profiles(id) on delete cascade,
  summary text not null,                          -- a paragraph the writer model reads first
  phrases text[] not null default '{}',          -- words she actually uses
  avoid text[] not null default '{}',            -- topics she never posts about
  updated_at timestamptz not null default now()
);

-- Instagram connection (Facebook Login). Tokens are encrypted before they get here.
create table ig_accounts (
  user_id uuid primary key references profiles(id) on delete cascade,
  ig_user_id text not null,
  username text not null,
  fb_page_id text not null,
  token_ciphertext bytea not null,
  token_expires_at timestamptz not null,         -- long-lived tokens last about 60 days
  connected_at timestamptz not null default now(),
  first_post_at timestamptz                      -- starts the four-week ease-in
);

-- Her library. Files live in private storage; this is the index the planner searches.
create table moments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  storage_path text not null,
  kind text not null check (kind in ('image', 'video')),
  duration_ms int,
  taken_at timestamptz,
  tags jsonb not null default '{}',              -- scene, outfit, light, face_position, mood
  starred boolean not null default false,
  used_count int not null default 0,
  added_at timestamptz not null default now()
);
create index moments_user_idx on moments (user_id, added_at desc);

-- Posting settings.
create table rhythms (
  user_id uuid primary key references profiles(id) on delete cascade,
  days boolean[] not null default '{t,t,t,t,t,t,t}',
  per_day int not null default 2 check (per_day between 1 and 4),
  best_times boolean not null default true,
  auto_post boolean not null default true,
  trial_reels boolean not null default true,
  ease_in boolean not null default true,
  away_mode text not null default 'off' check (away_mode in ('off', 'pause', 'travel')),
  away_place text
);

create table weeks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  starts_on date not null,
  status text not null default 'drafting' check (status in ('drafting', 'ready', 'scheduled', 'done')),
  unique (user_id, starts_on)
);

create table posts (
  id uuid primary key default gen_random_uuid(),
  week_id uuid not null references weeks(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  kind text not null check (kind in ('reel', 'trial_reel', 'carousel', 'image')),
  scheduled_for timestamptz not null,
  hook text not null,
  caption text not null,
  moment_ids uuid[] not null,                    -- one for a reel or image, up to 10 for a carousel
  render_path text,                              -- finished video or slides in storage
  audio_id text,                                 -- from the Instagram Audio API
  status text not null default 'waiting'
    check (status in ('waiting', 'approved', 'redo', 'publishing', 'published', 'failed', 'skipped')),
  edited boolean not null default false,
  ig_container_id text,
  ig_media_id text,
  error text,
  attempts int not null default 0,
  updated_at timestamptz not null default now()
);
create index posts_due_idx on posts (status, scheduled_for);

create table referrals (
  code text not null,
  inviter uuid not null references profiles(id) on delete cascade,
  invitee uuid not null references profiles(id) on delete cascade unique,
  rewarded_at timestamptz,                       -- set when the invitee pays after the trial
  created_at timestamptz not null default now()
);

-- Row level security: she can only ever see her own rows.
do $$
declare t text;
begin
  foreach t in array array['answers','notes','voice_profiles','moments','rhythms','weeks','posts'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy own_rows on %I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

alter table profiles enable row level security;
create policy own_profile on profiles for all using (id = auth.uid()) with check (id = auth.uid());

-- Tokens never leave the server: no client policy at all on ig_accounts.
alter table ig_accounts enable row level security;

alter table referrals enable row level security;
create policy see_own_referrals on referrals for select using (inviter = auth.uid() or invitee = auth.uid());

-- Delete my account: removing the auth user cascades through every table above.
-- Storage files under moments/<user_id>/ and renders/<user_id>/ are removed by the same server function.
