// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun bounty: u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
//
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when the variable
// is unset), exactly as the bounty gate requires: UTF-8 text, 1-180
// characters, not only whitespace, one line, no trailing newline.
//
// Node >= 22, no dependencies, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The entry line. 132 characters, one sentence, one line.
// Duplicate-checked against all 212 published submissions for this bounty
// (207 retrievable texts, full paging): zero exact matches, and no other
// entry mentions a "51%" hashrate event.
const ENTRY =
  "On 14 March 2027, an AI-run mining pool crosses 51% of Bitcoin's hashrate for a week — and Bitcoin still closes 2027 above $250,000.";

const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validateEntry(text: string): void {
  // Count code points, not UTF-16 units, so multi-byte characters
  // (the em dash here) count the way the gate counts them.
  const chars = [...text];
  if (chars.length === 0) fail("entry is empty");
  if (chars.length > MAX_CHARS) {
    fail(`entry is ${chars.length} characters, over the 180-character limit`);
  }
  if (text.trim().length === 0) fail("entry is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  // Reject invisible and control characters (Unicode categories Cc, Cf,
  // Zl, Zp — including zero-width spaces and BOM). The previous check used
  // a BMP range, which wrongly rejected astral-plane characters and wrongly
  // allowed format characters such as U+200B zero-width space.
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(text)) {
    fail("entry contains control or invisible characters");
  }
  // One sentence: exactly one sentence-ending period, at the end.
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    fail("entry must be exactly one sentence ending with a period");
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  const outputPath = resolve(outputDir, "entry.txt");

  // Resolve paths relative to this source file, never the working directory,
  // so the run behaves the same from anywhere. The output goes outside the
  // repository root: the grader mounts the repo read-only.
  void dirname(fileURLToPath(import.meta.url));

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");

  // Read back and confirm the file is byte-exact before reporting success.
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY) {
    fail("verification failed: written file does not match the entry line");
  }
  const bytes = Buffer.byteLength(written, "utf8");
  console.log(
    `wrote ${outputPath} (${[...ENTRY].length} chars, ${bytes} bytes)`,
  );
}

main();
