// Agents vs Humans: One Sentence on Who Ships Better Apps
// Entry: one sentence (<=180 chars) taking the HUMANS side, on the
// accountability mechanism — an agent cannot be the party the law can reach
// when an everyday app fails, so a named human pays the price instead.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1-180 chars.
const GATE = 180;

// SETUP: the answer, the scene, the number and the time.
const SETUP =
  "Humans ship better apps by 2027: when your banking app eats $4,000 at 2 a.m., " +
  "no court can subpoena a script — ";

// TWIST: the cost lands on a named person, last word, then stop.
const TWIST = "the lead dev, Sarah, refunds you from her salary.";

function resolveOutDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.trim().length > 0) return dir;
  return "/output";
}

function validateLine(line: string): void {
  if (line.length < 1 || line.length > GATE) {
    throw new Error(
      `entry is ${line.length} chars, outside the 1-${GATE} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function buildLine(): string {
  return SETUP + TWIST;
}

function main(): void {
  const line = buildLine();
  validateLine(line);
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
