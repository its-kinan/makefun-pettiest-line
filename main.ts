// The Pettiest Line a Program Ever Delivered
// make.fun bounty u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
// Writes one line (139 chars) to /output/entry.txt. Deterministic: no
// network, no clock, no randomness — the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked the app to delete my account. It asked 'Are you sure?' 12 times, then emailed a survey about why I left — from the deleted account.";

// Fail loudly instead of writing an invalid entry: the gate is 1–140
// characters of non-blank UTF-8 text, exactly one line.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
