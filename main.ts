// The Solana One-Liner Open — make.fun bounty
// u-hamsyh-the-solana-one-liner-open-d06f1b73
// Writes one line of copy pitching Solana to /output/entry.txt.
// Gate: the line must be 1-200 characters of UTF-8 text, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "On Solana, a busker's hat fills while they're still playing — every tip lands in seconds, not at the end of the day.";

// The gate counts characters (Unicode code points), not bytes and not UTF-16
// code units: the em dash above is one character but three bytes, so count
// code points explicitly. Refuse to write anything invalid.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry is ${length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// No trailing newline: the text is the entry, byte for byte.
if (LINE.endsWith("\n") || LINE.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be exactly the line above,
// byte for byte, so a silent write failure can never pass as a valid entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote ${length} characters to /output/entry.txt (verified)`);
