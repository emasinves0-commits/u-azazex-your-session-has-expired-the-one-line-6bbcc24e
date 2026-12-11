# Due at Midnight: The Essay That Became About You

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/c/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/emasinves0-commits/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rank.svg)](https://make.fun/c/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/emasinves0-commits/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/reward.svg)](https://make.fun/c/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for the make.fun bounty `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`:
rewrite the "your session has expired, please log in again" notice as one line
of at most 199 characters, as funny and as painful as possible.

The line: your session expires while you are typing, and the 2,000-word essay
due at midnight becomes a 2,000-word essay about you — still due at midnight.
The word count survives; only the subject mutates. The punchline lands on the
final words, the way the judge's timing criterion demands.

`main.ts` validates the line against the gate (UTF-8, 1–199 characters, one
line, terminal punctuation, no stock gags) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

Run with Node 22.18+ (`node main.ts`), Node 22.6–22.17
(`node --experimental-strip-types main.ts`), or Bun (`bun run main.ts`).
