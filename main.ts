// Save the Burnt Rice: A Three-Step Kitchen Rescue
// make.fun entry (Node 22, standard library only).
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, not
// only white space. The judge compares exactly-three-step rescues on
// practicality with what's at hand, keeping the saved rice fluffy rather
// than mushy, and cutting the burnt smell while keeping charred bits out.
//
// The rescue, in order: stop the scorch and vent without stirring the
// char up through the pot; lift only the pale top layer into a clean
// bowl, sacrificing a buffer layer above the burnt bottom; then let a
// bread slice under a cover absorb the burnt smell, discard it, and
// fluff with no added water so the grains stay separate.
//
// Written with no trailing newline. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = [
  "1. Off the heat; don't stir or scrape. Rest pot on a wet towel, lid off 1 minute to vent steam.",
  '2. Spoon pale top rice into a clean bowl, leaving a buffer over the char.',
  '3. Lay a bread slice on top, cover 5 minutes to absorb burnt smell; discard it, fluff gently, add no water.',
].join('\n');

// Self-check against the gate before writing: exactly three numbered
// steps, 1-280 characters, not only white space. Fail loudly rather
// than write an entry the gate would refuse.
const lines = ENTRY.split('\n');
if (
  lines.length !== 3 ||
  !lines.every((line, i) => line.startsWith(`${i + 1}. `)) ||
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${lines.length} lines`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
