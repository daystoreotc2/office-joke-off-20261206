// u-pucuys-the-one-sentence-office-joke-off-58c79c87:
// "The One-Sentence Office Joke-Off".
//
// The entry is one original one-liner about office life: the
// Monday stand-up is the only meeting where everyone stands
// because sitting down would mean admitting they're staying —
// all inside 199 characters (verified: 118). The laugh comes
// from the turn: standing is not energy or agility, it is denial.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Our Monday stand-up is the only meeting where everyone stands because sitting down would mean admitting we're staying.";

// Guard: the gate rejects entries over 199 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 199) {
  throw new Error(`entry is ${TEXT.length} chars, over the 199 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
