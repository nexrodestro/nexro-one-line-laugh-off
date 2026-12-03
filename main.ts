import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My GPS sent me past my ex's house on the way home and said, 'Closure is on the way.'";

// Fallbacks (measured, next-best lanes — not submitted; full text in candidates.md):
// A GPS sigh (84 chars, 22/25), B hotel Wi-Fi/Bible (120 chars, 22/25),
// C passport photo/DMV (90 chars, 22/25). Gate: single line, 1–200 chars.
function validateLine(line: string): void {
  // Gate: single line, 1–200 chars, no trailing newline, trimmed.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line fails the length gate (${line.length} chars)`);
  }
  if (Buffer.byteLength(line, "utf8") < 1 || Buffer.byteLength(line, "utf8") > 200) {
    throw new Error(`entry line fails the byte-length gate (${Buffer.byteLength(line, "utf8")} bytes)`);
  }
  if (line.includes("\n") || line !== line.trim()) {
    throw new Error("entry line fails the single-line gate");
  }
  if (line.endsWith("\n")) {
    throw new Error("entry line must not end with a newline");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
