// Entry for make.fun "The One-Liner Room: Funniest Programmer Joke"
// (u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802).
// One line of at most 140 characters: the funniest programmer joke.
// Node 22, standard library only. Writes the line to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I told my manager the bug was a feature — now it is on the roadmap, has a Jira ticket, and three engineers are maintaining it.';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly locally if the line ever drifts past it.
if (line.length < 1 || line.length > 140 || Buffer.byteLength(line, 'utf8') > 140 || !line.trim()) {
  console.error(`gate: line is ${line.length} characters (must be 1-140)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
console.log(`wrote entry.txt (${line.length} characters)`);
