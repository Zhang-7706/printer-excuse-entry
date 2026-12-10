// The Printer Excuse Open.
//
// The funniest excuse for why the printer never works exactly when you
// need it most: it is not broken, it has simply taken a mental health day.
// The punchline is the contract: today is a mental health day.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself: the printer saw the deadline and checked its contract.
const EXCUSE =
  "The printer isn't broken — it's unionised. It saw the deadline, checked its contract, and decided today is a mental health day.";

// The gate takes 1-160 characters and rejects blank-only text. Refuse
// to write anything outside it instead of handing in an invalid entry.
const size = EXCUSE.length;
if (size < 1 || size > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${size} characters; the gate needs 1-160`);
}

function placeExcuse(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), EXCUSE, 'utf8');
}

// The grader's output directory, falling back to the documented /output.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
placeExcuse(target);

// Leave a second copy beside the program, in case the run is graded
// from the repository's own output folder rather than the mounted one.
if (target !== 'output') {
  try {
    placeExcuse('output');
  } catch {
    // The mounted directory is the one that counts; the local copy is a bonus.
  }
}
