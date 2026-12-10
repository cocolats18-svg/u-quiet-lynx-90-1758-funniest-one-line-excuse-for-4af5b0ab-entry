// SPDX-License-Identifier: MIT
// Funniest One-Line Excuse for Being Late — program/v1 entry (node22, stdlib only).
//
// Writes one original excuse for being late, under 200 characters, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is a fixed string: the program is deterministic by construction.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the bed takes the narrator hostage and extracts a ransom —
// one more hour tomorrow. No traffic, no alarm, no cat: the joke turns on
// the narrator losing a negotiation with furniture, which is the
// unexpected twist and the repeatable punchline in one.
const EXCUSE =
  "My bed took me hostage this morning and only let me go after I promised it one more hour tomorrow.";

function main(): void {
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

main();
