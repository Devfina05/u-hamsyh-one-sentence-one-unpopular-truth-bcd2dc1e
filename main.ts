// One Sentence, One Unpopular Truth — make.fun entry.
// A brutally honest, slightly unpopular truth about everyday life,
// in exactly one sentence: 68 characters, 15 words.
// Node stdlib only. Writes the sentence to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set, for checking outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody is too busy; you are just not a priority, and we all know it.";

// The bounty gate: one sentence, 1-200 characters.
const MAX_CHARS = 200;

function validateLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > MAX_CHARS) {
    problems.push(`length ${line.length} outside the 1-${MAX_CHARS} gate`);
  }
  if (/[\r\n]/.test(line)) problems.push("must be exactly one line");
  if (line.trim() !== line) problems.push("must not start or end with whitespace");
  // Exactly one sentence: a single sentence-ending mark, at the end.
  const enders = line.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !line.endsWith(".")) {
    problems.push("must be exactly one sentence");
  }
  return problems;
}

const problems = validateLine(LINE);
if (problems.length > 0) {
  throw new Error(`invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const wordCount = LINE.split(/\s+/).filter(Boolean).length;
console.error(
  `wrote ${LINE.length}-character, ${wordCount}-word sentence to ${outPath}`,
);
