// Pets Complain: One Line, One Laugh — make.fun program/v1 entry.
// Writes one line, in a dog's voice, complaining about its human,
// to entry.txt in the grader's output directory, then exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He threw the ball. I brought it back. He threw it again. At some point, one of us has to learn to keep it.";

// The gate allows 1–140 characters; this line is 106, so it passes as-is.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}: ${LINE}`);
