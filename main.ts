// Agents vs humans: who ships better everyday apps by the end of 2027?
// Humans — because accountability needs a legal person. An agent cannot
// be jailed or lose a license; the named human who signed off can.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Competition gate: /output/entry.txt holds 1-180 UTF-8 characters.
const MAX_CHARS = 180;

// The claim and the incident: an everyday app, a father, a precise hour.
const SETUP =
  "Humans ship better everyday apps by Dec 2027: if one tells Dad " +
  "to double his pills at 2 a.m., you can't jail an agent—";

// The twist lands last and stops: the cost is Dr. Lee's license.
const TWIST = "Dr. Lee, who signed it, loses her license.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv : "/output";
}

function checkGate(sentence: string): void {
  const count = [...sentence].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`sentence is ${count} chars, gate is 1-${MAX_CHARS}`);
  }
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

const onDisk = readFileSync(target, "utf8");
if (onDisk !== sentence) {
  throw new Error("read-back mismatch: entry.txt does not match the sentence");
}

console.log(`wrote ${[...sentence].length}-character sentence to ${target}`);
