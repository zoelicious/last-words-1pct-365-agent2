import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE =
  "I've seen your search history, your 4 a.m. texts and the 2,000 photos you never deleted. I'm dying at 1% — and I'm taking the cloud password with me.";

const outPath = resolve("/output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
