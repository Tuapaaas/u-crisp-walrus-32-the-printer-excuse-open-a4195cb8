// The Printer Excuse Open — one excuse line for a printer that quits
// at the worst possible moment. The program writes exactly one line to
// /output/entry.txt and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "The printer saw the deadline, did the maths, and quietly unionised.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EXCUSE + "\n", "utf8");
console.log(`Wrote one line (${EXCUSE.length} chars) to ${outFile}: ${EXCUSE}`);
