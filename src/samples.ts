/**
 * Sample photos for the preview, shown until the creator adds their own.
 * All from Unsplash under the Unsplash License (free for commercial use, no
 * credit required). We credit them here anyway. Swap for real uploads later.
 */
export const SAMPLES: { src: number; hook: string; credit: string; y?: number }[] = [
  { src: require('../assets/samples/02.jpg'), hook: 'My 5 minute everyday makeup, step by step', credit: 'unsplash.com/photos/prLSDm0dCDE', y: 0.66 },
  { src: require('../assets/samples/03.jpg'), hook: 'How I started a community from zero', credit: 'unsplash.com/photos/1511632765486-a01980e01a18' },
  { src: require('../assets/samples/01.jpg'), hook: 'This is my 4 day gym split. No fluff, just what works', credit: 'unsplash.com/photos/1581009146145-b5ef050c2e1e' },
  { src: require('../assets/samples/04.jpg'), hook: 'Things I wish I knew at 22', credit: 'unsplash.com/photos/1494790108377-be9c29b29330' },
  { src: require('../assets/samples/05.jpg'), hook: 'Golden hour reset, come with me', credit: 'unsplash.com/photos/1507525428034-b723cf961d3e' },
  { src: require('../assets/samples/06.jpg'), hook: 'Rating every cafe on my street', credit: 'unsplash.com/photos/1495474472287-4d71bcdd2085' },
  { src: require('../assets/samples/07.jpg'), hook: 'A day in my life, city edition', credit: 'unsplash.com/photos/1449824913935-59a10b8d2000' },
  { src: require('../assets/samples/08.jpg'), hook: 'What I eat in a busy week', credit: 'unsplash.com/photos/1512621776951-a57141f2eefd' },
  { src: require('../assets/samples/09.jpg'), hook: '3 outfits, 1 jacket', credit: 'unsplash.com/photos/1520975916090-3105956dac38' },
  { src: require('../assets/samples/10.jpg'), hook: 'The colour I am wearing all summer', credit: 'unsplash.com/photos/1515886657613-9f3515b0c78f' },
];

export const sample = (i: number) => SAMPLES[((i % SAMPLES.length) + SAMPLES.length) % SAMPLES.length];
