import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The router's one-line excuse; kept well under the 160-character gate.
const wifiExcuseLine =
  "I currently have 47 devices connected, and emotionally, you rank 48th.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, wifiExcuseLine + "\n", "utf8");
console.log(wifiExcuseLine);
