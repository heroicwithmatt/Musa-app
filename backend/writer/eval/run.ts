// The quality test. From backend/:
//   npx tsx writer/eval/run.ts prompts <dir>        write each brand's full prompt to a file
//   npx tsx writer/eval/run.ts api <dir> [ids]      write the weeks through the Claude API (costs money, needs a key)
//   npx tsx writer/eval/run.ts check <dir>          run the rule checks over the weeks in a folder
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { check } from '../checks.ts';
import { creatorMessage, RULES, WEEK_SCHEMA } from '../prompt.ts';
import type { WrittenWeek } from '../types';
import { writeWeek } from '../write.ts';
import { BRANDS } from './brands.ts';

const [mode, dir, ids] = process.argv.slice(2);
if (!mode || !dir) throw new Error('Usage: run.ts prompts|api|check <dir> [ids]');
mkdirSync(dir, { recursive: true });
const picked = BRANDS.filter((b) => !ids || ids.split(',').includes(b.id));

if (mode === 'prompts') {
  for (const b of picked) {
    writeFileSync(join(dir, `${b.id}.prompt.md`), `${RULES}\n\n---\n\n${creatorMessage(b)}\n\nReply with JSON matching this schema:\n${JSON.stringify(WEEK_SCHEMA)}\n`);
  }
} else if (mode === 'api') {
  for (const b of picked) {
    const { week, usage } = await writeWeek(b);
    writeFileSync(join(dir, `${b.id}.json`), JSON.stringify(week, null, 2));
    console.log(b.id, usage.input_tokens, 'in', usage.output_tokens, 'out');
  }
} else if (mode === 'check') {
  let posts = 0;
  let clean = 0;
  for (const b of picked) {
    const file = join(dir, `${b.id}.json`);
    if (!existsSync(file)) continue;
    const week = JSON.parse(readFileSync(file, 'utf8')) as WrittenWeek;
    const issues = check(b, week);
    const bad = new Set(issues.map((i) => i.slot));
    posts += week.posts.length;
    clean += week.posts.filter((p) => !bad.has(p.slot)).length;
    console.log(`${b.id}: ${week.posts.length - week.posts.filter((p) => bad.has(p.slot)).length}/${week.posts.length} clean`);
    for (const i of issues) console.log(`   ${i.slot} ${i.rule}: ${i.detail}`);
  }
  console.log(`\n${clean}/${posts} posts pass every check`);
}
