import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry point resolves its sources from its own directory, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const LINE =
  "I set my stop-loss at $61,200 and my liquidation at $61,199. One wick took both in 4 seconds. The exchange emailed me: 'Better luck next paycheck.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
