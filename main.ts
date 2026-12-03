// The Microwave's Best Excuse — make.fun entry
// Bounty: u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// Writes one line (<= 280 chars) to /output/entry.txt.
// Deterministic, no network, no environment secrets.
// The line is the microwave's own deadpan excuse: it kept spinning
// for three minutes and gained zero degrees — and calls that consistency.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Three minutes, eighteen rotations, zero degrees gained \u2014 I've decided heating is more of a vibe than a job.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
