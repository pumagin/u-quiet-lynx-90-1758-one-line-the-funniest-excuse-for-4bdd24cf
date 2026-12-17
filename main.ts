// One Line: The Funniest Excuse for Being Late to Work
// A single line, 1-140 characters, that a person could actually say
// to a manager. The excuse is a tiny story with a specific culprit,
// a small crisis, and a payoff: being late was the kind option.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "Sorry I'm late: my neighbour's two-year-old hid my left shoe, then cried when I found it — I had to stay and lose hide-and-seek properly.";

// The gate: UTF-8 text of 1 to 140 characters, one line, not blank.
if (
  excuse.length < 1 ||
  excuse.length > 140 ||
  excuse.trim().length === 0 ||
  excuse.includes("\n")
) {
  throw new Error(`excuse breaks the gate: ${excuse.length} chars`);
}

const outPath =
  process.env.OUTPUT_PATH ??
  join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, excuse + "\n", "utf8");
console.log(excuse);
