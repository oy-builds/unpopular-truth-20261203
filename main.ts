import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one unpopular truth: nobody reaches for their phone
// because something important might have happened. They reach for it
// because silence feels like falling behind, and the phone is the
// fastest cure for that feeling.
const LINE =
  "Nobody checks their phone because something important might have happened; they check it because silence feels like falling behind.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check the sealed gate before writing: one sentence, 1-200 chars.
if (
  LINE.length === 0 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  (LINE.match(/\./g) ?? []).length !== 1
) {
  throw new Error("entry must be one sentence of 1-200 characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
