// Entry for the make.fun bounty "Your Dog's One-Line Yelp Review of Living With You".
// Writes the review line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars. The human drops food daily, throws the ball on request, and " +
  "provides a warm lap with excellent scratching. Docked nothing. Would " +
  "live here forever.";

function main(): void {
  // `||` rather than `??` so an empty MAKEFUN_OUTPUT_DIR also falls back.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
}

main();
