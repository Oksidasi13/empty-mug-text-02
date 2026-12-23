// SPDX-License-Identifier: MIT
// Before the Pens Move In — one text message, in the mug's own deadpan
// voice, begging its drinker for an afternoon refill before the desk pens
// claim the empty mug as their new home. Deterministic: same output always.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 160;

const message =
  "hey stranger. 3pm, your mug's been empty since lunch, holding nothing " +
  'but a coffee ring and a grudge. refill me before the pens move in.';

const chars = [...message].length;
if (chars < 1 || chars > MAX_CHARS || message.trim() === '') {
  throw new Error(`entry text must be 1..${MAX_CHARS} characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), message, 'utf8');
console.error(`wrote ${chars}/${MAX_CHARS} chars to ${join(outDir, 'entry.txt')}`);
