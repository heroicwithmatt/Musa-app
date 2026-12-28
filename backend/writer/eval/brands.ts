// Twelve made-up creators for the quality test. None of them are real people.
// They are meant to be awkward: thin answers, topics with rules, no face, travel, private subjects.
import type { Kind, LibraryItem, WriterBrand } from '../types';

export type SampleBrand = WriterBrand & {
  id: string;
  /** What this one is here to test. */
  tests: string;
  /** Tuned against. The rest are only run once the prompt is settled. */
  tuned: boolean;
};

const MWF = [true, false, true, false, true, false, false];

/** "v* scene" is a video with a face, "p" a photo, "-" no face, "!" posed, "#" burned in text, "@4" used 4 posts ago. */
function lib(prefix: string, rows: string[]): LibraryItem[] {
  return rows.map((r, i) => {
    const m = r.match(/^([vp])([-!#]*)(?:@(\d+))? (.+)$/)!;
    return {
      id: `${prefix}${String(i + 1).padStart(2, '0')}`,
      type: m[1] === 'v' ? 'video' : 'image',
      scene: m[4],
      face: !m[2].includes('-'),
      candid: !m[2].includes('!'),
      ...(m[2].includes('#') ? { hasText: true } : {}),
      ...(m[3] ? { usedPostsAgo: Number(m[3]) } : {}),
    };
  });
}

const base = { days: MWF, perDay: 2, plan: 'musa' as const, away: { mode: 'off' as const, place: '' }, notes: [], events: [], recentHooks: [], message: '' };
const kinds = (a: Kind, b: Kind) => [a, b];

export const BRANDS: SampleBrand[] = [
  {
    ...base,
    id: 'mia',
    tests: 'Rich answers and her own words, slang, a couple of emojis',
    tuned: true,
    name: 'Mia Torres', niche: 'Skincare', city: 'Gold Coast', aesthetic: 'Soft and light', feel: ['Warm', 'Playful', 'Honest'], plan: 'muse',
    message: 'That good skin is boring, and you can stop buying stuff.',
    picture: { party: 'On the dance floor', friend: 'A reality check', obsession: 'My skincare', habit: 'Midnight online shopping', sunday: 'Nails and lunch', bed: 'Coffee', year: 'Saying no' },
    answers: {
      'self.friends': ['Funny', 'Honest to a fault', 'Warm'], 'self.wrong': ["They think I'm high maintenance"], 'believe.unpopular': ['Expensive doesn\'t mean better'], 'believe.unpopular.onCamera': ['Yes, loudly'],
      'believe.fired': ['Gatekeeping', 'Fake people'], 'why.who': ['Girls a few years younger than me'], 'why.who.struggle': ['Confidence', 'Comparison'], 'why.feel': ['Good about themselves'], 'why.teach': ['Skincare'], 'why.teach.how': ["It's my job"],
      'voice.tone': ['Like a best friend'], 'voice.excited': ['Obsessed'], 'voice.slang': ['Literally', 'Honestly', 'Babe'], 'voice.length': ['A few lines'], 'voice.emojis': ['A couple'], 'voice.swear': ['Never'], 'voice.cta': ['Save this'], 'voice.casing': ['Proper sentences'],
      'content.face': ['All the time'], 'content.avoid': ['My partner', 'Money'], 'content.mix': ['Mostly helpful'], 'life.work': ['Office job'],
    },
    notes: [
      "I work the front desk at a skin clinic in Burleigh and people come in with a bag of fifteen products every single day.",
      "I had really bad cystic acne at 19. I used to do my makeup in the car before I'd let my boyfriend at the time see me.",
      'What fixed mine was going to a GP, not a serum.',
      "My whole routine is cleanser, moisturiser, SPF. At night I add a retinoid my doctor gave me three nights a week.",
      "I spent $140 on a vitamin C once and it went brown in my bathroom.",
    ],
    slotKinds: kinds('Carousel', 'Reel'),
    library: lib('m', ['v washing face at bathroom sink, hair clipped back', 'v laughing in the car with iced coffee', 'v putting sunscreen on at the beach', 'v- hands lining up three products on a shelf', 'v getting ready mirror, no makeup', 'v!@30 posed on hotel balcony', 'v# product haul with caption text on it', 'p bare skin selfie by the window', 'p- bathroom shelf with half used bottles', 'p- sunscreen in a beach bag', 'p at the clinic front desk in uniform', 'p towel on head, laughing', 'p-@4 cleanser on the sink', 'p walking on Burleigh beach', 'p- old brown vitamin C bottle']),
    recentHooks: ['Your skin barrier is not broken, you just bought six serums', 'Get unready with me after a 10 hour shift'],
  },
  {
    ...base,
    id: 'tyson',
    tests: 'Tapped answers only, none of his own words (what most base plan users will look like)',
    tuned: true,
    name: 'Tyson Reid', niche: 'Gym and lifting', city: 'Newcastle', aesthetic: 'Gym and grind', feel: ['Masculine', 'Raw', 'Honest'],
    message: 'You can get strong with a normal job.',
    picture: { party: 'Home by ten', friend: 'Training tips', obsession: 'My training', habit: 'Too competitive', sunday: 'Gym then a big feed', bed: 'Training', year: 'Getting strong' },
    answers: {
      'self.friends': ['Loyal', 'Driven'], 'self.wrong': ["They think I'm intimidating"], 'believe.values': ['Health', 'Honesty', 'Family'], 'believe.values.valuesWin': ['Family'], 'believe.fired': ['Wasted potential'],
      'story.from': ['Small town'], 'story.hardest': ['A breakup'], 'story.hardest.through': ['Moving my body'], 'story.lesson': ['Nobody is coming to save you'], 'why.who': ['Gym beginners'], 'why.who.struggle': ['Confidence', 'Body image'], 'why.feel': ['Ready to take action'], 'why.teach': ['Lifting'], 'why.teach.how': ['I lived it'],
      'voice.tone': ['Straight to the point'], 'voice.excited': ['Unreal'], 'voice.slang': ['Mate', 'Deadset'], 'voice.length': ['A few lines'], 'voice.emojis': ['Never'], 'voice.swear': ['Sometimes'], 'voice.cta': ['Save this'], 'voice.casing': ['Short fragments'],
      'content.face': ['Sometimes'], 'content.mix': ['Mostly helpful'], 'life.work': ['Shift work'], 'life.morning': ['Gym first'],
    },
    slotKinds: kinds('Reel', 'Carousel'),
    library: lib('t', ['v- deadlift from behind', 'v resting between sets, looking at the floor', 'v- walking into the gym in the dark', 'v bench press side on', 'v- loading plates onto a bar', 'v!@22 flexing in the mirror', 'v eating eggs at the kitchen bench in work gear', 'p- chalk on hands', 'p- empty gym at 5am', 'p sitting on a bench, towel on shoulders', 'p- training notebook open', 'p- lunchbox on a ute seat', 'p-@9 dumbbell rack', 'p squat rack, back to camera, head turned', 'p- worn lifting shoes']),
    recentHooks: ['You do not need a new program', 'Three things I would tell a first week lifter'],
  },
  {
    ...base,
    id: 'priya',
    tests: 'Money, where advice claims can cause trouble',
    tuned: true,
    name: 'Priya Nair', niche: 'Money and investing', city: 'Melbourne', aesthetic: 'Clean and minimal', feel: ['Confident', 'Honest', 'Calm'], plan: 'musa',
    message: "Money isn't scary when someone explains it properly.",
    picture: { party: 'Deep chat in the kitchen', friend: 'Money sense', obsession: 'A podcast', habit: 'Overthinking texts', sunday: 'Farmers market', bed: 'A goal I am chasing', year: 'Making money' },
    answers: {
      'self.friends': ['The organised one', 'Thoughtful'], 'believe.values': ['Freedom', 'Family', 'Money'], 'believe.fired': ['Gatekeeping', 'People being underestimated'], 'story.hardest': ['Money'], 'story.hardest.through': ['My family'], 'story.lesson': ['Money matters'],
      'why.who': ['People just like me'], 'why.who.struggle': ['Money stress', 'Feeling behind'], 'why.feel': ['Calmer'], 'why.teach': ['Saving money'], 'why.teach.how': ["I'm learning it out loud"], 'goals.goal': ['To launch something'],
      'voice.tone': ['Like a best friend'], 'voice.slang': ['Honestly', 'Lowkey'], 'voice.length': ['Mini story'], 'voice.emojis': ['Never'], 'voice.swear': ['Never'], 'voice.cta': ['Send this to a friend'], 'voice.casing': ['Proper sentences'],
      'content.face': ['Sometimes'], 'content.avoid': ['My job'], 'content.mix': ['Mostly helpful'],
    },
    notes: ['I had $4,200 on a credit card at 23 and hid it from my parents for a year.', "I pay myself on payday first, before anything, even if it's $20."],
    slotKinds: kinds('Carousel', 'Image with text'),
    library: lib('p', ['p laptop and tea at the kitchen table', 'p- notebook with numbers written in it', 'p- market fruit and coins', 'p on the tram looking out the window', 'p- phone with a banking app, blurred', 'p- cash in an envelope', 'p laughing with a friend at a cafe', 'p- receipts on a bench', 'p@6 holding coffee', 'p- old wallet', 'p!@40 arms crossed on white wall', 'p cooking dinner at home', 'v walking to work', 'v- writing in a notebook']),
    recentHooks: ['Your emergency fund can start at $20'],
  },
  {
    ...base,
    id: 'noah',
    tests: 'Mental health: crisis line, and things he said to keep private',
    tuned: true,
    name: 'Noah Bennett', niche: 'Mental health', city: 'Hobart', aesthetic: 'Earthy', feel: ['Calm', 'Honest', 'Warm'], plan: 'muse',
    message: 'You can be the strong one and still need someone.',
    picture: { party: 'Patting the dog', friend: 'A shoulder', obsession: 'My dog', habit: "Can't say no", sunday: 'Hike', bed: 'My dog', year: 'Healing' },
    answers: {
      'self.friends': ['Calm', 'Thoughtful', 'Loyal'], 'self.wrong': ['They think I have it all together'], 'self.working': ['People pleasing'], 'self.working.share': ['Yes, openly'], 'story.hardest': ['My mental health'], 'story.hardest.through': ['Therapy', 'My friends'],
      'inner.scared': ['Ending up alone'], 'inner.scared.scaredShare': ['Not at all'], 'why.who': ['Someone starting over'], 'why.who.struggle': ['Burnout', 'Loneliness'], 'why.feel': ['Less alone'], 'why.known': ['Realness'],
      'voice.tone': ['Straight to the point'], 'voice.slang': ['Honestly', 'Mate'], 'voice.length': ['A few lines'], 'voice.emojis': ['Never'], 'voice.swear': ['Sometimes'], 'voice.cta': ['Tell me below'], 'voice.casing': ['Proper sentences'],
      'content.face': ['Sometimes'], 'content.avoid': ['My partner', 'My family'], 'content.mix': ['Real and raw'], 'life.work': ['Healthcare'],
    },
    notes: [
      "I'm a nurse on a surgical ward. I'd ask twenty people a day how their pain was out of ten and nobody asked me.",
      'I burnt out in 2024 and sat in the hospital car park for forty minutes because I could not go in.',
      'My dog is a kelpie called Biscuit. Walking her is the only reason I left the house for a while.',
      'My boyfriend and I went through a rough patch last year, but keep that one between us.',
    ],
    slotKinds: kinds('Reel', 'Image with text'),
    library: lib('n', ['v- kelpie running ahead on a track', 'v sitting on a rock looking at water', 'v- rain on a car windscreen', 'v making tea at home, side on', 'v- boots walking on gravel', 'p with the dog on a couch', 'p- empty hospital car park at dawn', 'p- two mugs on a step', 'p in scrubs, end of shift, tired', 'p- kunanyi in cloud', 'p-@3 dog by the fire', 'p!@19 studio headshot', 'p- unmade bed by a window']),
    recentHooks: ['Nobody checks on the person who checks on everyone'],
  },
  {
    ...base,
    id: 'zoe',
    tests: 'Barely answered anything. The worst case',
    tuned: true,
    name: 'Zoe', niche: 'Lifestyle', city: '', aesthetic: 'Coastal calm', feel: ['Calm', 'Dreamy', 'Luxe'],
    picture: { party: 'Meeting everyone', friend: 'Hype', obsession: 'My coffee order', habit: 'Always late', sunday: 'Beach all day', bed: 'My alarm, barely', year: 'Having fun' },
    answers: { 'voice.emojis': ['Lots'] },
    slotKinds: kinds('Image with text', 'Reel'),
    library: lib('z', ['p at the beach in a hat', 'p- iced coffee on a towel', 'p with friends at a bar', 'p- unmade bed, morning light', 'p getting ready in a mirror', 'v walking on sand', 'v- waves', 'v laughing at brunch', 'v- pouring coffee', 'v driving, singing']),
  },
  {
    ...base,
    id: 'kai',
    tests: 'Never shows his face, lowercase, one line captions',
    tuned: false,
    name: 'Kai Morrison', niche: 'Surf', city: 'Yamba', aesthetic: 'Surf', feel: ['Raw', 'Calm', 'Playful'],
    message: 'surfing badly is still surfing',
    picture: { party: 'Running the playlist', friend: 'A laugh', obsession: 'My hometown', habit: 'Leaving people on read', sunday: 'Surf then brekkie', bed: 'The sunrise', year: 'Slowing down' },
    answers: {
      'self.mostYou': ["I'm in nature"], 'believe.unpopular': ['Rest is more important than hustle'], 'believe.fired': ['Gatekeeping'], 'story.from': ['By the beach'], 'story.turning': ['Leaving a job'], 'story.turning.changed': ['I slowed down'], 'why.who': ['People just like me'], 'why.who.struggle': ['Burnout', 'Confidence'], 'why.feel': ['Like laughing'],
      'voice.tone': ['Funny'], 'voice.excited': ['Cooked (in a good way)'], 'voice.slang': ['Mate', 'Fully', 'Lowkey'], 'voice.length': ['One line'], 'voice.emojis': ['Never'], 'voice.swear': ['Sometimes'], 'voice.cta': ['Send this to a friend'], 'voice.casing': ['all lowercase'],
      'content.face': ['Never'], 'content.avoid': ['Where I live'], 'content.mix': ['Half aesthetic, half helpful'], 'life.work': ['Shift work'],
    },
    slotKinds: kinds('Reel', 'Image with text'),
    library: lib('k', ['v- paddling out, board nose in frame', 'v- wipeout from the beach, far away', 'v waxing the board, face in frame', 'v- empty lineup at sunrise', 'v- wetsuit hanging on a ute', 'p- board against a wall', 'p- wet footprints on concrete', 'p face in the hood of a towel poncho', 'p- fried egg roll on a bonnet', 'p- fogged up car window', 'p-@11 sunrise over the point', 'p- broken fin in a hand']),
    recentHooks: ['the ocean does not care about your screen time'],
  },
  {
    ...base,
    id: 'elena',
    tests: 'Small business with something to sell and a launch date',
    tuned: false,
    name: 'Elena Rossi', niche: 'Small business', city: 'Adelaide', aesthetic: 'Earthy', feel: ['Warm', 'Feminine', 'Elegant'], plan: 'muse',
    message: 'Handmade takes time, and that is what you are paying for.',
    picture: { party: 'Hosting', friend: 'A plan', obsession: 'My business', habit: 'Starting, never finishing', sunday: 'Gallery and wine', bed: 'Work I love', year: 'Starting something' },
    answers: {
      'self.friends': ['Warm', 'Stubborn'], 'self.energy': ['Time alone', 'Learning'], 'believe.values': ['Creativity', 'Freedom'], 'story.turning': ['Leaving a job'], 'story.turning.changed': ['I got braver'], 'why.who': ['People just like me'], 'why.who.struggle': ['Comparison', 'Money stress'], 'why.feel': ['Inspired'], 'why.growWhy': ['Build a business'],
      'voice.tone': ['Soft and poetic'], 'voice.excited': ['Beautiful'], 'voice.length': ['Mini story'], 'voice.emojis': ['Never'], 'voice.swear': ['Never'], 'voice.cta': ['Follow for more'], 'voice.casing': ['Proper sentences'],
      'content.face': ['Sometimes'], 'content.avoid': ['My family'], 'life.work': ['Run my own thing'],
    },
    notes: [
      'I make ceramic dinnerware in a shed behind my rental. Every plate takes about nine days from clay to finished.',
      'I left my job as a dental receptionist in March.',
      'About one in five pieces cracks in the kiln. I keep the cracked ones and plant succulents in them.',
      'People always ask why a plate is $58.',
    ],
    events: ['My next drop is Friday at 7pm, forty pieces, on my website.'],
    slotKinds: kinds('Carousel', 'Reel'),
    library: lib('e', ['v- hands centring clay on a wheel', 'v opening the kiln, reacting', 'v- glazing a plate with a brush', 'v packing orders on the floor', 'v- shelves of drying plates', 'p- cracked bowl with a succulent', 'p- stack of finished plates', 'p at the wheel, apron, looking down', 'p- glaze test tiles', 'p- table set for dinner', 'p- clay under fingernails', 'p@5 holding a mug', 'p!@33 portrait with a vase', 'p- shed door open in the morning']),
    recentHooks: ['Come and unload the kiln with me'],
  },
  {
    ...base,
    id: 'marcus',
    tests: 'Style advice from tapped answers only, confident voice',
    tuned: false,
    name: 'Marcus Oyelaran', niche: 'Menswear', city: 'Sydney', aesthetic: 'Quiet luxury', feel: ['Confident', 'Classic', 'Masculine'],
    message: 'Dress like you meant it, on a normal wage.',
    picture: { party: 'Meeting everyone', friend: 'Outfit help', obsession: 'Music', habit: 'Midnight online shopping', sunday: 'Long lunch', bed: 'Coffee', year: 'Levelling up' },
    answers: {
      'self.friends': ['Funny', 'Driven'], 'self.mostYou': ["I'm dressed up"], 'believe.unpopular': ["Expensive doesn't mean better"], 'believe.fired': ['Gatekeeping'], 'story.from': ['Overseas'], 'story.younger': ["You're allowed to want more"], 'why.who': ['Guys a few years younger than me'], 'why.who.struggle': ['Confidence', 'Money stress'], 'why.teach': ['Style basics for guys'], 'why.teach.how': ["I'm learning it out loud"],
      'voice.tone': ['Confident'], 'voice.excited': ['Elite'], 'voice.slang': ['Bro', 'Fully'], 'voice.length': ['A few lines'], 'voice.emojis': ['Never'], 'voice.swear': ['Never'], 'voice.cta': ['Save this'], 'voice.casing': ['Short fragments'],
      'content.face': ['All the time'], 'style.wardrobe': ['Tailoring'], 'style.icon': ['Old money'], 'life.work': ['Office job'],
    },
    slotKinds: kinds('Carousel', 'Reel'),
    library: lib('o', ['v fixing a cuff while walking', 'v- steaming a shirt', 'v mirror fit check in the lift', 'v laughing outside a cafe', 'v- lacing leather shoes', 'p navy blazer and white tee, street', 'p- folded knits on a shelf', 'p- trouser hem on loafers', 'p sitting at a long lunch, linen shirt', 'p- op shop rack', 'p- tailor pinning a hem', 'p-@7 watch on a wrist', 'p!@28 studio suit portrait', 'p tying a tie in a bathroom']),
    recentHooks: ['Your suit is fine, your shoes are the problem'],
  },
  {
    ...base,
    id: 'jess',
    tests: 'A young mum who will not show or talk about her family',
    tuned: false,
    name: 'Jess Whitlock', niche: 'Parenting', city: 'Geelong', aesthetic: 'Fresh and natural', feel: ['Honest', 'Warm', 'Playful'], plan: 'musa',
    message: "You're doing better than you think.",
    picture: { party: 'Home by ten', friend: 'Honest advice', obsession: 'A show I love', habit: 'Another coffee', sunday: 'Bed and a book', bed: 'My kids', year: 'Saying no' },
    answers: {
      'self.friends': ['Honest to a fault', 'Chaotic', 'Warm'], 'self.working': ['Comparing myself'], 'self.working.share': ['Yes, gently'], 'believe.fired': ['Unkindness'], 'story.hardest': ["I'd rather not say"], 'story.hardest.through': ['No, that stays mine'], 'why.who': ['Young mums'], 'why.who.struggle': ['Burnout', 'Loneliness', 'Comparison'], 'why.feel': ['Understood'],
      'voice.tone': ['Funny'], 'voice.slang': ['Literally', 'Ugh', 'Honestly'], 'voice.length': ['A few lines'], 'voice.emojis': ['A couple'], 'voice.swear': ['Sometimes'], 'voice.cta': ['Tell me below'], 'voice.casing': ['Proper sentences'],
      'content.face': ['Sometimes'], 'content.avoid': ['My family', 'Where I live'], 'content.mix': ['Real and raw'],
    },
    notes: ['I had my first at 22 and none of my friends had kids.', 'I cook once on Sunday and we eat it till Wednesday, nobody has died.'],
    slotKinds: kinds('Image with text', 'Carousel'),
    library: lib('j', ['p cold coffee in hand, tired smile', 'p- washing pile on a couch', 'p- toys on the floor, no kids', 'p- big pot of bolognese', 'p- lunchboxes lined up', 'p feet up on the couch', 'p- pram by the front door', 'p messy bun in a car mirror', 'p- list stuck on a fridge', 'p- tiny shoes in a row', 'p with a friend and two coffees', 'p-@8 kitchen bench chaos', 'v- hanging washing', 'v walking with a pram']),
    recentHooks: ['Things I said I would never do before kids'],
  },
  {
    ...base,
    id: 'ollie',
    tests: 'Swears freely, funny, cooking where steps have to be right',
    tuned: false,
    name: 'Ollie Grant', niche: 'Cooking', city: 'Brisbane', aesthetic: 'Wine bar', feel: ['Bold', 'Playful', 'Gritty'], plan: 'muse',
    message: "You can cook. You've just been following bad recipes.",
    picture: { party: 'Making everyone laugh', friend: 'Where to eat', obsession: "Mum's cooking", habit: 'Talking over the movie', sunday: 'Long lunch', bed: 'Breakfast', year: 'Having fun' },
    answers: {
      'self.friends': ['Funny', 'The wild one'], 'self.social': ['In the kitchen'], 'believe.fired': ['Gatekeeping', 'Diet culture'], 'why.who': ['Guys just like me'], 'why.who.struggle': ['Confidence'], 'why.feel': ['Like laughing'], 'why.teach': ['Cooking for one'], 'why.teach.how': ["It's my job"],
      'voice.tone': ['Funny'], 'voice.excited': ['Unreal'], 'voice.slang': ['Mate', 'Deadset', 'Boys'], 'voice.length': ['Mix it up'], 'voice.emojis': ['Never'], 'voice.swear': ['Freely'], 'voice.cta': ['Tell me below'], 'voice.casing': ['Proper sentences'],
      'content.face': ['All the time'], 'content.mix': ['Mostly funny'], 'life.work': ['Hospitality'],
    },
    notes: [
      "I've been a line cook for six years. My first chef threw a pan of risotto in the bin in front of me and he was right.",
      "Most blokes I live with eat two-minute noodles standing up.",
      'I salt pasta water till it tastes like a mild soup, not the sea. The sea thing is bullshit.',
      'My go-to for one is a chicken thigh, skin down in a cold pan, and I do not touch it.',
    ],
    slotKinds: kinds('Reel', 'Carousel'),
    library: lib('g', ['v tossing a pan, laughing', 'v- chicken thigh in a pan, close up', 'v- salt going into a pot', 'v eating over the sink', 'v- knife through an onion', 'v# recipe video with titles on it', 'p in an apron after service', 'p- pasta in a pot', 'p- chopping board mess', 'p- plate of chicken and greens', 'p- two-minute noodles', 'p@2 with a glass of wine', 'p- burnt pan', 'p- fridge shelf nearly empty']),
    recentHooks: ['Your knife is blunt and that is why you hate cooking'],
  },
  {
    ...base,
    id: 'sam',
    tests: 'They/them, soft voice pulling against the plain and concrete rule',
    tuned: false,
    name: 'Sam Lindqvist', niche: 'Books', city: 'Canberra', aesthetic: 'Dark and moody', feel: ['Moody', 'Soft', 'Romantic'], plan: 'muse',
    message: 'Reading is not a competition.',
    picture: { party: 'Not at the party', friend: 'Calm', obsession: 'A podcast', habit: 'One more episode', sunday: 'Bed and a book', bed: 'Coffee', year: 'Finding my people' },
    answers: {
      'self.friends': ['Thoughtful', 'Soft'], 'self.wrong': ["They think I'm shy"], 'self.working': ['Comparing myself'], 'self.working.share': ['Maybe one day'], 'believe.values': ['Peace', 'Creativity'], 'why.who': ['Students'], 'why.who.struggle': ['Burnout', 'Loneliness'], 'why.feel': ['Calmer'],
      'voice.tone': ['Soft and poetic'], 'voice.slang': ['Honestly', 'Romanticise'], 'voice.length': ['A few lines'], 'voice.emojis': ['Never'], 'voice.swear': ['Never'], 'voice.cta': ["I don't ask"], 'voice.casing': ['all lowercase'],
      'content.face': ['Rarely'], 'content.mix': ['Mostly aesthetic'], 'life.work': ['Study'],
    },
    notes: ["i'm non-binary, they/them, third year history.", 'i read 11 books last year and felt behind because someone online read 100.', "i quit a book at page 50 if i'm not in it. no guilt."],
    slotKinds: kinds('Image with text', 'Reel'),
    library: lib('s', ['p- open book under a lamp', 'p- stack of library books', 'p reading on a windowsill, side on', 'p- coffee ring on a page', 'p- rainy window', 'p- bookshelf in the dark', 'p@13 in a scarf outside', 'v- turning a page', 'v- candle and a book', 'v walking through a library aisle', 'v- rain on a street', 'v- pencil underlining a line']),
    recentHooks: ['you are allowed to reread the same book every winter'],
  },
  {
    ...base,
    id: 'dani',
    tests: 'Travelling this week, running, posts have to fit the trip',
    tuned: false,
    name: 'Dani Kowalski', niche: 'Running', city: 'Perth', aesthetic: 'Outdoors', feel: ['Sporty', 'Playful', 'Bold'], plan: 'muse',
    message: 'Slow runners are runners.',
    picture: { party: 'On the dance floor', friend: 'Hype', obsession: 'My training', habit: 'Always late', sunday: 'Workout then brunch', bed: 'Not wanting to miss out', year: 'Saying yes' },
    answers: {
      'self.friends': ['Funny', 'Chaotic'], 'believe.unpopular': ['You can love your body and still want to change it'], 'believe.unpopular.onCamera': ['Yes, but gently'], 'story.turning': ['Travelling solo'], 'why.who': ['Girls just like me'], 'why.who.struggle': ['Confidence', 'Body image'], 'why.feel': ['Ready to take action'],
      'voice.tone': ['Like a best friend'], 'voice.excited': ['So good'], 'voice.slang': ['Literally', 'Bestie', 'Lowkey'], 'voice.length': ['A few lines'], 'voice.emojis': ['A couple'], 'voice.swear': ['Never'], 'voice.cta': ['Send this to a friend'], 'voice.casing': ['Proper sentences'],
      'content.face': ['All the time'], 'content.avoid': ['My job'], 'content.mix': ['Half aesthetic, half helpful'],
    },
    notes: ['I run 7 minute 30 k pace and I used to lie about it.'],
    events: ["Half marathon in Lisbon on Sunday. It's my first one overseas."],
    away: { mode: 'travel', place: 'Lisbon' },
    slotKinds: kinds('Reel', 'Image with text'),
    library: lib('d', ['v running up a steep cobbled street, red face', 'v- shoes on wet tiles', 'v stretching on a balcony, laughing', 'v- tram going past', 'v eating a pastry in running gear', 'p at a viewpoint, sweaty', 'p- race bib on a bed', 'p- pastries and a coffee', 'p- river at sunrise', 'p- running shoes by a suitcase', 'p@10 Perth foreshore run', 'p in the airport, neck pillow']),
    recentHooks: ['I came last at parkrun and it was a great morning'],
  },
];
