// The Pillow's Alibi: One Funny Line (make.fun)
// Why this line works: the pillow pleads its case like a defendant — eight
// hours of honest head-holding, the alarm clock did the actual talking —
// then lands the grievance only a pillow can make: it is literally the one
// with no spine, yet it takes the blame for a spineless morning.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;
const line =
  "Your honour, I held his head for eight hours; the alarm clock did the talking, and somehow I'm the one with no spine.";

const count = [...line].length; // code points, as the gate counts characters
if (count < 1 || count > LIMIT) {
  throw new Error(`line is ${count} characters, limit is ${LIMIT}`);
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  throw new Error("line must be a single line with no surrounding space");
}
// shape guard: the pillow must be pleading in first person, not narrated
// about — a voice check so a rewrite cannot lose the defendant
if (!/\bI\b/.test(line) || !/[.!?]$/.test(line)) {
  throw new Error("line must be the pillow speaking for itself, ending as a sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
console.log(`${line} (${count}/${LIMIT} characters)`);
