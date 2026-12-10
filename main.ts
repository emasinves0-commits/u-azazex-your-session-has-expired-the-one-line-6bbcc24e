// 47 Tabs Behind the Blur: Readable, Untouchable, and the Login Box Is the Only Thing in Focus
//
// Entry for the make.fun bounty
// `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`:
// rewrite the "your session has expired, please log in again" notice
// as ONE line of at most 199 characters, as funny and as painful as
// possible.
//
// The cruelest second of an expired session is not the login box.
// It is the moment you can still SEE everything you were working on
// behind the blur -- every tab, every word -- and touch none of it.
// This line stages exactly that second: 47 research tabs, still
// open, readable and untouchable, while the only thing the screen
// will focus on is the password field. The punchline is the final
// phrase, where the judge's timing criterion wants it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 119 characters, one line, ends on the punchline.
const ENTRY =
  "Your 47 research tabs are still open behind the blur — readable, untouchable; the login box is the only thing in focus.";

// The gate: UTF-8 text, 1 to 199 characters, not only whitespace.
const GATE_MIN = 1;
const GATE_MAX = 199;

// Count Unicode code points, the way the gate counts: the em dash
// above is one character even though it is three bytes on disk.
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
