// Office Artifacts: The One-Line Placard Contest — make.fun entry
// Writes one museum placard line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. No network, no randomness, no secrets.
//
// The placard treats the office printer as an ancient oracle: a beige
// plastic god of the third floor that answers every prayer with a paper
// jam and one blinking red eye, still receiving its daily offerings of
// toner. Catalogue details (material, date, provenance) sell the joke
// in a deadpan curator's voice; every word earns its place.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Office printer, beige plastic, c. 2009. Oracle of the third floor; it answered every prayer with a paper jam and one blinking red eye. Offerings of toner accepted daily.";

// The placard, line by line of its conceit:
//   - "beige plastic, c. 2009" — catalogue material and date, the
//     label-craft that makes the museum voice land.
//   - "Oracle of the third floor" — the specific, surprising history:
//     not a broken machine, a god that answers prayers badly.
//   - "one blinking red eye" — the one vivid detail a visitor
//     recognises from their own desk, so the joke follows them home.
//   - "Offerings of toner accepted daily" — the ritual continues;
//     the cult never disbanded, it just ran out of paper.
function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
  // not only white space. Count code points, not UTF-16 units.
  const chars = [...text];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (charCount(text) !== chars.length) {
    throw new Error("character count mismatch");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read the file back and re-check it: the program only exits cleanly
// when what is on disk is exactly the validated entry, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the validated entry");
}
validate(written);
