// Sincerely Not Sorry: A Housecat's One-Line Apology
// The cat's shameless apology, written to /output/entry.txt.
// One sentence, 1-200 chars, no genuine regret anywhere in it.
// The joke lands in the final words: the cat forgives the human.
import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "My deepest apologies — the coffee was already falling, your keyboard simply caught it, and I have decided to forgive you for leaving it in my way.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(`${destination}/entry.txt`, `${APOLOGY}\n`, "utf8");
console.log(`wrote ${destination}/entry.txt (${APOLOGY.length} chars)`);
