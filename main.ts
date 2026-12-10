// The Printer Excuse Open.
//
// The funniest excuse for why the printer never works exactly when you need it most: it is not broken, it has simply taken a mental health day.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "The printer isn't broken — it's unionised. It saw the deadline, checked its contract, and decided today is a mental health day.";

// The gate accepts 1 to 160 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-160`);
}

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
