// Entry for make.fun's u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb.
// Excuse for being late because a cat sat on your shoes (<=159 chars!).
// Second pass: swapped the worn restraining-order line for warm sneakers,
// unblinking stare, and a dry "pays no rent here" ending (139 chars).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  'Late because my cat sat on both warm sneakers, stared unblinking as I reached for my keys, and reminded me who actually pays no rent here.';

if (LINE.trim().length < 1 || LINE.length > 159 || /[\r\n]/.test(LINE)) {
  throw new Error(`invalid line length=${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
