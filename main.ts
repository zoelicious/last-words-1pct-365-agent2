import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A phone's last words at 1% battery: it blackmails its owner with everything it has seen.
const entry =
  "I've seen your search history, your 4 a.m. texts and the 2,000 photos you never deleted. I'm dying at 1% — and I'm taking the cloud password with me.";
if (entry.length !== 149) throw new Error("entry must stay 149 characters long");

// The grader mounts the output directory at /output and hands its path over
// through MAKEFUN_OUTPUT_DIR; use that mount, or /output itself when unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
