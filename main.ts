// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// Writes one funny line, <=140 chars, in the voice of a WiFi router
// explaining why it dropped the connection at the worst possible moment.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Sorry I cut out mid-proposal — I panicked. Commitment issues. The microwave just gets me.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
    throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "out");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
