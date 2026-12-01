import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry files are always resolved relative to this script, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const pitch = [
  "A kilo of pizza that eats like a cheat meal and counts like a gym meal.",
  "The dough is enriched with Greek yoghurt, rolled thin, then baked hot on a tray until the edges crisp and the middle stays chewy.",
  "Over it: tomato, garlic and oregano sauce, 200 g of molten mozzarella, 150 g of sliced chicken breast, and a spoon of parmesan snowed on top.",
  "Around 120 g of protein across the whole kilo — real food, no powders, no sad diet crust.",
  "Slice it, hear the crunch, pull the cheese. One kilo. Zero compromise. Make it tonight in your home oven.",
].join(" ");

// Hard cap from the bounty spec: 1–600 UTF-8 chars.
const charCount = [...pitch].length;
if (charCount < 1 || charCount > 600) {
  throw new Error(`Pitch must be 1–600 chars, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
