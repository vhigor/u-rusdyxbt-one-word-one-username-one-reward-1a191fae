import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Word, One Username, One Reward: the entry is our own make.fun
// username, sent as a single word with nothing else around it.
const username = "sunny-fox-22";
const outPath = "/output/entry.txt";

function assertValid(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 30) {
    throw new Error(`entry must be 1 to 30 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

assertValid(username);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, username, "utf8");
