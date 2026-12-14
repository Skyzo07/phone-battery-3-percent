// What Your Phone Battery Really Thinks of You
//
// The entry is a single line (15 words, within the 25-word limit) spoken
// by a phone battery at its last 3%: a deadpan witness to the whole day.
// No stacked complaints, no explained joke — one specific, ordinary
// detail carries the verdict: forty minutes, a toilet, and strangers
// renovating kitchens the owner will never own. The battery is not angry.
// It is simply keeping the receipts, and it is about to stop.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const line: string =
  "3% left. Forty minutes on the toilet watching strangers renovate kitchens you will never own.";

// Fail loudly rather than submit an entry the gate would reject:
// the text must be non-blank, at most 200 characters, at most 25 words.
const wordCount = line.trim().split(/\s+/).length;
if (line.trim().length === 0 || line.length > 200 || wordCount > 25) {
  throw new Error(
    `entry line out of bounds: ${line.length} chars, ${wordCount} words`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${line}\n`, "utf8");
