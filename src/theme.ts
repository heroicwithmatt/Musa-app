// Gallery: stone-beige ground, paper cards, charcoal type, square corners, one cherry red thing per screen.
export const c = {
  bg: '#E5DFD5',
  card: '#F8F5EF',
  paper: '#F8F5EF',
  sand: '#CDC4B6',
  stone: '#D6CEC1',
  clay: '#8B847A',
  ink: '#3A3632',
  muted: '#4D4842',
  soft: '#8B847A',
  line: '#CDC4B6',
  cream: '#F8F5EF',
  emboss: '#D6CEC1',
  red: '#A3161D',
};

// Inter Tight is the only app font. Headlines 800 with tight tracking.
export const f = {
  serifLight: 'InterTight_800ExtraBold',
  serif: 'InterTight_800ExtraBold',
  serifMedium: 'InterTight_800ExtraBold',
  serifItalic: 'InterTight_800ExtraBold',
  // Headlines in semibold, softer than the 800 wordmark (Matt: app read a tad too masculine).
  display: 'InterTight_600SemiBold',
  mark: 'InterTight_800ExtraBold',
  sansLight: 'InterTight_400Regular',
  sans: 'InterTight_400Regular',
  sansMedium: 'InterTight_500Medium',
  sansSemi: 'InterTight_600SemiBold',
  wide: 'InterTight_600SemiBold',
  wideBold: 'InterTight_700Bold',
};

// Colour sets a creator can pick for their own posts, from most neutral to most colourful.
// "why" tells them what the palette does for their page.
export type Palette = { id: string; name: string; group: string; why: string; colors: string[] };
export const paletteGroups = [
  { id: 'neutral', name: 'Neutrals', note: 'Where most creators start. Calm, clean, and they work with any photo.' },
  { id: 'earthy', name: 'Earthy and muted', note: 'Still soft, with a little warmth or character.' },
  { id: 'colour', name: 'Colour', note: 'For pages that want to stand out in the feed.' },
];
export const palettes: Palette[] = [
  { id: 'cream', group: 'neutral', name: 'Cream and white', why: 'Bright, fresh and timeless. Lets your photos do the talking.', colors: ['#FFFFFF', '#FAF7F0', '#EFE8DA', '#D9CFBE', '#2B2926'] },
  { id: 'sand', group: 'neutral', name: 'Beige and black', why: 'Warm beige with crisp black type. Quietly expensive.', colors: ['#F8F5EF', '#E5DFD5', '#CDC4B6', '#8B847A', '#1E1C1A'] },
  { id: 'blush', group: 'neutral', name: 'Black and white', why: 'Sharp and editorial. Reads clean on every phone.', colors: ['#FFFFFF', '#F2F2F0', '#BDBDB8', '#5A5A56', '#111111'] },
  { id: 'oat', group: 'neutral', name: 'Oat and espresso', why: 'Soft creams with coffee browns. Cosy and grounded.', colors: ['#F6F1EA', '#E6DACB', '#C8B49C', '#8A6E55', '#3B2C22'] },
  { id: 'concrete', group: 'neutral', name: 'Stone grey', why: 'Cool greys for a modern, minimal studio feel.', colors: ['#F2F2F0', '#D9D9D6', '#A5A5A0', '#5C5C58', '#232323'] },
  { id: 'olive', group: 'earthy', name: 'Olive grove', why: 'Sage and olive. Natural, slow and outdoorsy.', colors: ['#F2EFE6', '#C9C6A8', '#8C8F6A', '#5E6146', '#2F2E25'] },
  { id: 'terracotta', group: 'earthy', name: 'Terracotta', why: 'Sun-baked clay tones. Warm, summery, a bit Mediterranean.', colors: ['#F7EEE6', '#E8C9B0', '#C98B67', '#9A5B3E', '#3E2A22'] },
  { id: 'sea', group: 'earthy', name: 'Sea salt', why: 'Washed blues and greys. Coastal and calm.', colors: ['#F4F5F2', '#D6DEDD', '#A9BCC0', '#2F5D73', '#1F2A30'] },
  { id: 'forest', group: 'earthy', name: 'Forest and leather', why: 'Deep greens and tan. Rugged and classic.', colors: ['#F1EEE6', '#CBD3C1', '#7C6A4E', '#4E5B3E', '#23261E'] },
  { id: 'rose', group: 'colour', name: 'Rose clay', why: 'Dusty pinks and clay. Soft, warm and easy on the eye.', colors: ['#FBF3F1', '#F2D9D5', '#E2B1AA', '#B56F6A', '#4A2E2C'] },
  { id: 'cherry', group: 'colour', name: 'Cherry', why: 'Cream with a hit of red. Confident and memorable.', colors: ['#FAF4F0', '#EFD8D4', '#C98E8E', '#A3161D', '#3A1C1E'] },
  { id: 'midnight', group: 'colour', name: 'Midnight', why: 'Navy and slate. Moody, sleek and night-time.', colors: ['#EEF0F2', '#C7CDD3', '#7D8A96', '#2E3B4A', '#14191F'] },
  { id: 'citrus', group: 'colour', name: 'Citrus', why: 'Sunny yellows and orange. Loud, fun and full of energy.', colors: ['#FFF8EC', '#FFE2A8', '#F6A94A', '#E5532D', '#2A1E1A'] },
];
