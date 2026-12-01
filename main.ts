// programmer-horoscope-one-line — main.ts
// Writes one horoscope line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line: a Venus forecast about a sprint-planning estimate that blows up.
// Gate: 1-159 UTF-8 characters, one line, no trailing explanation.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Venus enters your sprint planning: the two-day feature you estimated will take ";
const PUNCH = "two sprints and one resignation.";
const MAX_CHARS = 159;

function buildLine(): string {
  return SETUP + PUNCH;
}

// The gate counts characters, so measure in code points, not UTF-16 units.
function charCount(text: string): number {
  return [...text].length;
}

function guardLine(line: string): void {
  const n = charCount(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`horoscope line is ${n} chars, outside the 1-${MAX_CHARS} gate`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("horoscope line must be a single line with no surrounding whitespace");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Read the file back so a silent short write cannot pass unnoticed.
function verifyWritten(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(`entry.txt mismatch: wrote ${expected.length} chars, read back ${actual.length}`);
  }
}

function main(): void {
  const line = buildLine();
  guardLine(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  verifyWritten(target, line);
}

main();
