// What the writer needs to know about one creator, and what it hands back.
// Field names match Brand in src/state.tsx, so the app's saved state maps straight across.

export type Kind = 'Carousel' | 'Image with text' | 'Reel';
export type Focus = 'My story' | "Who it's for" | 'What I know';

/** One photo or clip in the library, with the tags the tagger writes to moments.tags. */
export type LibraryItem = {
  id: string;
  type: 'image' | 'video';
  /** What is in it, in one plain line. */
  scene: string;
  face: boolean;
  candid: boolean;
  /** Text was already burned in when it was filmed or saved. */
  hasText?: boolean;
  /** How many posts ago it was last used. Missing means never. */
  usedPostsAgo?: number;
};

export type WriterBrand = {
  name: string;
  niche: string;
  city: string;
  aesthetic: string;
  feel: string[];
  message: string;
  picture: Record<string, string>;
  /** Get to know me, keyed the way the app saves it: 'story.hardest', 'story.hardest.through'. */
  answers: Record<string, string[]>;
  /** The three story questions from onboarding, keyed as in src/stories.ts. */
  stories?: Record<string, string>;
  /** Facts kept from Talk to Musa, in the creator's own words. */
  notes: string[];
  /** Launches, events and dates they flagged for this week. */
  events: string[];
  plan: 'musa' | 'musaYear' | 'muse';
  days: boolean[];
  perDay: number;
  slotKinds: Kind[];
  away: { mode: 'off' | 'pause' | 'travel'; place: string };
  library: LibraryItem[];
  /** Hooks from the last 15 posts, newest first, so nothing repeats. */
  recentHooks: string[];
};

export type Slot = { id: string; day: string; time: string; kind: Kind; focus: Focus };

export type Slide = { title: string; body: string };

export type WrittenPost = {
  slot: string;
  style: string;
  /** Text on the photo or the first frame. A new line after every full stop. */
  hook: string;
  /** Carousels only, in order. The cover is the hook and is not repeated here. */
  slides: Slide[];
  caption: string;
  /** Library ids. One for a reel or image, one per slide plus the cover for a carousel. */
  media: string[];
  music: string;
};

export type WrittenWeek = { posts: WrittenPost[]; shotList: string[]; questions: string[] };
