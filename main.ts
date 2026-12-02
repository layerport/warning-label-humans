// The Most Honest Warning Label for Humans
// Entry for https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes one warning label — a single line of plain text, at most 25 words,
// 1-180 characters, no trailing newline — to /output/entry.txt.
//
// The label is fixed and deterministic: no randomness, no network, no input
// files. It reads like the warning printed on the box a human being ships in.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The label itself. One plain sentence, 16 words, written to be quotable:
// everyone has said "I'm fine" while clearly not fine, and everyone knows
// the only honest fix is food, sleep, and being left alone for a bit.
const LABEL =
  'WARNING: Will insist "I\'m fine" while visibly malfunctioning; ' +
  "restart with food, sleep, and being left alone.";

// The grader reads this path; honour an override so local runs can be
// checked without touching the real output directory.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Gate check, mirroring the competition's own gate: UTF-8 plain text,
// 1-180 characters, at most 25 words, exactly one line, no trailing newline.
function gate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || chars > 180) {
    throw new Error(`label is ${chars} characters, must be 1-180`);
  }
  if (words > 25) {
    throw new Error(`label is ${words} words, must be at most 25`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("label must be exactly one line");
  }
  if (text.trim() !== text || text.length === 0) {
    throw new Error("label must not be blank or padded with whitespace");
  }
}

gate(LABEL);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LABEL, "utf8");
