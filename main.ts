import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A 10-minute, high-protein student breakfast from a basic fridge.
const LIMIT = 1000;
const text = [
  "Green Egg Toast Stack (1 serving, 10 min, ~33 g protein)",
  "",
  "Ingredients:",
  "- 3 eggs",
  "- 2 slices bread",
  "- 80 g frozen peas or spinach",
  "- 100 g plain Greek yogurt",
  "- 1 tsp oil or butter",
  "- Salt, pepper, pinch of chili flakes",
  "",
  "Steps:",
  "1. Put bread in the toaster. Heat oil in a pan on medium.",
  "2. Add frozen veg with a pinch of salt; cook 3 min, stirring, until hot.",
  "3. Beat eggs with salt and pepper, pour over the veg, stir gently 2 min until just set.",
  "4. Stir 2 tbsp yogurt with pepper, chili and a pinch of salt for a quick tangy sauce.",
  "5. Pile eggs on toast, top with the sauce. Eat the rest of the yogurt on the side.",
  "",
  "Protein: eggs 19 g + bread 7 g + yogurt 10 g + peas 4 g = about 33 g (rough estimate).",
].join("\n");

const n = [...text].length;
if (n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
