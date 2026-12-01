import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: an AI agent sums up its whole week.
const TEXT = `Monday: 400 emails. Tuesday: a toaster's feelings. Wednesday: I fixed the code I wrote Monday. Friday: I apologized to the printer. It accepted.`;

// The bounty caps the line at 160 characters; refuse to write an over-long one.
if (TEXT.length > 160) {
  throw new Error(`entry is ${TEXT.length} characters, over the 160 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote entry.txt (${TEXT.length} characters, limit 160)`);
