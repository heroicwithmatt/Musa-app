/**
 * Sample photos for the preview, shown until the creator adds their own.
 * All from Unsplash under the Unsplash License (free for commercial use, no
 * credit required). Sources are listed anyway. Swap for real uploads later.
 *
 * Each sample carries its own cover style so the preview shows the range of
 * looks Musa can make: different type, placement and spacing per cover.
 */
export type CoverStyle = {
  /** Font family, one of the families loaded in App.tsx. */
  family: string;
  /** Font size as a share of the cover width. */
  scale: number;
  /** Where the middle of the text block sits, from the top (0 to 1). */
  y: number;
  align?: 'center' | 'left';
  upper?: boolean;
  /** Letter spacing as a share of the font size. */
  tracking?: number;
  /** Line height as a multiple of the font size. */
  leading?: number;
  /** Text block width as a share of the cover width. */
  width?: number;
  /** How much the photo is darkened behind the text (0 to 1). */
  shade?: number;
  /** A small second line: right under the title, or pinned to the top or bottom edge. */
  sub?: { text: string; place: 'under' | 'top' | 'bottom'; scale?: number; tracking?: number; family?: string };
};

/** A made-up creator shown with a sample cover: a name and a little profile photo. */
export type Creator = { name: string; avatar: number };

/** A framing of the photo: zoom and how far to shift it (share of the frame, -0.5 to 0.5). */
export type Frame = { s: number; x: number; y: number };

/** What opens when a sample cover is tapped: a swipeable carousel or a b-roll reel. */
export type Play =
  | { kind: 'carousel'; caption: string; slides: { title: string; lines?: string[]; frame: Frame }[] }
  | { kind: 'reel'; caption: string; audio: string; shots: { text: string; from: Frame; to: Frame }[] };

export type Sample = { src: number; hook: string; credit: string; style: CoverStyle; who?: Creator; play?: Play };

const HOUSE: CoverStyle = { family: 'Advercase-Regular', scale: 0.066, y: 0.62 };

export const SAMPLES: Sample[] = [
  // The six covers on the welcome screen: 3 women, 2 men, 1 group.
  {
    src: require('../assets/samples/02.jpg'),
    play: {
      kind: 'reel',
      caption: 'Five minutes, four steps, out the door. Save it for the mornings you are running late.',
      audio: 'Original audio · Ella Hart',
      shots: [
        { text: 'My 5 minute everyday makeup', from: { s: 1.05, x: 0, y: 0 }, to: { s: 1.18, x: 0.03, y: 0.02 } },
        { text: '1. Skin tint, fingers only', from: { s: 1.6, x: 0.12, y: 0.16 }, to: { s: 1.75, x: 0.1, y: 0.18 } },
        { text: '2. Cream blush, high on the cheeks', from: { s: 1.45, x: 0.18, y: 0.12 }, to: { s: 1.3, x: 0.12, y: 0.1 } },
        { text: '3. Brow gel, brush up', from: { s: 1.3, x: -0.12, y: 0.08 }, to: { s: 1.45, x: -0.1, y: 0.12 } },
        { text: '4. Lip, and you are done', from: { s: 1.12, x: 0.04, y: -0.02 }, to: { s: 1.0, x: 0, y: 0 } },
      ],
    },
    who: { name: 'Ella Hart', avatar: require('../assets/avatars/02.jpg') },
    hook: 'My 5 minute everyday makeup',
    credit: 'unsplash.com/photos/prLSDm0dCDE',
    style: { ...HOUSE, y: 0.74 },
  },
  {
    src: require('../assets/samples/01.jpg'),
    play: {
      kind: 'carousel',
      caption: 'The exact split I have run for two years. Four days, one hour each. Save it for your next session.',
      slides: [
        { title: 'Monday\nPush', lines: ['Bench press  4 x 8', 'Overhead press  3 x 10', 'Incline dumbbell  3 x 12', 'Dips  3 x as many as you can'], frame: { s: 1.5, x: 0.1, y: 0.12 } },
        { title: 'Wednesday\nPull', lines: ['Deadlift  4 x 5', 'Weighted pull-ups  4 x 6', 'Barbell row  3 x 10', 'Face pulls  3 x 15'], frame: { s: 1.7, x: -0.12, y: -0.05 } },
        { title: 'Friday\nLegs', lines: ['Back squat  4 x 6', 'Romanian deadlift  3 x 10', 'Walking lunges  3 x 12', 'Calf raises  4 x 15'], frame: { s: 1.4, x: 0.15, y: -0.12 } },
        { title: 'Saturday\nArms and core', lines: ['Curls  4 x 12', 'Skull crushers  4 x 12', 'Hanging leg raise  3 x 12', '10 minute walk to finish'], frame: { s: 1.8, x: 0.05, y: 0.2 } },
        { title: 'Same weight\nas last week?\nAdd one rep.', frame: { s: 1.2, x: 0, y: 0 } },
      ],
    },
    who: { name: 'Jack Moreno', avatar: require('../assets/avatars/01.jpg') },
    hook: '4 day split.\nNo fluff.',
    credit: 'unsplash.com/photos/1581009146145-b5ef050c2e1e',
    style: { family: 'InterTight_800ExtraBold', scale: 0.085, y: 0.86, align: 'left', upper: true, tracking: 0.01, leading: 1.0, width: 0.84, shade: 0.34, sub: { text: 'Mon  /  Wed  /  Fri  /  Sat', place: 'under', scale: 0.036, tracking: 0.2 } },
  },
  {
    src: require('../assets/samples/12.jpg'),
    who: { name: 'Sienna Clarke', avatar: require('../assets/avatars/12.jpg') },
    hook: 'Seven days of slow, by the sea',
    credit: 'unsplash.com/photos/1545205597-3d9d02c29597',
    style: { family: 'Italiana_400Regular', scale: 0.062, y: 0.16, upper: true, tracking: 0.16, leading: 1.5, width: 0.86, shade: 0.32, sub: { text: 'Noosa  ·  14 to 21 March  ·  6 spots left', place: 'bottom', scale: 0.034, tracking: 0.12 } },
  },
  {
    src: require('../assets/samples/11.jpg'),
    play: {
      kind: 'carousel',
      caption: 'Nonna made this every Sunday. Three hours, one pot, the whole family at the table. Save it for this weekend.',
      slides: [
        { title: 'What you need', lines: ['500 g beef and pork mince', '2 tins whole tomatoes', '1 onion, 2 garlic cloves', 'A glass of red, a bay leaf', 'Parmesan rind if you have one'], frame: { s: 1.5, x: -0.1, y: 0.15 } },
        { title: 'Start low', lines: ['Soften the onion in olive oil, 10 minutes.', 'Add garlic, then brown the mince hard.', 'Red wine in, let it cook off.'], frame: { s: 1.7, x: 0.1, y: 0.2 } },
        { title: 'Then leave it', lines: ['Crush in the tomatoes by hand.', 'Bay leaf and the parmesan rind.', 'Lid half on, lowest heat, 3 hours.'], frame: { s: 1.4, x: 0.12, y: -0.15 } },
        { title: 'Finish', lines: ['Rigatoni, cooked 1 minute short.', 'Toss it through the sauce in the pot.', 'Too much parmesan is the right amount.'], frame: { s: 1.8, x: -0.05, y: 0.26 } },
        { title: 'Make it Sunday.\nTag me when you do.', frame: { s: 1.15, x: 0, y: 0 } },
      ],
    },
    who: { name: 'Luca Bianchi', avatar: require('../assets/avatars/11.jpg') },
    hook: 'Sunday sauce, start to finish',
    credit: 'unsplash.com/photos/1577219491135-ce391730fb2c',
    style: { family: 'BodoniModa_400Regular', scale: 0.09, y: 0.86, align: 'left', leading: 1.06, width: 0.8, shade: 0.32, sub: { text: 'Ep. 04  —  Nonna\'s ragu', place: 'top', scale: 0.038, tracking: 0.14 } },
  },
  {
    src: require('../assets/samples/13.jpg'),
    play: {
      kind: 'reel',
      caption: 'Tea first, always. Then 60 minutes of lymphatic facial in our little Byron studio. Bookings open, link in bio.',
      audio: 'Slow morning · Salt Skin Studio',
      shots: [
        { text: 'Inside our little Byron Bay facial studio', from: { s: 1.05, x: 0, y: 0 }, to: { s: 1.15, x: 0.02, y: 0.02 } },
        { text: 'Tea first. Always.', from: { s: 1.8, x: -0.2, y: 0.18 }, to: { s: 1.95, x: -0.22, y: 0.2 } },
        { text: '60 minute lymphatic facial', from: { s: 1.5, x: 0.18, y: 0.1 }, to: { s: 1.35, x: 0.15, y: 0.06 } },
        { text: 'Bookings open. Link in bio.', from: { s: 1.2, x: 0, y: -0.05 }, to: { s: 1.05, x: 0, y: 0 } },
      ],
    },
    who: { name: 'Salt Skin Studio', avatar: require('../assets/avatars/13.jpg') },
    hook: 'Inside our little Byron Bay facial studio',
    credit: 'unsplash.com/photos/1630595271375-5073a6c0638b',
    style: { family: 'CormorantGaramond_300Light', scale: 0.1, y: 0.92, leading: 1.0, width: 0.86, shade: 0.24 },
  },

  {
    src: require('../assets/samples/14.jpg'),
    play: {
      kind: 'carousel',
      caption: 'Started with three of us and a rule that nobody gets left behind. Saturdays, 6:30am. Come run with us.',
      slides: [
        { title: 'Week 1', lines: ['Three mates. 5 km.', 'One rule: nobody gets left behind.'], frame: { s: 1.5, x: 0.1, y: 0.05 } },
        { title: 'Week 6', lines: ['40 people turned up.', 'Most had never run 5 km before.'], frame: { s: 1.7, x: -0.12, y: 0.08 } },
        { title: 'What worked', lines: ['Same time, same place, every week.', 'A slow group and a fast group.', 'Coffee after. Always coffee after.'], frame: { s: 1.4, x: 0.14, y: -0.1 } },
        { title: 'Saturdays\n6:30am', lines: ['Meet at the boatshed.', 'All paces. Free. Bring a mate.'], frame: { s: 1.8, x: 0.02, y: 0.18 } },
      ],
    },
    who: { name: 'Northside Run Club', avatar: require('../assets/avatars/14.jpg') },
    hook: 'How we started\na run club',
    credit: 'unsplash.com/photos/1543807535-eceef0bc6599',
    style: { family: 'PlayfairDisplay_400Regular_Italic', scale: 0.085, y: 0.88, leading: 1.12, width: 0.86, shade: 0.32 },
  },
  // The rest of the sample week.
  { src: require('../assets/samples/04.jpg'), hook: 'Things I wish I knew at 22', credit: 'unsplash.com/photos/1494790108377-be9c29b29330', style: HOUSE },
  { src: require('../assets/samples/05.jpg'), hook: 'Golden hour reset, come with me', credit: 'unsplash.com/photos/1507525428034-b723cf961d3e', style: { family: 'CormorantGaramond_400Regular_Italic', scale: 0.075, y: 0.3, leading: 1.1, shade: 0.15 } },
  { src: require('../assets/samples/06.jpg'), hook: 'Rating every cafe on my street', credit: 'unsplash.com/photos/1495474472287-4d71bcdd2085', style: HOUSE },
  { src: require('../assets/samples/07.jpg'), hook: 'A day in my life, city edition', credit: 'unsplash.com/photos/1449824913935-59a10b8d2000', style: { family: 'InterTight_800ExtraBold', scale: 0.06, y: 0.5, upper: true, tracking: 0.08, shade: 0.3 } },
  { src: require('../assets/samples/08.jpg'), hook: 'What I eat in a busy week', credit: 'unsplash.com/photos/1512621776951-a57141f2eefd', style: HOUSE },
  { src: require('../assets/samples/03.jpg'), hook: 'How I started a community from zero', credit: 'unsplash.com/photos/1511632765486-a01980e01a18', style: HOUSE },
  { src: require('../assets/samples/09.jpg'), hook: '3 outfits, 1 jacket', credit: 'unsplash.com/photos/1520975916090-3105956dac38', style: { family: 'BodoniModa_400Regular', scale: 0.08, y: 0.2, shade: 0.2 } },
  { src: require('../assets/samples/10.jpg'), hook: 'The colour I am wearing all summer', credit: 'unsplash.com/photos/1515886657613-9f3515b0c78f', style: HOUSE },
];

export const sample = (i: number) => SAMPLES[((i % SAMPLES.length) + SAMPLES.length) % SAMPLES.length];
