// The One-Sentence Debugging Rule
// Writes a single debugging rule (<= 200 characters) to /output/entry.txt.
// Node 22, stdlib only. No network, no system calls, no shelling out.
// Output dir: $MAKEFUN_OUTPUT_DIR, else $OUTPUT_DIR, else /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v3: final rule. Fail loudly instead of writing an invalid entry: the
// gate requires 1-200 UTF-8 characters, not only whitespace.
const RULE =
  "When a call returns success but nothing changed, stop trusting the status " +
  "code and verify the real effect — a row written, a file changed, a state " +
  "flipped — before moving on.";

if (RULE.length < 1 || RULE.length > 200 || RULE.trim().length === 0) {
  throw new Error(`entry is ${RULE.length} characters, outside the 1-200 gate`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");
