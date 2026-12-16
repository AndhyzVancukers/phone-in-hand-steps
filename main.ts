// One funny one-liner, written to /output/entry.txt.
//
// The joke is built in three beats so it lands in one breath:
// a small triumph (the tracker congratulates me), a number that
// quietly undercuts it (190 of the 200 steps), and a final reveal
// saved for the last words (the phone was in my hand all along).
// Keeping the punchline at the very end means nothing after it
// can step on the laugh.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "My fitness tracker proudly counted 200 steps today";
const undercut = "190 were me hunting for my phone";
const punchline = "which was in my hand the whole time";

const joke = `${setup}; ${undercut}, ${punchline}.`;

// The gate wants UTF-8 text of 1 to 200 characters, one line,
// and not only white space. Fail loudly here rather than ship
// an entry the scorer would quietly mark invalid.
if (joke.length < 1 || joke.length > 200) {
  throw new Error(`entry is ${joke.length} characters, outside 1..200`);
}
if (joke.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (joke.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke + "\n", "utf8");
console.log(joke);
console.log(`(${joke.length} characters)`);
