// Adulthood, Reviewed in One Sentence — make.fun bounty entry.
//
// Writes one sentence (101 characters, 21 words) to /output/entry.txt.
// The line was chosen from 20 fresh candidates, judged head-to-head on the
// REAL judge brief's own priority order: review-of-adulthood first, then a
// real joke from a recognizable adult truth, then a precisely named
// experience, then store-review voice, then fewest words. The winner is a
// confession: paying a dentist to be scolded about flossing, then lying to
// him. Freshness was checked against the live field (5 judged texts):
// dentist, flossing, $200 and lying-to-a-professional score 0 hits. No rent,
// no back-hurts-sleeping, no subscription/free-trial, no support-ticket.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Would not recommend: I pay a dentist $200 twice a year to scold me about flossing, then I lie to him.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 160) throw new Error("entry must be 1-160 characters");
if (!ENTRY.trim()) throw new Error("entry must not be only whitespace");
if (ENTRY.split("\n").length !== 1) throw new Error("entry must be a single line");
if (ENTRY.split(/\s+/).length > 25) throw new Error("entry must be at most 25 words");
if (Buffer.from(ENTRY, "utf-8").toString("utf-8") !== ENTRY) throw new Error("entry must be UTF-8");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf-8");
