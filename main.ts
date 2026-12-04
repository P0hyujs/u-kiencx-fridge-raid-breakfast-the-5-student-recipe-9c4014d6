// Fridge Raid Breakfast: The $5 Student Recipe
// Writes the recipe to <MAKEFUN_OUTPUT_DIR>/entry.txt (gate: 1-1000 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "THE 10-MINUTE FRIDGE-RAID POWER SCRAMBLE — one pan, ~31 g protein.\n" +
  "\n" +
  "Ingredients (1 serving): 2 eggs; 100 g frozen mixed veg; 1 slice bread; 150 g Greek yogurt; 1 tsp oil; salt, black pepper, a pinch of chilli flakes.\n" +
  "\n" +
  "1. Toast the bread in a dry pan, 1 minute a side. Set aside.\n" +
  "2. Heat the oil in the same pan. Tip in the frozen veg and fry 2 minutes, stirring, until hot and dry.\n" +
  "3. Beat the eggs with salt and pepper, pour over the veg, and scramble gently for 2 minutes until just set.\n" +
  "4. Pile the scramble on the toast, scatter the chilli flakes, and eat with the yogurt on the side.\n" +
  "\n" +
  "Protein: ~31 g per serving (eggs 12 g, yogurt 15 g, bread 4 g).";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (ENTRY.length < 1 || ENTRY.length > 1000) throw new Error("entry out of gate");
for (const step of ["1. ", "2. ", "3. ", "4. "]) {
  if (!ENTRY.includes(step)) throw new Error(`missing numbered step ${step}`);
}
if (!ENTRY.includes("Protein:")) throw new Error("missing protein figure");
console.log(`fridge-raid: verified entry.txt (${ENTRY.length} chars, 1 serving, in gate)`);
