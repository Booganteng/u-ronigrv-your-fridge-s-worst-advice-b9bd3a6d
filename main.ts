// Your Fridge's Worst Advice — one line of terrible advice from a fridge.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt, where the
// sealed scorer gates it (UTF-8 text, 1 to 280 characters) and the house
// judge compares it pairwise against the other entries.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the fridge tried to help with the power bill, melted the ice
// cream, and now reframes the disaster as motivation. The laugh lands on
// the last clause — soup is just ice cream that believes in itself — a
// twist no stock fridge gag uses, in the fridge's own honest-help voice.
const LINE =
  "I turned the freezer down to save on the power bill, so the ice cream is soup now — drink it, soup is just ice cream that believes in itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate is strict: 1-280 UTF-8 chars, not only whitespace. Fail loudly
// here instead of shipping an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  console.error(`entry.txt would be invalid: ${LINE.length} chars`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read the file back and verify what was actually written.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  console.error("entry.txt mismatch: written content differs from the line");
  process.exit(1);
}
if (written.length < 1 || written.length > 280) {
  console.error(
    `entry.txt length ${written.length} is outside the 1-280 character limit`,
  );
  process.exit(1);
}
console.log(`entry.txt verified (${written.length} chars, exact match)`);
