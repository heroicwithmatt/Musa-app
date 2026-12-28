// Run from backend/: npx tsx --test writer/writer.test.ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type Anthropic from '@anthropic-ai/sdk';
import { packs } from '../../src/questions.ts';
import { check } from './checks.ts';
import { BRANDS } from './eval/brands.ts';
import { creatorMessage } from './prompt.ts';
import { weekSlots } from './slots.ts';
import type { WriterBrand, WrittenWeek } from './types';
import { writeWeek } from './write.ts';

const zoe = BRANDS.find((b) => b.id === 'zoe')!;
const plain: WriterBrand = { ...zoe, perDay: 1, days: [true, false, false, false, false, false, false], slotKinds: ['Reel'] };
const good: WrittenWeek = {
  posts: [{ slot: '0-0', style: 'text on clip', hook: 'Freeze your leftover coffee', slides: [], caption: 'Use the cubes as ice.\nWhat do you order?', media: ['z09'], music: 'Slow lo-fi' }],
  shotList: [],
  questions: [],
};
const withPost = (patch: Partial<WrittenWeek['posts'][number]>): WrittenWeek => ({ ...good, posts: [{ ...good.posts[0], ...patch }] });
const rules = (w: WrittenWeek, b = plain) => check(b, w).map((i) => i.rule);

test('sample brands only use answers the app can save', () => {
  for (const b of BRANDS) {
    for (const [key, picked] of Object.entries(b.answers)) {
      const [pack, id, follow] = key.split('.');
      const q = packs.find((p) => p.id === pack)?.questions.find((x) => x.id === id);
      assert.ok(q, `${b.id}: ${key}`);
      const main = b.answers[`${pack}.${id}`] ?? [];
      const asked = follow ? (q.then?.[main[0]] ?? q.then?.['*']) : q;
      assert.equal(asked?.id, follow ?? id, `${b.id}: ${key}`);
      const options = asked!.options[0] === '$picked' ? main : asked!.options;
      for (const p of picked) assert.ok(options.includes(p), `${b.id}: ${key} has no option "${p}"`);
    }
  }
});

test('focus never repeats back to back, and a paused week is empty', () => {
  for (const b of BRANDS) {
    const f = weekSlots(b).map((s) => s.focus);
    assert.ok(f.every((x, i) => x !== f[i - 1]));
  }
  assert.deepEqual(weekSlots({ ...zoe, away: { mode: 'pause', place: '' } }), []);
});

test('a clean week passes', () => assert.deepEqual(check(plain, good), []));

test('catches the mistakes the playbook lists', () => {
  assert.ok(rules(withPost({ media: ['nope'] })).includes('made-up clip'));
  assert.ok(rules(withPost({ media: ['z02'] })).includes('reel needs a video'));
  assert.ok(rules(withPost({ caption: 'Do this. Then that.\nOk?' })).includes('one sentence per line'));
  assert.ok(rules(withPost({ caption: 'I had depression.\nYou?' })).includes('crisis line missing'));
  assert.ok(rules(withPost({ music: '' })).includes('reel has no music'));
  assert.ok(rules(withPost({ hook: 'Go \u2014 now' })).includes('curly quotes or long dash'));
});

test('onboarding stories reach the writer with their question', () => {
  const msg = creatorMessage({ ...zoe, stories: { start: 'My sister gave me her old camera.', lesson: '  ' } });
  assert.ok(msg.includes('- (How did you get into what you post about?) My sister gave me her old camera.'));
  assert.ok(!msg.includes('What did you get wrong at first?'));
});

test('event poster is only offered when there is a real event', () => {
  assert.ok(!creatorMessage(zoe).includes('event poster'));
  assert.ok(creatorMessage({ ...zoe, events: ['Market stall on Saturday'] }).includes('event poster'));
});

test('a week that breaks a rule goes back once and the fixed one is kept', async () => {
  const replies = [withPost({ music: '' }), good];
  const seen: number[] = [];
  const client = {
    beta: {
      messages: {
        stream: (req: { messages: unknown[] }) => {
          seen.push(req.messages.length);
          const text = JSON.stringify(replies.shift());
          return { finalMessage: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text }], usage: { input_tokens: 1, output_tokens: 1 } }) };
        },
      },
    },
  } as unknown as Anthropic;
  const out = await writeWeek(plain, client);
  assert.deepEqual(out.issues, []);
  assert.deepEqual(out.week, good);
  assert.deepEqual(seen, [1, 3]);
});
