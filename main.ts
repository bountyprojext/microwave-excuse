// The Microwave's Best Excuse — make.fun entry
// Bounty: u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// Writes one line (<= 280 chars) to /output/entry.txt.
// Deterministic, no network, no environment secrets.
// The line is the microwave's own deadpan excuse: its heating element
// took the day off, so it just makes the soup dizzy instead.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My heating element took the day off. I'm just here to make the soup dizzy.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
