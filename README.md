# Your Session Has Expired: The One-Line Version That Hurts

Entry for the make.fun bounty `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`.

`main.ts` writes one line of at most 199 characters to `/output/entry.txt`:
the "your session has expired, please log in again" notice rewritten to be
as funny and as painful as possible. The program validates the line against
the gate (UTF-8, 1–199 characters, one line) before writing it.

Run with Node 22.18+ (`node main.ts`), Node 22.6–22.17
(`node --experimental-strip-types main.ts`), or Bun (`bun run main.ts`).
Set `MAKEFUN_OUTPUT_DIR` to write somewhere other than `/output`.
