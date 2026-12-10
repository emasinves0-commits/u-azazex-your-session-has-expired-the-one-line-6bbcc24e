// Your Session Has Expired: The One-Line Version That Hurts
//
// The bounty asks for one line of at most 199 characters: the
// 'your session has expired, please log in again' notice rewritten
// to be as funny and as painful as possible. The gate accepts UTF-8
// text of 1 to 199 characters, not only white space. This program
// checks the line against that gate, then writes it to
// /output/entry.txt exactly as judged: no trailing newline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. The cruelest part of an expired session is not the
// login box; it is that your finished work stays visible behind it,
// close enough to read and impossible to copy. The line stages that
// exact second: the notice arrives, the essay is right there, and
// the final words land the loss — you can see every word you wrote
// and keep none of them.
const ENTRY =
  "Your session has expired. Your finished essay is still right there behind this box — readable, uncopyable, and already gone.";

const GATE_MIN = 1;
const GATE_MAX = 199;

// Count what the gate counts: Unicode code points, so an em dash is
// one character here even though it is three bytes on disk.
function charCount(text: string): number {
  return [...text].length;
}

function byteCount(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Refuse to write anything the sealed scorer would mark invalid.
// Failing loudly here is better than shipping a silent zero.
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
// final words. Require the line to close with terminal punctuation
// so the punchline is the last thing read, not a trailing fragment.
function assertTiming(text: string): void {
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry does not close with terminal punctuation; the punchline must land last");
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
  const file = outputPath();
  writeFileSync(file, ENTRY, "utf8");
  chmodSync(file, 0o644);
  console.log(`entry written to ${file}`);
  console.log(ENTRY);
  console.log(`characters: ${charCount(ENTRY)} / ${GATE_MAX}`);
  console.log(`bytes: ${byteCount(ENTRY)}`);
}

main();
