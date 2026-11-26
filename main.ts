// Office Artifacts: The One-Line Placard Contest — entry for make.fun.
// Writes a single-line museum placard to entry.txt inside the output
// directory. The output directory comes from the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output, exactly where the
// grader looks. No path is resolved from the current working directory,
// so the program behaves the same wherever it is launched from.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard: a humble hole punch recast as a sacred jaw from a lost
// civilisation, dated, weighed in iron and spite, and given a donor.
// It bit perfect circles out of tribute scrolls, and the little discs
// it left behind — the confetti — were kept as the tiny souls of the
// documents themselves. The donor line lands the dry joke last of all:
// Accounts, the department that punches holes in paper for a living,
// kept none of them, which is exactly what Accounts would do.
const PLACARD =
  "HOLE PUNCH, c. 1200 BCE. Iron and spite: a sacred jaw that bit perfect circles from tribute scrolls and kept the tiny souls as confetti. Gift of Accounts, who kept none.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
}

main();
