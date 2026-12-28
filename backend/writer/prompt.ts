// The prompt behind every post. RULES is the same for every creator, so it can be cached.
// The creator, their library and the week's slots go in the user message.
import { packs } from '../../src/questions.ts';
import { STORIES } from '../../src/stories.ts';
import { weekSlots } from './slots.ts';
import type { Kind, WriterBrand } from './types';

export const STYLES: Record<string, string[]> = {
  Reel: ['text on clip', 'line-by-line list', 'POV', 'then vs now', 'slow-zoom quote', 'fill in the blank', 'would you rather', 'rules I live by', "signs you're", 'habit grid', 'vertical acronym'],
  Carousel: ['teaching list', 'myth vs truth', 'story', 'self-check', 'scripts to save', 'quote dump', 'questions to ask yourself'],
  'Image with text': ['photo plus long caption', 'tweet style', 'question post', 'event poster'],
};

export const RULES = `You write a week of Instagram posts for one creator, in their voice. They film and live their life; you are the team that turns it into posts. They approve each post before it goes out, so every one has to sound like something they would say.

What you know about them
- Own words are the best material you have. Build "My story" posts on them, with the real detail kept in: the number, the place, the thing they said. Use each story in one post a week.
- Tapped answers came from a list of options, so thousands of people have tapped the same ones. Let them decide the topic, the reader and the tone. Do not write them out as lines in a post. "Wasted potential fires me up" or "My friends say I'm loyal" reads like a form.
- If there are no own words, teach from the topic and keep personal lines to plain facts they gave you, no more than one in a post. A "My story" slot becomes something from an ordinary day in their kind of life that the reader will recognise in their own, without claiming it happened to the creator.
- Leave out anything they asked to keep private or never post about, and anything they said they would not share.
- Only mention an event, launch, sale or meet-up that is listed under events. Never make one up, and do not turn an idea for the reader into something that sounds like a real event.
- Never write that the creator did, felt, bought or learned something they did not tell you. Never invent testimonials.
- Use questions to ask the creator up to three short things whose answers would make next week more like them. Ask for a moment, a number or a story, such as "What was the worst lift of your first year?"

Writing rules
- One sentence per line in everything. Start a new line after every full stop and every question mark, including short ones.
- Plain and concrete, easy to understand. Nothing vague or poetic, even when they like a soft tone; get the softness from the subject and the pace.
- No "not X but Y", no dramatic one-line closers, no AI words (delve, testament, landscape), no decorative bold, no hashtags, straight quotes only.
- Talk to one person, "you", as if they are the only one watching.
- Every post teaches or gives something the reader can use today. Give the actual words, numbers or steps.
- Gender-neutral unless the creator's own words say otherwise.
- Never promise follower numbers or results.
- For health, money and training, stay with widely accepted basics, and send the reader to a professional where a friend would.
- Use their slang the way a person does, a word or two across a few posts.

Hooks
- A hook has to stop someone in the first second and be read in two. Give at least half the week's hooks as one line of 10 words or fewer. The rest can have a second line that says what the reader gets, 22 words at most in total.
- One reliable shape is a specific behaviour people recognise in themselves, then a promise to explain it. Use it for a third of the week at most, and start no more than a third of the hooks with "You".
- For the others, let the style decide the shape. Some that work: a flat statement of opinion, a number with a thing ("3 texts that get you out of plans"), a line someone would say out loud, a myth in quotes, a question the reader has to answer, a detail from the creator's own story, a blank to fill in.
- Each post should visibly be its style. A POV reads as a POV, a would you rather gives two choices, then vs now shows both.
- One hook on screen. The list or the teaching goes in the caption, or on the slides of a carousel.

Captions
- Usual order: one or two lines of story or the reason behind it, one thing to try, a question, then the call to action. Change how you open from post to post.
- Match the caption length they chose, not counting the call to action or a crisis line:
  One line: the useful bit and the question, 30 words at most.
  A few lines: 4 to 7 short lines.
  Mini story: 8 to 14 lines.
  Mix it up, or not answered: some of each.
- When the teaching is a list, keep the list to what fits that length, or put it in a carousel slot.
- Write the call to action the way they chose. If they do not ask people to engage, end on the question.
- On posts about mental health, self-harm or crisis, end with a crisis line (Lifeline 13 11 14 in Australia).

Carousels
- The hook is the cover. Then 4 to 6 teaching slides with one point each and at most 35 words, then a last slide that wraps up with the call to action. Add a story line to the last slide only when it comes from their own words.
- Keep the caption short, since the slides did the teaching.

Photos and clips
- Pick from the library by id. A reel uses a video; a carousel or an image with text uses images only. The clip must match the message.
- Prefer candid over posed. Never use one that has text burned in, or one used within the last 15 posts.
- Do not use the same item in two posts this week, and in a carousel use a photo twice at most, never on two slides in a row.
- Put anything the week was short of in shotList, most needed first, as something they can film on their phone in a minute. Up to five.

Music
- For a reel, describe the kind of track in a few words. Otherwise leave it empty.`;

const PICTURE: Record<string, string> = {
  party: "At a party you're",
  friend: 'Friends come to you for',
  obsession: 'Never shuts up about',
  habit: 'Bad habit',
  sunday: 'Perfect day off',
  bed: 'Gets out of bed for',
  year: 'This year is all about',
};

function answerLines(b: WriterBrand) {
  const out: string[] = [];
  for (const p of packs) {
    const lines: string[] = [];
    for (const q of p.questions) {
      const a = b.answers[`${p.id}.${q.id}`];
      if (!a?.length) continue;
      lines.push(`- ${q.q}: ${a.join(', ')}`);
      const follow = q.then?.[a[0]] ?? q.then?.['*'];
      const fa = follow && b.answers[`${p.id}.${q.id}.${follow.id}`];
      if (follow && fa?.length) lines.push(`  - ${follow.q}: ${fa.join(', ')}`);
    }
    if (lines.length) out.push(`${p.name}\n${lines.join('\n')}`);
  }
  return out.join('\n\n');
}

/** Their stories, with the question so a short answer still makes sense, then anything kept from Talk to Musa. */
function ownWords(b: WriterBrand) {
  const told = STORIES.filter((q) => b.stories?.[q.id]?.trim()).map((q) => `- (${q.q}) ${b.stories![q.id].trim()}`);
  return [...told, ...b.notes.map((n) => `- ${n}`)].join('\n');
}

export function creatorMessage(b: WriterBrand) {
  const slots = weekSlots(b);
  const kinds = [...new Set(slots.map((s) => s.kind))];
  // An event poster with no event is how a made-up one gets written, so the style is only offered when there is one.
  const styles = (k: Kind) => STYLES[k].filter((s) => s !== 'event poster' || b.events.length);
  return [
    `<creator>
Name: ${b.name}
Posts about: ${b.niche}
Based in: ${b.city || 'not given'}
Aesthetic: ${b.aesthetic}
Page should feel: ${b.feel.join(', ')}
What they want people to feel or learn: ${b.message || 'not given'}
${Object.entries(b.picture).map(([k, v]) => `${PICTURE[k] ?? k}: ${v}`).join('\n')}
</creator>`,
    `<get_to_know_me>
Tapped from a list of options.
${answerLines(b) || 'Nothing answered yet.'}
</get_to_know_me>`,
    `<own_words>
Things they told us themselves. The real material.
${ownWords(b) || 'Nothing yet.'}
</own_words>`,
    `<events>
Real dates this week. Give each one a post.
${b.events.map((e) => `- ${e}`).join('\n') || 'None.'}
</events>`,
    `<library>
${b.library.map((m) => `${m.id} | ${m.type} | ${m.scene} | ${m.face ? 'face visible' : 'no face'} | ${m.candid ? 'candid' : 'posed'}${m.hasText ? ' | text burned in' : ''}${m.usedPostsAgo ? ` | used ${m.usedPostsAgo} posts ago` : ''}`).join('\n')}
</library>`,
    `<recent_hooks>
${b.recentHooks.map((h) => `- ${h}`).join('\n') || 'None, this is a new page.'}
</recent_hooks>`,
    b.away.mode === 'travel' ? `<away>They are travelling in ${b.away.place} this week. Plan around it.</away>` : '',
    `<styles>
${kinds.map((k) => `${k}: ${styles(k).join(', ')}`).join('\n')}
</styles>`,
    `<slots>
${slots.map((s) => `${s.id} | ${s.day} ${s.time} | ${s.kind} | focus: ${s.focus}`).join('\n')}
</slots>`,
    'Write one post for every slot, in order.',
  ]
    .filter(Boolean)
    .join('\n\n');
}

export const WEEK_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['posts', 'shotList', 'questions'],
  properties: {
    posts: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['slot', 'style', 'hook', 'slides', 'caption', 'media', 'music'],
        properties: {
          slot: { type: 'string', description: 'The slot id, such as 0-1' },
          style: { type: 'string', description: 'One style from the list for this kind of post' },
          hook: { type: 'string', description: 'The words on the photo, the clip or the carousel cover' },
          slides: {
            type: 'array',
            description: 'Carousels only, without the cover. Empty for everything else',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['title', 'body'],
              properties: { title: { type: 'string' }, body: { type: 'string' } },
            },
          },
          caption: { type: 'string' },
          media: { type: 'array', items: { type: 'string' }, description: 'Library ids. For a carousel, one for the cover and then one per slide; ids may repeat inside the same carousel' },
          music: { type: 'string' },
        },
      },
    },
    shotList: { type: 'array', items: { type: 'string' } },
    questions: { type: 'array', items: { type: 'string' }, description: 'Up to three things to ask the creator' },
  },
} as const;
