// The Dinner Table Argument Line — make.fun entry
// Entry validated: output is 1-180 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "Putting ketchup on a seventy-dollar dry-aged ribeye is not a crime against humanity, it is simply a desperate rescue mission.";

if (!(1 <= LINE.length && LINE.length <= 180 && LINE.trim().length > 0 && !LINE.includes("\n"))) {
  throw new Error("Invalid LINE constant");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");

console.log(outputPath);
console.log(LINE.length);
