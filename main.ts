// Defend Your Weirdest Food Combo in One Line — make.fun entry.
//
// The entry is a single line defending hot sauce on vanilla ice cream:
// the cold cream lets the burn bloom for exactly one second, then
// soothes it away — a dare you can win. It is written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), where the
// sealed gate scorer checks it is UTF-8 text of 1 to 199 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Hot sauce on vanilla ice cream is a dare you can win: the cold cream lets the burn bloom for exactly one second, then soothes it away before you flinch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(entry);
process.exit(0);
