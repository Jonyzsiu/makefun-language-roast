// One-Line Language Roast — make.fun bounty
// u-kiencx-one-line-language-roast-2f3f1500
//
// Writes a single roast line (1-160 chars) to /output/entry.txt.
// Deterministic: no randomness, no clock, no network, no input.
// The roast targets JavaScript's loose-equality coercion (==),
// a quirk every JS developer recognises on sight, via a fresh
// bouncer metaphor — punching at the language, punch at the end.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "JavaScript's == is a bouncer who waves anyone in as long as they vaguely resemble the name on the list.";

// Validation guards: the gate requires UTF-8 text of 1-160
// characters, not only whitespace, on a single line. Refuse to
// write anything that would fail the gate instead of emitting it.
const text = ROAST.normalize("NFC");
if (text.length < 1 || text.length > 160) {
  throw new Error(`roast length ${text.length} outside 1-160 characters`);
}
if (text.trim().length === 0) {
  throw new Error("roast must not be only whitespace");
}
if (/[\r\n]/.test(text)) {
  throw new Error("roast must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
