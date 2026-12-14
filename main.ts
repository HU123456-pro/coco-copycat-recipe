// The Coco Mademoiselle Copycat Perfume Recipe Contest — make.fun entry
// An original inspired-by DIY recipe built from the fragrance's public notes.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Mademoiselle-at-Home (inspired-by, ~15% perfume oil, makes 10 ml)",
  "You need: a 10 ml amber spray bottle, 8.5 ml perfumer's alcohol (or 190-proof vodka), essential/fragrance oils, a dropper.",
  "Blend in this order (69 drops total): patchouli 8 drops, vetiver 3, vanilla 6, white musk 8; then May rose 10, jasmine 8, lychee 4; finish with Sicilian orange 12 and bergamot 10.",
  "Cap and roll gently (don't shake hard). Rest in a cool dark drawer 2 weeks, rolling daily; the citrus will soften into the rose-jasmine heart over the patchouli-musk base.",
  "Patch-test on your inner wrist first and wait 24 hours. Keep away from eyes, broken skin, kids and pets; stop if it irritates.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
