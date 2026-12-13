/**
 * Sample photos for the preview, shown until the creator adds their own.
 * All from Unsplash under the Unsplash License (free for commercial use, no
 * credit required). We credit them here anyway. Swap for real uploads later.
 */
export const SAMPLES = [
  { src: require('../assets/samples/01.jpg'), hook: 'Things I wish I knew at 22', credit: 'unsplash.com/photos/1494790108377-be9c29b29330' },
  { src: require('../assets/samples/02.jpg'), hook: 'My 4 day split, no fluff', credit: 'unsplash.com/photos/1541534741688-6078c6bfb5c5' },
  { src: require('../assets/samples/03.jpg'), hook: 'My 5 minute everyday makeup', credit: 'unsplash.com/photos/1487412947147-5cebf100ffc2' },
  { src: require('../assets/samples/04.jpg'), hook: 'Golden hour reset, come with me', credit: 'unsplash.com/photos/1507525428034-b723cf961d3e' },
  { src: require('../assets/samples/05.jpg'), hook: 'Rating every cafe on my street', credit: 'unsplash.com/photos/1495474472287-4d71bcdd2085' },
  { src: require('../assets/samples/06.jpg'), hook: 'A day in my life, city edition', credit: 'unsplash.com/photos/1449824913935-59a10b8d2000' },
  { src: require('../assets/samples/07.jpg'), hook: 'What I eat in a busy week', credit: 'unsplash.com/photos/1512621776951-a57141f2eefd' },
  { src: require('../assets/samples/08.jpg'), hook: '3 outfits, 1 jacket', credit: 'unsplash.com/photos/1520975916090-3105956dac38' },
  { src: require('../assets/samples/09.jpg'), hook: 'How I stopped skipping leg day', credit: 'unsplash.com/photos/1517836357463-d25dfeac3438' },
  { src: require('../assets/samples/10.jpg'), hook: 'The colour I am wearing all summer', credit: 'unsplash.com/photos/1515886657613-9f3515b0c78f' },
];

export const sample = (i: number) => SAMPLES[((i % SAMPLES.length) + SAMPLES.length) % SAMPLES.length];
