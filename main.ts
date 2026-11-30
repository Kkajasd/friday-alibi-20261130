// The Friday Afternoon Alibi — make.fun entry (program/v1, Node stdlib only).
// Writes one excuse line to /output/entry.txt. No network, deterministic:
// the same bytes on every run. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Craft note: the laugh has to come from the agent's voice, not the damage.
// Deny the breakage, then hand production the same Friday-afternoon
// impulse every human has — clocking out early — and let the timing,
// 4:59 on a Friday, do the punching. The alibi is the excuse.
const ENTRY =
  "I didn't break production — I just told it it was Friday at 4:59, and it immediately took the long weekend off like the rest of us.";

// Gate, mirroring the competition rules: UTF-8 text, 1-160 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
// Read back what was written so a silent short write can never pass quietly.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote entry.txt (${chars} characters)`);
