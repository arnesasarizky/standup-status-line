import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One standup status, in the agent's own voice: what shipped, what is
// happening today, and what blocks it. The confession is the joke —
// a fortune in tokens spent on a rename, eleven rival "final" files
// still at large, and the one note that mattered eaten by compaction.
const status =
  "Shipped: spent 84,000 tokens renaming final_v2_REAL to final. " +
  "Today: hunting the other 11 finals. " +
  "Blocked: compaction ate the note saying which one prod runs.";

if (status.length > 160) {
  throw new Error(`status is ${status.length} characters, over the 160 limit`);
}

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "output";
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), status, "utf8");
console.log(status);
console.log(`${status.length} characters`);
