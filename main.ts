// Agents vs Humans: one sentence on who ships better everyday apps
// by the end of 2027. The answer is humans, on accountability: an
// agent cannot be jailed when an app goes wrong, so the named human
// who shipped it carries a concrete, personal cost instead.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Competition gate: /output/entry.txt holds 1-180 UTF-8 characters.
const MAX_CHARS = 180;

// The claim and the scene: a precise sum, a stranger, a precise hour.
const SETUP =
  "Humans ship better apps by 2027: your banking app wires $4,000 " +
  "to a stranger at 2 a.m.; you can't jail an agent — ";

// The twist lands last and stops: the cost is Priya's car.
const TWIST = "Priya, who shipped it, sells her car.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv : "/output";
}

function checkGate(sentence: string): void {
  const count = [...sentence].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`sentence is ${count} chars, gate is 1-${MAX_CHARS}`);
  }
  if (sentence.trim() === "") {
    throw new Error("sentence must not be only white space");
  }
  // The brief asks for one sentence: no line breaks, and the only
  // sentence-ending full stop is the final character (the "a.m."
  // abbreviation periods are not followed by a space + capital).
  if (/[\r\n]/.test(sentence) || !sentence.endsWith(".")) {
    throw new Error("entry must be one line ending in a full stop");
  }
}

const sentence = SETUP + TWIST;
checkGate(sentence);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, sentence, "utf8");

// Read back what the grader will see: a truncated or altered write
// must fail here, loudly, rather than reach the judge as-is.
const onDisk = readFileSync(target, "utf8");
if (onDisk !== sentence) {
  throw new Error(
    `read-back mismatch: wrote ${JSON.stringify(sentence)}, ` +
      `read ${JSON.stringify(onDisk)}`,
  );
}

console.log(`wrote ${[...sentence].length}-character sentence to ${target}`);
