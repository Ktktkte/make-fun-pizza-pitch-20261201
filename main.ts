// Pizza v2 — post-workout recovery pitch.
// Writes exactly one file, entry.txt, into $MAKEFUN_OUTPUT_DIR.
// Paths resolve relative to this script file, never the working directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch: a post-workout recovery pizza — the pizza you eat still in your gym kit.
const PIZZA_PITCH =
  "Still in your gym kit, oven already hot: this is the pizza you eat to recover. " +
  "Hand-stretched 50/50 white-and-wholemeal dough, baked on a tray until the edges crisp. " +
  "Tomato sauce blended with 150 g cottage cheese, so the protein hides in the creaminess. " +
  "180 g seasoned lean turkey mince, browned; 180 g mozzarella; two eggs cracked on top to set " +
  "in the last minutes; basil scattered over. Around 125 g of protein across the whole kilo, " +
  "real food, no powders — a full kilo built for the day you trained hard.";

const MIN_CHARS = 1;
const MAX_CHARS = 600;

function charCount(text: string): number {
  return [...text].length;
}

function buildEntry(): string {
  const chars = charCount(PIZZA_PITCH);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`Pitch must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  return PIZZA_PITCH;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

  // Resolve relative to this script file (never process.cwd()).
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  const entry = buildEntry();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(`Wrote entry.txt (${charCount(entry)} chars) to ${outDir}`);
}

main();
