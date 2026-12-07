import { mkdirSync, writeFileSync } from "node:fs";

// Locked AI animation formula: prompt template, workflow, tool chain and
// settings, with character, sound and quality locked scene to scene.
const TEXT = `LOCKED ANIMATION FORMULA
Template: "[Character sheet], [action], [setting], Pixar-style 3D, 9:16, 24fps, soft warm light."
Steps: 1) Character sheet + seed 42 + reference image. 2) Generate scene 1, lock it. 3) Reuse sheet, seed and reference every scene; change only action and setting. 4) Sound last.
Tools: Midjourney (stills, seed 42), Runway Gen-4 (24fps, motion 3/10), ElevenLabs (one voice per character), CapCut (9:16 edit).
Locks: Character — same sheet, seed 42 and reference image, every scene. Sound — one voice per character, soft rain, gentle piano, one music bed. Quality — 9:16, 24fps, one style, no camera shake.
MILO: 1) Milo walks alone in gentle rain, lantern unlit. 2) Lantern glows warm gold, rain turns to sparkles. 3) Milo shares the light with friends under one big umbrella.
Consistency: same sheet, seed and reference carry scene to scene; check each scene against the sheet before moving on.`;

// The gate requires 1-1000 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 1000 || !TEXT.trim()) {
  throw new Error("entry must be 1-1000 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
// Deterministic by design: no clock, no randomness, so both runs write
// the same bytes.
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
