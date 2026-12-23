import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I stopped between 7 and 8 because Mr. Alvarez pressed every button again; I am an elevator, not the piano he failed to learn as a child.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("line must not contain a link");
  }
  const openingQuotes: string[] = ['"', "'", "“", "‘", "«"];
  const closingQuotes: string[] = ['"', "'", "”", "’", "»"];
  if (
    openingQuotes.includes(line.charAt(0)) &&
    closingQuotes.includes(line.charAt(line.length - 1))
  ) {
    throw new Error("line must not be wrapped in quotes");
  }
  if (line.includes("\t")) {
    throw new Error("line must not contain tab characters");
  }
}

validate(LINE);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
