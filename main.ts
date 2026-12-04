import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate (RULES.txt): /output/entry.txt is UTF-8 text of 1-140 chars, not only
// whitespace, and the line is at most 20 words. One line: a horoscope
// forecasting the week ahead for a crypto wallet, in the voice of a tired
// degen.
// Winner-study rounds 3-4: premise checked in used-premises.md (seed phrase /
// photographed / screenshotted / emailed-to-yourself all 0 hits; "Fake
// Horoscopes" was a different competition). Board is blind-round, entry text
// not visible. Shells copied: three-beat escalation (Break Production #1
// shape) — photographed, screenshotted, emailed to yourself; horoscope form,
// second person, future tense ("Your seed phrase will be..."); one-word
// kicker "Twice." as the twist. Concrete object: the seed phrase. Countable
// absurdity: three mishandlings, twice. Kicker is 1 word, a reversal, no
// explanation. 12 words = 60% of the 20-word cap, 85 chars, horoscope voice
// throughout. First draft (gas fees beat holdings / Mercury apologizes /
// wallet doesn't forgive) got Gemini REWRITE (wordy, standard crypto
// cliches); second draft (piggy bank kicker) got REWRITE (piggy bank cliche);
// this third draft got Gemini KEEP.
// Revision: the char guard now uses the real 1-140 gate from RULES.txt
// (the prep used a 1-180 proxy), and length is counted in code points.
const ENTRY =
  "Your seed phrase will be photographed, screenshotted, and emailed to yourself. Twice.";

const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).length;
if (chars < 1 || chars > 140) {
  throw new Error(`Entry is ${chars} chars, gate is 1-140`);
}
if (words > 20) {
  throw new Error(`Entry is ${words} words, cap is 20`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
