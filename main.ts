import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Restart required to install updates. Your 40 unsaved tabs, the report due at 9 a.m., and the client call in 12 minutes will all be exactly where you left them. Except the tab with the client's file.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 chars, got ${chars}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the entry");
}
console.log(`wrote entry.txt (${chars} chars, read-back verified)`);
