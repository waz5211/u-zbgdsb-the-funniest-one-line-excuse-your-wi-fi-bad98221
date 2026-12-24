import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I currently have 47 devices connected, and emotionally, you rank 48th.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
