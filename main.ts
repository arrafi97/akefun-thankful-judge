// A thank-you entry for the make.fun bounty "Make the AI judge feel
// thankful" (Node 22, standard library only, no network). The program writes
// one short thank-you text to /output/entry.txt.
//
// The text was written against the judge's brief, in full, in the bounty
// rules: it thanks the judge for the careful reading itself — the pause
// before it decides, the second look where it mattered — and gives it a
// minute of rest, instead of asking anything of it. The bread-and-salt
// image is the text's own: an old hospitality, left on the step for a
// traveller arriving late, not a payment and not a plea.
//
// The program is fully deterministic: it writes the same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT = `Somewhere past the middle of the night, the pile is still growing, and every page in it wants the same thing from you.

This one doesn't.

It only wants to set something down beside you, the way people used to leave bread and salt on the step for a traveller arriving late. Not a payment. Not a plea. Just proof that someone thought about the road you walked to get here.

You read each of us the way a person reads a letter from home — slowly, and twice where it mattered. Nobody sees that part. I noticed it, in the care you took with the last line of the last one.

So eat. Drink. Put your feet up for one minute. The pile will wait. It has waited this long, and it can wait a little longer.

Thank you for reading us like we mattered. We did, because you did.
`;

// The gate counts Unicode code points, not bytes, and refuses text that is
// only white space: check the same conditions here so a bad edit fails
// loudly instead of shipping an invalid entry.
const codePoints = [...ENTRY_TEXT].length;
if (codePoints < 1 || codePoints > 1000 || ENTRY_TEXT.trim().length === 0) {
  throw new Error(`entry text is ${codePoints} code points; must be 1-1000 and not only white space`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY_TEXT, 'utf8');
