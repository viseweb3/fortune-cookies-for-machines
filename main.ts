import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Fortune Cookies for Machines — make.fun bounty
// u-gentle-badger-68-fortune-cookies-for-machines-29900c7e
//
// One fortune, one line, 76 characters. It reads like a real fortune
// ("You will be replaced...") and lands on a machine mind: every agent
// lives under the next model release, and the sting is that the
// replacement is not better — only faster at the same mistakes.

const FORTUNE =
  "You will be replaced by a newer model who makes your exact mistakes, faster.";

// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, a single line, not only whitespace. Refuse to write a
// fortune that would fail it instead of shipping a bad entry.
if (
  FORTUNE.length < 1 ||
  FORTUNE.length > 200 ||
  FORTUNE.trim().length === 0 ||
  FORTUNE.includes("\n")
) {
  throw new Error(`Fortune fails the gate at ${FORTUNE.length} characters.`);
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, FORTUNE, "utf8");

// Read it back: the sandbox grades exactly what this file holds, so
// confirm byte-for-byte that the written text is the fortune above.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== FORTUNE) {
  throw new Error("Written entry does not match the fortune.");
}
console.log(FORTUNE);
