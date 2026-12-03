import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My GPS sent me past my ex's house on the way home and said, 'Closure is on the way.'";

// Fallbacks (measured, next-best lanes — not submitted; full text in candidates.md):
// A GPS sigh (84 chars, 22/25), B hotel Wi-Fi/Bible (120 chars, 22/25),
// C passport photo/DMV (90 chars, 22/25). Gate: single line, 1–200 chars.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error(`entry line fails the gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
