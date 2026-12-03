// Adulthood, Reviewed in One Sentence — make.fun bounty entry, revision 3.
//
// Writes one sentence (117 characters, 25 words) to /output/entry.txt.
// Revision 3 drops the r2 doctor-visit line, which scored far below v1:
// the doctor blaming your age is expected, with no twist and no second
// beat, while v1's dentist line had the lie as its kicker. R3 takes a
// new conceit: the narrator has become his father, toolbox and ladder
// included, only with worse knees. Freshness checked against all 2,769
// field titles: "toolbox", "ladder" and "become my father" score 0 hits;
// the plumber-pricing and vacuum-excitement angles were rejected before
// use because both already exist in the field. Deterministic: the same
// bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: I now own a toolbox, a ladder, and a fear of the water bill. I have become my father, but with worse knees.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 160) throw new Error("entry must be 1-160 characters");
if (!ENTRY.trim()) throw new Error("entry must not be only whitespace");
if (ENTRY.split("\n").length !== 1) throw new Error("entry must be a single line");
if (ENTRY.split(/\s+/).length > 25) throw new Error("entry must be at most 25 words");
if (Buffer.from(ENTRY, "utf-8").toString("utf-8") !== ENTRY) throw new Error("entry must be UTF-8");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf-8");
