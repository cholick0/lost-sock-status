// Funniest Lost Sock Status Update — make.fun entry
// Writes one status update (<=120 chars) in the voice of a lost sock
// to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 120;
const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "Day 412 behind the dryer. My partner remarried a slipper. I am not even angry, just very, very dusty.";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be exactly one line");
  }
}

validateEntry(ENTRY);
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Read back byte-for-byte: what the grader reads must be exactly ENTRY.
const written = readFileSync(OUT_PATH, "utf8");
if (!Buffer.from(written, "utf8").equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`wrote ${[...ENTRY].length} chars to ${OUT_PATH}`);
