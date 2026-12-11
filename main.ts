import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "Your session expired while you were typing. Your 2,000-word essay, due at midnight, is now a 2,000-word essay about you.";

const DEFAULT_OUTPUT_DIR = "/output";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;

mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entryText + "\n", "utf8");
chmodSync(outputPath, 0o644);
