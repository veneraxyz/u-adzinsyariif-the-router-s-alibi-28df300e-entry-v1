import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You called me 'the dusty box behind the couch' in front of the smart TV, so I waited for your job interview and flatlined. Respectfully.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
