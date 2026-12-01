// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the cat's one-line apology to /output/entry.txt (1-200 chars, one sentence).
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "My deepest apologies — the coffee was already falling, your keyboard simply caught it, and I have decided to forgive you for leaving it in my way.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
