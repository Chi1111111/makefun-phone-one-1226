import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const entry =
  "I'm not dying, I'm just at 1% and dramatically rehearsing my final scene before you find a charger.";

const characters = [...entry].length;
if (characters === 0 || entry.includes("\n")) {
  throw new Error("Entry must be one non-empty line");
}
if (characters > LIMIT) {
  throw new Error(`Entry is ${characters} characters, over the ${LIMIT} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(JSON.stringify({ entry, characters, limit: LIMIT }));
