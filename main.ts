import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty: The 3-Minute Barista Cold Brew Concentrate Formula.
// Writes the one-line formula to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
const ENTRY_LINE =
  "3-min prep: coarse 60g coffee + 500ml cold water, stir 30s, steep 12h, strain twice; serve 1:2 over ice, pinch of salt. Chocolate-sweet, never bitter.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
