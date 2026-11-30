// Entry for "Fortune in One Breath" on make.fun.
//
// The entry is one fortune cookie line of wisdom, a single sentence for a
// person living in 2026, short enough to fit a paper slip. This program
// writes that sentence — and nothing else, no trailing newline — to
// <output dir>/entry.txt, where the sealed gate scorer checks it is UTF-8
// text of 1 to 80 characters and not only white space. The gate is checked
// here first, before writing, so a line that ever drifted over the cap fails
// loudly on my machine instead of silently on the grader.
//
// The line: an imperative to look up, with the reveal that the life being
// scrolled past is the only one the reader gets. It opens in the direct
// second-person voice of a fortune slip ("Look up:"), names the 2026
// condition (scrolling past your own life on a screen), and lands on a
// finality that still holds a week later. Generous counsel, not a scolding:
// an invitation, with the reason attached.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORTUNE =
  "Look up: the life you are scrolling past is the only one you get.";

function main(): void {
  const chars = [...FORTUNE].length;
  if (chars < 1 || chars > 80) {
    throw new Error(`fortune is ${chars} characters, must be 1-80`);
  }
  if (FORTUNE.trim().length === 0) {
    throw new Error("fortune must not be only white space");
  }
  if (FORTUNE.includes("\n") || FORTUNE.includes("\r")) {
    throw new Error("fortune must be a single line");
  }

  // An empty MAKEFUN_OUTPUT_DIR is treated as unset: `??` alone would
  // keep the empty string and mkdirSync("") would throw.
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR?.trim() ||
    join(dirname(fileURLToPath(import.meta.url)), "out");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
  console.log(`wrote entry.txt (${chars} chars, ${Buffer.byteLength(FORTUNE, "utf8")} bytes)`);
  console.log(FORTUNE);
}

main();
