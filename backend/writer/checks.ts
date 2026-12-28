// The playbook rules a computer can check. Runs on every week before the creator sees it.
import { weekSlots } from './slots.ts';
import { STYLES } from './prompt.ts';
import type { WriterBrand, WrittenWeek } from './types';

export type Issue = { slot: string; rule: string; detail: string };

const AI_WORDS = /\b(delve|testament|landscape|tapestry|elevate|unlock|unleash|embark|game[- ]changer|holistic|curated?|effortless(ly)?|seamless(ly)?|intentional(ly)?|embrace|navigat(e|ing)|journey|navigate)\b/i;
const NOT_BUT = /\b(it'?s|that'?s|this is|you'?re|they'?re|is|are|was)\s?(not|n't)\b[^.\n?!]{2,60}(\.|,|;)?\s*\n?(it'?s|that'?s|you'?re|they'?re|but)\b/i;
const EMOJI = /\p{Extended_Pictographic}/u;
const SMART = /[\u2018\u2019\u201C\u201D\u2013\u2014]/;
const PROMISE = /\b(guarantee|gain \d+|\d+k followers|go viral)\b/i;
const HEAVY = /\b(depress\w*|suicid\w*|self[- ]harm|panic attacks?|crisis|hopeless)\b/i;

/** Two sentences on one line. Quoted speech, decimals, times, initials and "..." are fine. */
function sentencesShareLine(text: string) {
  return text.replace(/"[^"]*"/g, 'quote').split('\n').find((l) => /[a-z)"'][.?!]["')]?\s+["'(]?[A-Za-z]/.test(l.replace(/\b(e\.g|i\.e|vs|approx|min|sec|no|mr|ms|dr|st)\./gi, '$1').replace(/\.\.\./g, '')));
}

export function check(b: WriterBrand, w: WrittenWeek): Issue[] {
  const out: Issue[] = [];
  const add = (slot: string, rule: string, detail = '') => out.push({ slot, rule, detail });
  const slots = weekSlots(b);
  const lib = new Map(b.library.map((m) => [m.id, m]));
  const emojisOk = ['Lots', 'A couple'].includes(b.answers['voice.emojis']?.[0] ?? '');
  const usedBy = new Map<string, string>();
  const styleDay = new Set<string>();

  if (w.posts.map((p) => p.slot).join() !== slots.map((s) => s.id).join()) add('week', 'slots', 'posts do not match the slots');

  for (const p of w.posts) {
    const slot = slots.find((s) => s.id === p.slot);
    if (!slot) continue;
    const parts = [p.hook, ...p.slides.flatMap((s) => [s.title, s.body]), p.caption];
    const all = parts.join('\n');

    if (!STYLES[slot.kind].includes(p.style)) add(p.slot, 'style', `${p.style} is not a ${slot.kind} style`);
    if (p.style === 'event poster' && !b.events.length) add(p.slot, 'made-up event', p.hook.replace(/\n/g, ' / '));
    if (styleDay.has(slot.day + p.style)) add(p.slot, 'style', 'same style twice in a day');
    styleDay.add(slot.day + p.style);

    for (const t of parts) {
      const l = sentencesShareLine(t);
      if (l) add(p.slot, 'one sentence per line', l);
    }
    const ai = all.match(AI_WORDS);
    if (ai) add(p.slot, 'AI word', ai[0]);
    const nb = all.match(NOT_BUT);
    if (nb) add(p.slot, 'not X but Y', nb[0].replace(/\n/g, ' / '));
    if (!emojisOk && EMOJI.test(all)) add(p.slot, 'emoji');
    if (SMART.test(all)) add(p.slot, 'curly quotes or long dash', all.match(SMART)![0]);
    if (/\*\*|#\w/.test(all)) add(p.slot, 'bold or hashtag');
    if (PROMISE.test(all)) add(p.slot, 'promise', all.match(PROMISE)![0]);
    if (HEAVY.test(all) && !/13 11 14/.test(p.caption)) add(p.slot, 'crisis line missing', all.match(HEAVY)![0]);
    const length = p.caption.split(/\s+/).length;
    const cap = { 'One line': 60, 'A few lines': 110, 'Mini story': 230 }[b.answers['voice.length']?.[0] ?? ''] ?? 230;
    if (length > cap) add(p.slot, 'caption longer than they asked for', `${length} words`);
    if (!p.caption.includes('?')) add(p.slot, 'no question in caption');

    const words = p.hook.split(/\s+/).length;
    if (words > 24) add(p.slot, 'hook too long', `${words} words`);

    if (slot.kind === 'Carousel') {
      if (p.slides.length < 5 || p.slides.length > 7) add(p.slot, 'slide count', `${p.slides.length}`);
      if (p.media.length !== p.slides.length + 1) add(p.slot, 'media count', `${p.media.length} for ${p.slides.length + 1} frames`);
      const again = p.media.find((id, i) => id === p.media[i - 1]);
      if (again) add(p.slot, 'same photo on two slides in a row', again);
      const many = p.media.find((id) => p.media.filter((x) => x === id).length > 2);
      if (many) add(p.slot, 'same photo more than twice', many);
      for (const s of p.slides) if (s.body.split(/\s+/).length > 40) add(p.slot, 'slide too long', s.title);
    } else {
      if (p.slides.length) add(p.slot, 'slides on a single post');
      if (p.media.length !== 1) add(p.slot, 'media count', `${p.media.length}`);
    }
    if (slot.kind === 'Reel' && !p.music) add(p.slot, 'reel has no music');

    for (const id of new Set(p.media)) {
      const m = lib.get(id);
      if (!m) {
        add(p.slot, 'made-up clip', id);
        continue;
      }
      if (slot.kind === 'Reel' && m.type !== 'video') add(p.slot, 'reel needs a video', id);
      if (slot.kind !== 'Reel' && m.type === 'video') add(p.slot, 'photo post uses a video', id);
      if (m.hasText) add(p.slot, 'text burned in', id);
      if (m.usedPostsAgo && m.usedPostsAgo <= 15) add(p.slot, 'used too recently', id);
      if (m.face && b.answers['content.face']?.[0] === 'Never') add(p.slot, 'shows face', id);
      if (usedBy.has(id) && usedBy.get(id) !== p.slot) add(p.slot, 'clip used twice this week', id);
      usedBy.set(id, p.slot);
    }
  }

  // Across the week: hooks that all sound the same are the first thing a reader notices.
  const n = w.posts.length;
  const you = w.posts.filter((p) => /^you('re|'ve|r)?\b/i.test(p.hook));
  if (you.length > Math.ceil(n / 3)) add('week', 'hooks open the same way', `${you.length} of ${n} start with "You"`);
  const short = w.posts.filter((p) => p.hook.split(/\s+/).length <= 10).length;
  if (short < Math.floor(n / 2)) add('week', 'too few short hooks', `${short} of ${n}`);
  return out;
}
