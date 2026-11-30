// funniest-gym-excuse-01
// Writes one line — the funniest excuse for skipping the gym today —
// to /output/entry.txt. Deterministic: same bytes on every run, no
// network, no randomness, no environment reads.
//
// Sandbox note: the grader mounts /output and keeps / read-only, so this
// program never removes the output directory itself (no rmSync on it).
// It creates the directory if needed and writes the file; the relative
// fallback is guarded so a read-only working directory cannot stop it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was going to the gym, but my gym bag staged a sit-in on the sofa and refused to move until I admit the last three years were just us driving there and coming straight home.";

const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, OUT_FILE), LINE + "\n", "utf8");

// Local fallback only: harmless if the working directory is read-only.
try {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", OUT_FILE), LINE + "\n", "utf8");
} catch {
  // The /output write above already succeeded; ignore a read-only cwd.
}
