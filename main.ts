// Entry for "Your Job in 2027: The Sharpest Line" (make.fun).
// Writes one sentence (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027, the best-paid job in tech will be apologizing to the AI agent that replaced your whole team — in exactly the tone it prefers.";

function writeEntry(text: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`Entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("Entry must be a single line");
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
}

writeEntry(line);
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
