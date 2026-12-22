import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I jammed on page 2 of final_FINAL_v9 because even I know you will be back in ten minutes with final_FINAL_v10.";
const MAX_CODE_POINTS = 160;

const codePointCount = [...LINE].length;
if (codePointCount < 1 || codePointCount > MAX_CODE_POINTS) {
  throw new Error(`LINE must be 1-${MAX_CODE_POINTS} characters, got ${codePointCount}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line with no newline characters");
}
// Gate: printer's first-person voice, and no quotes wrapping the whole line.
if (!/^I\b/.test(LINE)) {
  throw new Error("LINE must be in the printer's first-person voice");
}
if (/^["'“”‘’].*["'“”‘’]$/.test(LINE)) {
  throw new Error("LINE must not be wrapped in quotes");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
