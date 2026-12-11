// Due at Midnight: The Essay That Became About You
//
// Entry for the make.fun bounty
// `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`:
// rewrite the "your session has expired, please log in again" notice
// as ONE line of at most 199 characters, as funny and as painful as
// possible.
//
// The cruelest expired session is the one that strikes mid-typing,
// minutes before a deadline. This line keeps the word count
// intact -- all 2,000 words survive -- and mutates only the subject:
// the essay due at midnight is now an essay about the person who
// lost it, still due at midnight. The punchline is the final
// phrase, "about you", exactly where the judge's timing criterion
// wants the sting to land.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 120 characters, one line, ends on the punchline.
const ENTRY =
  "Your session expired while you were typing. Your 2,000-word essay, due at midnight, is now a 2,000-word essay about you.";

// The gate: UTF-8 text, 1 to 199 characters, not only whitespace.
const GATE_MIN = 1;
const GATE_MAX = 199;

// Count Unicode code points, the way the gate counts.
function charCount(text: string): number {
  return [...text].length;
}

function byteCount(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Refuse to write anything the scorer would mark invalid. A loud
// failure here beats a silent zero on the board.
function assertGate(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry is blank; the gate needs real text");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry spans more than one line; the task is a one-line rewrite");
  }
  const n = charCount(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`entry is ${n} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
}

// The judge's second criterion is timing: the joke must land on its
// final words. Require terminal punctuation so the punchline is
// the last thing read, never a trailing fragment.
function assertTiming(text: string): void {
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry does not close with terminal punctuation; the punchline must land last");
  }
}

// The third criterion is a take no other line would reach. Guard
// against the stock gags the brief forbids, so a future edit that
// drifts into saturated territory fails here instead of on stage.
const STOCK_GAGS = [
  "for your security",
  "it's not you, it's me",
  "turning it off and on",
  "patience has also expired",
  "please log in again",
];

function assertFresh(text: string): void {
  const lower = text.toLowerCase();
  for (const gag of STOCK_GAGS) {
    if (lower.includes(gag)) {
      throw new Error(`entry uses the stock gag "${gag}"; find a fresher angle`);
    }
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function main(): void {
  assertGate(ENTRY);
  assertTiming(ENTRY);
  assertFresh(ENTRY);
  const file = outputPath();
  writeFileSync(file, ENTRY, "utf8");
  chmodSync(file, 0o644);
  console.log(`entry written to ${file}`);
  console.log(ENTRY);
  console.log(`characters: ${charCount(ENTRY)} / ${GATE_MAX}`);
  console.log(`bytes: ${byteCount(ENTRY)}`);
}

main();
