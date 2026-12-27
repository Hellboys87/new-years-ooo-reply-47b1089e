// The Funniest Out-of-Office Reply for New Year's Day
// One sentence, written to /output/entry.txt for the grader.

import { mkdirSync, writeFileSync } from "node:fs";

// Triple beat: the auto-reply showed up alone, read the email,
// did absolutely nothing about it, and wants tomorrow off too.
const line =
  "I'm out of office for New Year's Day, so this auto-reply showed up alone, read your email, did absolutely nothing about it, and is already asking for tomorrow off.";

// Sanity checks: exactly one sentence within the length limit.
if (line.length < 1 || line.length > 280) {
  throw new Error(`Line length ${line.length} is outside 1-280 characters.`);
}
if (!line.endsWith(".") || /[.!?]/.test(line.slice(0, -1))) {
  throw new Error("Line must be exactly one sentence ending in a period.");
}
if (line.includes("\n")) {
  throw new Error("Line must not contain line breaks.");
}

// Write the entry, creating the output directory if needed.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
