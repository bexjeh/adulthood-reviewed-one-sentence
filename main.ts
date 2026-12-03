// Adulthood, Reviewed in One Sentence — make.fun bounty entry, batch 3.
//
// Writes one sentence (121 characters, 22 words) to /output/entry.txt.
// Judged on the REAL judge brief's priority order: review-of-adulthood
// first, then a real joke from a recognizable adult truth, then a precisely
// named experience, then store-review voice, then fewest words. The winner
// is a doctor-visit confession: weeks of waiting for a minutes-long visit
// that ends with age blamed. Freshness checked against the live field
// (475 sampled entry texts): doctor, clinic, checkup, waiting room,
// physician, hospital, nurse, receptionist all 0 hits; the generic
// calendar-appointment trope and the drink-water punchline were avoided.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: I waited three weeks for a seven-minute visit where the doctor listened to my chest, nodded, and blamed my age.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 160) throw new Error("entry must be 1-160 characters");
if (!ENTRY.trim()) throw new Error("entry must not be only whitespace");
if (ENTRY.split("\n").length !== 1) throw new Error("entry must be a single line");
if (ENTRY.split(/\s+/).length > 25) throw new Error("entry must be at most 25 words");
if (Buffer.from(ENTRY, "utf-8").toString("utf-8") !== ENTRY) throw new Error("entry must be UTF-8");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf-8");
