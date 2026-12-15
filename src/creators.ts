/**
 * Six sample creators for the welcome screen. Tapping a name opens their week:
 * six posts, three carousels and three b-roll reels, all in that creator's own
 * cover style. Footage and photos are Pexels clips and stills (Pexels License,
 * free for commercial use, no credit needed). Ids are listed in credit anyway.
 */
import { HOUSE, SAMPLES, type CoverStyle, type Sample } from './samples';

export type WeekPost = { when: string; sample: Sample };
export type CreatorWeek = { id: string; name: string; handle: string; niche: string; avatar: number; cover: number; posts: WeekPost[] };

const F = { s: 1, x: 0, y: 0 };

function reel(hook: string, style: CoverStyle, video: number, src: number, caption: string, credit: string): Sample {
  return { src, hook, style, credit: `pexels.com/video/${credit}`, play: { kind: 'reel', caption, video, credit: `pexels.com/video/${credit}` } };
}

function car(hook: string, style: CoverStyle, src: number, caption: string, slides: { title: string; lines?: string[]; src: number }[]): Sample {
  return { src, hook, style, credit: 'pexels.com (video stills)', play: { kind: 'carousel', caption, slides: slides.map((x) => ({ ...x, frame: F })) } };
}

const week = (posts: Sample[]): WeekPost[] =>
  posts.map((sample, i) => ({ when: ['Mon 7am', 'Tue 6pm', 'Wed 7am', 'Thu 6pm', 'Fri 7am', 'Sat 9am'][i], sample }));

// Each creator keeps one cover look across the week, like a real page does.
const spa: CoverStyle = { family: 'CormorantGaramond_300Light', scale: 0.1, y: 0.9, leading: 1.0, width: 0.86, shade: 0.38 };
const jack: CoverStyle = { family: 'InterTight_800ExtraBold', scale: 0.085, y: 0.86, align: 'left', upper: true, tracking: 0.01, leading: 1.0, width: 0.84, shade: 0.34 };
const sienna: CoverStyle = { family: 'Italiana_400Regular', scale: 0.062, y: 0.16, upper: true, tracking: 0.16, leading: 1.5, width: 0.86, shade: 0.44 };
const luca: CoverStyle = { family: 'BodoniModa_400Regular', scale: 0.09, y: 0.86, align: 'left', leading: 1.06, width: 0.8, shade: 0.32 };
const ella: CoverStyle = { ...HOUSE, y: 0.86 };
const run: CoverStyle = { family: 'PlayfairDisplay_400Regular_Italic', scale: 0.085, y: 0.86, leading: 1.12, width: 0.86, shade: 0.38 };

const w = {
  spaP: [require('../assets/week/spa-p1.jpg'), require('../assets/week/spa-p2.jpg'), require('../assets/week/spa-p3.jpg'), require('../assets/week/spa-p4.jpg'), require('../assets/week/spa-p5.jpg'), require('../assets/week/spa-p6.jpg'), require('../assets/week/spa-p7.jpg'), require('../assets/week/spa-p8.jpg')],
  gymP: [require('../assets/week/gym-p1.jpg'), require('../assets/week/gym-p2.jpg'), require('../assets/week/gym-p3.jpg'), require('../assets/week/gym-p6.jpg'), require('../assets/week/gym-p7.jpg'), require('../assets/week/gym-p8.jpg')],
  yogaP: [require('../assets/week/yoga-p1.jpg'), require('../assets/week/yoga-p2.jpg'), require('../assets/week/yoga-p3.jpg'), require('../assets/week/yoga-p4.jpg'), require('../assets/week/yoga-p5.jpg'), require('../assets/week/yoga-p6.jpg'), require('../assets/week/yoga-p7.jpg'), require('../assets/week/yoga-p8.jpg')],
  cookP: [require('../assets/week/cook-c1.jpg'), require('../assets/week/cook-c2.jpg'), require('../assets/week/cook-c3.jpg'), require('../assets/week/cook-c4.jpg'), require('../assets/week/cook-c5.jpg'), require('../assets/week/cook-c6.jpg')],
  ellaP: [require('../assets/week/ella-p1.jpg'), require('../assets/week/ella-p2.jpg'), require('../assets/week/ella-p3.jpg'), require('../assets/week/ella-p4.jpg'), require('../assets/week/ella-p5.jpg'), require('../assets/week/ella-p6.jpg'), require('../assets/week/ella-p7.jpg'), require('../assets/week/ella-p8.jpg')],
  runP: [require('../assets/week/run-p1.jpg'), require('../assets/week/run-p2.jpg'), require('../assets/week/run-p3.jpg'), require('../assets/week/run-p4.jpg'), require('../assets/week/run-p5.jpg'), require('../assets/week/run-p6.jpg'), require('../assets/week/run-p7.jpg')],
};

const S = SAMPLES;

export const CREATORS: CreatorWeek[] = [
  {
    id: 'spa',
    name: 'Salt Skin Studio',
    handle: '@saltskinstudio',
    niche: 'Facial studio, Byron Bay',
    avatar: require('../assets/avatars/13.jpg'),
    cover: S[0].src,
    posts: week([
      S[0],
      car('What happens in a 60 minute facial', spa, w.spaP[0], 'Every step, start to finish. Save it for your first visit.', [
        { title: 'Cleanse', lines: ['Two rounds, warm hands, no rushing.'], src: w.spaP[1] },
        { title: 'Massage', lines: ['Lymphatic work to drain and lift.', 'This is the part people fall asleep in.'], src: w.spaP[2] },
        { title: 'Mask and rest', lines: ['Fifteen quiet minutes.', 'Warm towels, soft music.'], src: w.spaP[3] },
        { title: 'Glow', lines: ['SPF on before you leave.', 'Bookings open, link in bio.'], src: w.spaP[0] },
      ]),
      reel('Morning walk before the first client', spa, require('../assets/week/spa-r2.mp4'), require('../assets/week/spa-r2.jpg'), 'Lighthouse loop, then coffee, then faces. Best commute in Australia.', '37481840'),
      car('3 things we tell every client', spa, w.spaP[4], 'The basics matter more than any serum. Save this one.', [
        { title: 'SPF, every day', lines: ['Even when it is cloudy.', 'Even in winter.'], src: w.spaP[5] },
        { title: 'Water first', lines: ['Your skin notices before you do.'], src: w.spaP[6] },
        { title: 'Less is more', lines: ['Three good products beat ten.', 'Ask us which three.'], src: w.spaP[4] },
      ]),
      reel('Restocking the shelves', spa, require('../assets/week/spa-r3.mp4'), require('../assets/week/spa-r3.jpg'), 'Small batch, Australian made, and we use every one in the room.', '7316385'),
      car('December bookings are open', spa, w.spaP[7], 'Christmas fills fast. Grab a spot before the holidays.', [
        { title: 'Open Tuesday\nto Saturday', lines: ['9am to 5pm.', 'Late nights on Thursdays.'], src: w.spaP[6] },
        { title: 'New to us?', lines: ['Start with the 60 minute facial.', 'We will tailor it on the day.'], src: w.spaP[2] },
        { title: 'Book now', lines: ['Link in bio.', 'Gift cards at the front desk.'], src: w.spaP[7] },
      ]),
    ]),
  },
  {
    id: 'jack',
    name: 'Jack Moreno',
    handle: '@jackmoreno',
    niche: 'Strength training',
    avatar: require('../assets/avatars/01.jpg'),
    cover: S[1].src,
    posts: week([
      S[1],
      reel('Deadlift day.\nSlow and heavy.', jack, require('../assets/week/gym-r1.mp4'), require('../assets/week/gym-r1.jpg'), 'Brace, push the floor away, stand tall. Same weight as last week, cleaner reps.', '20559800'),
      car('5 form fixes\nthat added 20 kg', jack, w.gymP[0], 'None of these are fancy. All of them work. Save it for your next session.', [
        { title: 'Brace first', lines: ['Big breath into your belly before every rep.'], src: w.gymP[3] },
        { title: 'Slow down', lines: ['Three seconds on the way down.', 'You get stronger in the control.'], src: w.gymP[4] },
        { title: 'Full range', lines: ['Half reps build half the muscle.'], src: w.gymP[2] },
        { title: 'Grip it hard', lines: ['Squeeze the bar like it owes you money.'], src: w.gymP[1] },
        { title: 'Sleep', lines: ['Eight hours does more than any supplement.'], src: w.gymP[5] },
      ]),
      reel('Curls to finish.\nNo ego.', jack, require('../assets/week/gym-r2.mp4'), require('../assets/week/gym-r2.jpg'), 'Light weight, full squeeze, slow on the way down. Arms grow from the boring stuff.', '35585588'),
      car('If I was starting\nagain at 18', jack, w.gymP[5], 'What I would tell my younger self on day one.', [
        { title: 'Pick a plan', lines: ['Stick to it for 12 weeks.', 'Program hopping is why you stall.'], src: w.gymP[0] },
        { title: 'Eat enough', lines: ['Protein at every meal.', 'You cannot build from nothing.'], src: w.gymP[2] },
        { title: 'Write it down', lines: ['Beat last week by one rep.', 'That is the whole secret.'], src: w.gymP[4] },
      ]),
      reel('Walk it off.\nCome back Monday.', jack, require('../assets/week/gym-r3.mp4'), require('../assets/week/gym-r3.jpg'), 'Farmer carries to finish the week. Grip, core and a bit of humility.', '35585591'),
    ]),
  },
  {
    id: 'luca',
    name: 'Luca Bianchi',
    handle: '@lucacooks',
    niche: 'Home cooking',
    avatar: require('../assets/avatars/11.jpg'),
    cover: S[3].src,
    posts: week([
      S[3],
      car("Nonna's ragu,\nthe recipe", luca, w.cookP[0], 'Three hours, one pot. Save it for Sunday.', [
        { title: 'The base', lines: ['Onion, carrot, celery.', 'Low heat, 20 minutes, be patient.'], src: w.cookP[0] },
        { title: 'The meat', lines: ['Half beef, half pork.', 'Brown it properly.'], src: w.cookP[1] },
        { title: 'The wait', lines: ['Tomatoes, a splash of milk, lid on.', 'Three hours on the lowest heat.'], src: w.cookP[2] },
        { title: 'To serve', lines: ['Fresh pasta, parmesan, done.'], src: w.cookP[3] },
      ]),
      reel('Market haul\nto bench', luca, require('../assets/week/cook-r2.mp4'), require('../assets/week/cook-r2.jpg'), 'Whatever looks best at the market decides dinner. This week, tomatoes.', '12691880'),
      car('5 things always\nin my pantry', luca, w.cookP[4], 'With these you are never more than 20 minutes from dinner.', [
        { title: 'Good olive oil', lines: ['The one you actually taste.'], src: w.cookP[1] },
        { title: 'Tinned tomatoes', lines: ['Italian, whole, not diced.'], src: w.cookP[2] },
        { title: 'Dried pasta', lines: ['Bronze cut if you can find it.'], src: w.cookP[3] },
        { title: 'Parmesan and garlic', lines: ['The block, never the shaker.'], src: w.cookP[4] },
      ]),
      reel('Shooting\ntonight\'s dinner', luca, require('../assets/week/cook-r3.mp4'), require('../assets/week/cook-r3.jpg'), 'Two minutes of photos, then it gets eaten hot. Rules are rules.', '12691860'),
      car('Sunday lunch\nfor six', luca, w.cookP[3], 'The menu I cook when everyone comes over.', [
        { title: 'Start', lines: ['Bread, olives, something cold to drink.'], src: w.cookP[1] },
        { title: 'Main', lines: ['A big pot of ragu and fresh pasta.'], src: w.cookP[3] },
        { title: 'Finish', lines: ['Lemon, sugar, a long walk after.'], src: w.cookP[4] },
      ]),
    ]),
  },
  {
    id: 'ella',
    name: 'Ella Hart',
    handle: '@ellahart',
    niche: 'Everyday makeup',
    avatar: require('../assets/avatars/02.jpg'),
    cover: require('../assets/week/ella-p7.jpg'),
    posts: week([
      S[4],
      car('My everyday 5', ella, w.ellaP[0], 'Five products, five minutes. Save it for busy mornings.', [
        { title: 'Skin tint', lines: ['Sheer, with SPF.', 'Fingers are fine.'], src: w.ellaP[4] },
        { title: 'Cream blush', lines: ['Tap it high on the cheeks.'], src: w.ellaP[1] },
        { title: 'Powder', lines: ['Only where you shine.'], src: w.ellaP[2] },
        { title: 'Brows', lines: ['Brush up, set, done.'], src: w.ellaP[6] },
        { title: 'Lip balm', lines: ['A tinted one, always.'], src: w.ellaP[3] },
      ]),
      reel('Golden hour skin', ella, require('../assets/week/ella-r2.mp4'), require('../assets/week/ella-r2.jpg'), 'Hydrate, glow, done. The trick is less product, not more.', '8956128'),
      car('Where to put\nyour blush', ella, w.ellaP[2], 'It changes your whole face. Save this one.', [
        { title: 'Lifted', lines: ['Top of the cheek, blended up to the temple.'], src: w.ellaP[5] },
        { title: 'Fresh', lines: ['Apples of the cheeks, tapped in.'], src: w.ellaP[1] },
        { title: 'Sun kissed', lines: ['Across the nose and cheeks, very light.'], src: w.ellaP[7] },
      ]),
      reel('Getting ready,\nno rush', ella, require('../assets/week/ella-r3.mp4'), require('../assets/week/ella-r3.jpg'), 'Five steps, taking my time. Hair down, window open.', '8956143'),
      car('Your questions,\nanswered', ella, w.ellaP[3], 'You asked, here you go. Keep them coming.', [
        { title: 'Best brush?', lines: ['A fluffy one for powder.', 'That is all you need to start.'], src: w.ellaP[2] },
        { title: 'Oily skin?', lines: ['Powder only on the T zone.'], src: w.ellaP[6] },
        { title: 'Makeup that lasts?', lines: ['Thin layers, set as you go.'], src: w.ellaP[4] },
      ]),
    ]),
  },
  {
    id: 'sienna',
    name: 'Sienna Clarke',
    handle: '@siennaclarke',
    niche: 'Yoga retreats, Noosa',
    avatar: require('../assets/avatars/12.jpg'),
    cover: S[2].src,
    posts: week([
      S[2],
      reel('Sunrise flow, day one', sienna, require('../assets/week/yoga-r1.mp4'), require('../assets/week/yoga-r1.jpg'), 'Sand between the toes and nowhere to be. This is how every retreat morning starts.', '9003261'),
      car('A day on retreat', sienna, w.yogaP[2], 'Slow on purpose. Here is what a day looks like.', [
        { title: '6am', lines: ['Sunrise flow on the beach.'], src: w.yogaP[3] },
        { title: '9am', lines: ['Long breakfast, phones away.'], src: w.yogaP[1] },
        { title: '2pm', lines: ['Swim, read, nap.', 'Nothing is compulsory.'], src: w.yogaP[4] },
        { title: '5pm', lines: ['Yin and breathwork as the sun goes down.'], src: w.yogaP[0] },
      ]),
      reel('Sit. Breathe.\nListen to the sea.', sienna, require('../assets/week/yoga-r2.mp4'), require('../assets/week/yoga-r2.jpg'), 'Five minutes of this does more than an hour of scrolling. Try it tonight.', '8959112'),
      car('What to pack', sienna, w.yogaP[7], 'Less than you think. Save this for March.', [
        { title: 'For the mat', lines: ['Two sets of soft, stretchy layers.', 'We have mats and props.'], src: w.yogaP[5] },
        { title: 'For the beach', lines: ['Swimmers, a hat, reef safe sunscreen.'], src: w.yogaP[6] },
        { title: 'For you', lines: ['A journal and a good book.', 'Leave the laptop at home.'], src: w.yogaP[7] },
      ]),
      reel('Last few spots for March', sienna, require('../assets/week/yoga-r3.mp4'), require('../assets/week/yoga-r3.jpg'), 'Seven days, small group, all levels welcome. Link in bio to save your spot.', '30789004'),
    ]),
  },
  {
    id: 'run',
    name: 'Northside Run Club',
    handle: '@northsiderunclub',
    niche: 'Run club, Saturdays',
    avatar: require('../assets/avatars/14.jpg'),
    cover: S[5].src,
    posts: week([
      reel('Saturday, 6:30am,\nevery week', run, require('../assets/week/run-r1.mp4'), require('../assets/week/run-r1.jpg'), 'Rain, hail or hangover. See you at the boatshed.', '40337142'),
      S[5],
      reel('Pace groups\nfor everyone', run, require('../assets/week/run-r2.mp4'), require('../assets/week/run-r2.jpg'), 'Walk, jog or race. Nobody finishes alone.', '37811798'),
      car('First time?\nRead this', run, w.runP[1], 'Everything you need for your first Saturday.', [
        { title: 'Where', lines: ['The boatshed, 6:20am.', 'Look for the red flag.'], src: w.runP[2] },
        { title: 'How far', lines: ['5 km.', 'Walk breaks are welcome.'], src: w.runP[0] },
        { title: 'After', lines: ['Coffee on the grass.', 'Stay as long as you like.'], src: w.runP[3] },
      ]),
      reel('Come for the run,\nstay for the people', run, require('../assets/week/run-r3.mp4'), require('../assets/week/run-r3.jpg'), 'Half of us met here. The other half are about to.', '38575795'),
      car("This week's route", run, w.runP[4], 'Flat, shaded and right past the good coffee.', [
        { title: 'Start', lines: ['Boatshed, along the river path.'], src: w.runP[5] },
        { title: 'Halfway', lines: ['Turn at the old church.'], src: w.runP[6] },
        { title: 'Finish', lines: ['Back to the boatshed.', 'Coffee is on us this week.'], src: w.runP[4] },
      ]),
    ]),
  },
];

// Same font all week, but each cover gets its own placement, size and extras:
// subtext, a call to action or a question. Index matches the post in the week.
type Tweak = Partial<CoverStyle>;
const sub = (text: string, place: 'under' | 'top' | 'bottom', tracking = 0.16) => ({ text, place, scale: 0.034, tracking });
const TWEAKS: Record<string, (Tweak | null)[]> = {
  spa: [
    null,
    { y: 0.14, scale: 0.085, sub: sub('Swipe for every step', 'bottom') },
    { y: 0.5, align: 'left', width: 0.7, scale: 0.11, sub: sub('Byron Bay, 6am', 'top') },
    { y: 0.78, upper: true, tracking: 0.08, scale: 0.068, sub: sub('Number 3 surprises people', 'under') },
    { y: 0.2, scale: 0.12, leading: 0.95, sub: sub('Which one should we try next?', 'bottom', 0.1) },
    { y: 0.55, scale: 0.1, sub: sub('Link in bio', 'under', 0.22) },
  ],
  jack: [
    null,
    { y: 0.12, scale: 0.09, align: 'center', sub: sub('140 kg  x  5', 'under', 0.2) },
    { y: 0.5, scale: 0.1, sub: sub('Save this for your next session', 'bottom', 0.12) },
    { y: 0.84, scale: 0.068, tracking: 0.08, sub: sub('What finisher do you swear by?', 'top', 0.1) },
    { y: 0.18, scale: 0.075, sub: sub('Swipe  →', 'bottom', 0.2) },
    { y: 0.9, scale: 0.058, tracking: 0.14, align: 'center', sub: sub('See you Monday', 'top', 0.22) },
  ],
  sienna: [
    null,
    { y: 0.86, scale: 0.07, sub: sub('Noosa retreat', 'top', 0.24) },
    { y: 0.5, scale: 0.09, sub: sub('6am to sunset', 'under', 0.2) },
    { y: 0.2, align: 'left', scale: 0.064, tracking: 0.2 },
    { y: 0.78, scale: 0.1, sub: sub('Less than you think', 'under', 0.18) },
    { y: 0.5, scale: 0.07, sub: sub('Will we see you there?', 'bottom', 0.12) },
  ],
  luca: [
    null,
    { y: 0.15, align: 'center', scale: 0.1, sub: sub("Don't tell her I told you", 'under', 0.12) },
    { y: 0.5, scale: 0.13, leading: 0.95 },
    { y: 0.82, align: 'center', scale: 0.085, sub: sub('What would you add?', 'under', 0.1) },
    { y: 0.14, scale: 0.08, sub: sub("You'll wanna see this", 'under', 0.12) },
    { y: 0.6, align: 'center', scale: 0.1, sub: sub('The full menu inside', 'under') },
  ],
  ella: [
    null,
    { y: 0.14, scale: 0.1, sub: sub('5 products, 5 minutes', 'under') },
    { y: 0.8, align: 'left', scale: 0.08, sub: sub('How to get it right...', 'under', 0.12) },
    { y: 0.5, scale: 0.075, sub: sub('Which one are you?', 'bottom', 0.12) },
    { y: 0.2, align: 'left', scale: 0.07, sub: sub('Follow these 5 steps', 'under', 0.12) },
    { y: 0.8, scale: 0.085, sub: sub('Ask me anything below', 'under', 0.12) },
  ],
  run: [
    { y: 0.8, scale: 0.08, sub: sub('All paces welcome', 'under', 0.2) },
    { sub: { text: 'Northside\nRun Club', place: 'top', inset: 0.09, scale: 0.1, tracking: 0.03, family: 'PlayfairDisplay_400Regular_Italic' } },
    { y: 0.5, align: 'left', scale: 0.1 },
    { y: 0.82, scale: 0.1, sub: sub('Swipe  →', 'under', 0.2) },
    { y: 0.2, scale: 0.075, sub: sub('Tag your running buddy', 'bottom', 0.12) },
    { y: 0.55, scale: 0.09, sub: sub('5 km, flat, shaded', 'under') },
  ],
};
for (const cr of CREATORS) {
  cr.posts = cr.posts.map((p, i) => {
    const t = TWEAKS[cr.id]?.[i];
    return t ? { ...p, sample: { ...p.sample, style: { ...p.sample.style, ...t } } } : p;
  });
}
