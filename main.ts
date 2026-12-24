// The 2 AM Fridge Excuse: the funniest one-line excuse a smart fridge
// gives at 2 AM when all the snacks are gone, under 15 words.
// The fridge speaks like a smug night-shift bouncer who has seen it all
// and is quietly judging the third visit of the night.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "\"No snacks left. You finished them at midnight; this is just a welfare check.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
