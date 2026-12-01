// Pitch a Game in One Line — the entry is a single line that names
// the game, shows its hook, and makes a publisher want to play it.
//
// MOTHLIGHT wins over the other candidates considered because it is
// the most original premise with the most concrete moment of play:
// you are not a hero with a sword, you are a moth, and the lighthouse
// you chase moves every night. Dodging the flame, stealing its glow
// and never landing is a picture of play you can see in one read —
// no jargon, no hype, every word earning its place. The other
// candidates (a lighthouse keeper bottling storms, farming memories,
// a detective whose evidence is rewritten nightly, books that rewrite
// themselves, rent collected from ceiling tenants) were strong, but
// MOTHLIGHT is the one whose hook you have never played before.
//
// The program writes exactly that one line, and nothing else, to
// /output/entry.txt, where the gate and the judge read it. The guard
// below enforces the competition's gate: 1 to 140 characters, no
// newline, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch. One line, 126 characters, no newline.
const PITCH =
  "MOTHLIGHT: you are a moth chasing a lighthouse that moves every night — dodge its flame, steal its glow, and never, ever land.";

// The gate: the entry must be 1 to 140 characters of UTF-8 text,
// not only white space, and a single line.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(
    `Pitch must be 1-140 characters, got ${PITCH.length}.`
  );
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("Pitch must be a single line with no newline.");
}
if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only white space.");
}

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

// Make sure the output directory exists, then write the pitch alone:
// no trailing newline, no extra text, so the file is exactly the entry.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, PITCH, "utf8");

console.log(`Wrote ${PITCH.length} characters to ${outputPath}`);
