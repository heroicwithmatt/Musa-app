import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { Brand, useBrand } from './state';

export type Post = {
  id: string;
  day: number;
  time: string;
  kind: string;
  hook: string;
  caption: string;
  audio: string;
  clip?: number;
  edited?: boolean;
  status: 'waiting' | 'approved' | 'redo';
};

export const SLOTS = [
  { time: '7:00am', kind: 'Carousel' },
  { time: '12:00pm', kind: 'Reel' },
  { time: '6:00pm', kind: 'Image with text' },
  { time: '8:30pm', kind: 'Reel' },
];

/** The three post types a creator can pick from. */
export const KINDS = ['Carousel', 'Image with text', 'Reel'] as const;

export function audioFor(kind: string, n: number) {
  if (kind === 'Carousel') return 'Carousel · 6 slides';
  if (kind === 'Image with text') return 'Single image · text on photo';
  return `Trending audio · ${TRACKS[n % 3].toLowerCase()}`;
}

// Sample hooks until the AI writer is connected.
export const HOOKS = [
  '5 things I stopped doing to feel calmer',
  'Slow mornings in my era of peace',
  'Nobody tells you this about your 20s',
  'Golden hour reset, come with me',
  'What I eat in a soft week',
  'The little rituals that changed my year',
  'Romanticise your Tuesday with me',
  'My 3 rules for a calmer phone',
  'A day in my life, the slow version',
  'Outfits that feel like a holiday',
  'How I plan a week I actually like',
  'Sunday reset, start to finish',
  'Things that make my home feel like a hotel',
  'If you need a sign to slow down',
];
const TRAVEL_HOOKS = [
  'Come with me to {place}',
  'What I packed for {place}',
  'A slow morning in {place}',
  'Where I ate in {place}',
  '{place}, but make it soft',
  'Things nobody tells you about {place}',
  'My favourite corner of {place}',
];
export const CAPTIONS = [
  "You're allowed to slow down.\nSave this for the days you forget.",
  'Small things, done slowly, add up.\nWhich one are you trying first?',
  'Soft life is a choice you make daily.\nSend this to someone who needs it.',
];
export const TRACKS = ['Soft acoustic', 'Lo-fi piano', 'Summer house', 'Dreamy indie', 'Slow R&B', 'French cafe'];

/** New accounts build up over four weeks so Instagram doesn't flag a sudden burst of posts. */
export function postsPerDay(b: Brand) {
  const wanted = Math.min(b.perDay, maxPerDay(b.plan));
  if (!b.rampUp) return wanted;
  const cap = [1, 1, 2, 4][Math.min(b.accountWeek, 4) - 1];
  return Math.min(wanted, cap);
}

/** Base Musa posts up to 2 a day. Musa Muse goes up to 4. */
export const BASE_MAX_PER_DAY = 2;
export function maxPerDay(plan: Brand['plan']) {
  return plan === 'muse' ? 4 : BASE_MAX_PER_DAY;
}

function buildWeek(b: Brand): Post[] {
  if (b.away.mode === 'pause') return [];
  const travel = b.away.mode === 'travel' && b.away.place.trim();
  const out: Post[] = [];
  let n = 0;
  const perDay = postsPerDay(b);
  b.days.forEach((on, day) => {
    if (!on) return;
    SLOTS.slice(0, perDay).forEach((sl, k) => {
      const kind = b.slotKinds?.[k] ?? sl.kind;
      const trial = b.trialReels && b.plan === 'muse' && kind === 'Reel' && day % 2 === 0;
      const hook = travel
        ? TRAVEL_HOOKS[n % TRAVEL_HOOKS.length].replace('{place}', b.away.place.trim())
        : HOOKS[n % HOOKS.length];
      out.push({
        id: `${day}-${k}`,
        day,
        time: sl.time,
        kind: trial ? 'Trial reel' : kind,
        hook,
        caption: CAPTIONS[n % CAPTIONS.length],
        audio: audioFor(kind, n),
        status: 'waiting',
      });
      n++;
    });
  });
  return out;
}

// One shared plan for every screen, rebuilt when the settings that shape it change.
const plan = { store: [] as Post[], sig: '' };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const snapshot = () => plan.store;

export function resetPlan() {
  plan.sig = '';
  plan.store = [];
  emit();
}

export function usePlan() {
  const { brand } = useBrand();
  const next = JSON.stringify([brand.days, brand.perDay, brand.rampUp, brand.accountWeek, brand.away, brand.trialReels, brand.plan, brand.slotKinds]);
  const stored = useSyncExternalStore(subscribe, snapshot, snapshot);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fresh = useMemo(() => buildWeek(brand), [next]);
  useEffect(() => {
    if (plan.sig !== next) {
      plan.sig = next;
      plan.store = fresh;
      emit();
    }
  }, [next, fresh]);
  const posts = plan.sig === next ? stored : fresh;

  const update = (id: string, status: Post['status']) => {
    const hit = plan.store.find((p) => p.id === id);
    if (!hit) return;
    // A redo goes to the back of the queue. The real app writes a fresh version first.
    plan.store =
      status === 'redo'
        ? [...plan.store.filter((p) => p.id !== id), { ...hit, status }]
        : plan.store.map((p) => (p.id === id ? { ...p, status } : p));
    emit();
  };
  const edit = (id: string, patch: Partial<Post>) => {
    plan.store = plan.store.map((p) => (p.id === id ? { ...p, ...patch, edited: true } : p));
    emit();
  };
  return { posts, update, edit };
}

export const clipIndex = (p: Post) => p.clip ?? Number(p.id.split('-')[0]) * 4 + Number(p.id.split('-')[1]);
