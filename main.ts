// What Your Rice Cooker Has Been Waiting to Say
// A single line, in the rice cooker's own voice, after years on the counter.
// Deterministic: no network, no randomness, no file reads.
// Writes one line to $OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Seven years, 2,140 pots, and you still lift my lid at minute nine, like the rice is plotting something. It isn't. It's rice.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
