import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: familiar family escalation, a concrete headcount, and a
// blame-shifting twist at the end instead of a flat description.
const line =
  "My grandmother tried to hang up her new phone, accidentally added 23 relatives and one priest, then asked why I hadn't left yet.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: UTF-8 text, 1-200 characters, exactly one line.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200 || /[\r\n]/.test(line) || line.trim() === "") {
  console.error(`Gate check failed: ${charCount} characters`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");

// Verify what landed on disk is byte-for-byte the intended single line.
const written = readFileSync(entryPath, "utf8");
if (written !== line) {
  console.error("Gate check failed: entry.txt does not match the intended line");
  process.exit(1);
}
console.log(`Wrote entry.txt (${charCount} characters)`);
