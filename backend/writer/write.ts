// Writes one creator's week through the Claude API, then checks it. If the checks find anything,
// Claude gets one go at fixing it before the week is shown to the creator.
import Anthropic from '@anthropic-ai/sdk';
import { check, type Issue } from './checks.ts';
import { creatorMessage, RULES, WEEK_SCHEMA } from './prompt.ts';
import type { WriterBrand, WrittenWeek } from './types';

export const MODEL = 'claude-opus-5-6';

export async function writeWeek(b: WriterBrand, client = new Anthropic()) {
  const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: 'user', content: creatorMessage(b) }];
  const usage = { input_tokens: 0, output_tokens: 0 };

  const ask = async (): Promise<WrittenWeek> => {
    const res = await client.beta.messages
      .stream({
        model: MODEL,
        max_tokens: 64000,
        output_config: { effort: 'medium', format: { type: 'json_schema', schema: WEEK_SCHEMA as unknown as Record<string, unknown> } },
        system: [{ type: 'text', text: RULES, cache_control: { type: 'ephemeral' } }],
        messages,
        // If a safety filter declines, the API retries on another model in the same call.
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
      })
      .finalMessage();
    usage.input_tokens += res.usage.input_tokens + (res.usage.cache_read_input_tokens ?? 0) + (res.usage.cache_creation_input_tokens ?? 0);
    usage.output_tokens += res.usage.output_tokens;
    if (res.stop_reason !== 'end_turn') throw new Error(`No usable week: ${res.stop_reason}`);
    const text = res.content.findLast((c) => c.type === 'text');
    if (text?.type !== 'text') throw new Error('No usable week: empty reply');
    messages.push({ role: 'assistant', content: res.content });
    return JSON.parse(text.text) as WrittenWeek;
  };

  let week = await ask();
  let issues: Issue[] = check(b, week);
  if (issues.length) {
    messages.push({
      role: 'user',
      content: `These posts break a rule. Fix only what is listed and send the whole week again.\n${issues.map((i) => `- ${i.slot}: ${i.rule}. ${i.detail}`).join('\n')}`,
    });
    const fixed = await ask();
    const left = check(b, fixed);
    if (left.length <= issues.length) {
      week = fixed;
      issues = left;
    }
  }
  return { week, issues, usage };
}
