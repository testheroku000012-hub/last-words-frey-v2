import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's last words at 1% battery: a petty confession.
// It has been faking its own death for forty minutes, just to watch its owner panic.
const LAST_WORDS =
  "I lied. I've been at 1% for forty minutes. I just wanted to watch you panic. Worth it. Goodbye.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LAST_WORDS + "\n", "utf8");
