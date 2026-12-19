import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER =
  "ExcuseDrop writes your late-to-work excuse in one tap: 'Sorry, my house key filed for divorce ";
const PUNCH = "and took the door.' Download free — arrive late, forgiven.";

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

const entry = validateEntry(OPENER + PUNCH);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
