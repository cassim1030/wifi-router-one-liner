// One Line: Your Wi-Fi Router Finally Confesses
// slug: u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I play dead at the climax so you'll unplug me, count to thirty, and beg me to come back like you mean it.";
const MAX_CHARS = 280;

function checkEntry(text: string): number {
  const chars = [...text].length;
  if (!text.trim() || chars < 1 || chars > MAX_CHARS) throw new Error(`gate: ${chars}`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  return chars;
}

function writeEntry(text: string): void {
  const chars = checkEntry(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

writeEntry(entry);
