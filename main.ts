// Two drops left: a dated alibi (Dana quit in June), a named culprit,
// and a courtroom punchline. The machine writes the note to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;
const note =
  "Since March you've left two drops for Dana, who quit in June; I brewed eight cups at 6:40, Mark. Two drops isn't sharing. It's evidence.";

function outputDirectory(): string {
  const chosen = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR;
  return chosen && chosen.length > 0 ? chosen : "/output";
}

function guard(text: string): void {
  if (text.trim().length === 0) throw new Error("note is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`note is ${text.length} characters, limit is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("note must be a single line");
}

guard(note);
const directory = outputDirectory();
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), note + "\n", "utf8");
console.log(`[${note.length}/${MAX_CHARS}] ${note}`);
