// The Microwave's Best Excuse — make.fun entry
// The program writes one line to /output/entry.txt: the excuse the
// microwave gives when the food comes out cold but the plate kept
// spinning. No args, no env, no dependencies; honours
// MAKEFUN_OUTPUT_DIR, defaults to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My heating element called in sick, so I gave your soup a three-minute spin instead.";

// Gate self-check: the sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1 to 280 characters, not only white space. The judge
// also weighs single-line economy, so the line must be exactly one
// sentence: no second sentence, hashtag or stage direction.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry line must be one sentence, got ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
