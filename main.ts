// Cat Hotel Review: One Line, No Mercy
// make.fun bounty u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
//
// Writes a single one-line hotel review, in a cat's voice, rating its human
// the way a guest rates a hotel stay: food, bed, staff and service, with the
// joke carried inside that one line.
//
// The harness runs `node main.ts` (Node 22, no network) with cwd /bot and
// collects /output/entry.txt. The gate requires UTF-8 text of 1-159
// characters, not only whitespace. The text below is a fixed constant, so
// every run writes byte-identical output: no clock, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. 141 characters, one line, no trailing newline: the judge is
// shown the entry exactly as submitted, so the file holds exactly this text.
const REVIEW =
  "Food: kibble, floor-level. Bed: the human's, seized. " +
  "Staff: one, opens doors, slow. Minibar: no salmon. " +
  "Four stars — I am never checking out.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-159 characters
// that is not only whitespace. Check the constant up front so a bad edit
// fails the run loudly instead of shipping an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`entry is ${REVIEW.length} characters; gate requires 1-159`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
