// The 2 AM Fridge Excuse: the funniest one-line excuse a smart fridge
// gives at 2 AM when all the snacks are gone, under 15 words.
// The fridge speaks like a smug night-shift bouncer who has seen it all
// and is quietly judging the third visit of the night.
// Second-author pass: open on "2 AM again?" so the line names the hour
// from the brief and implies this is not the first visit, while staying
// at 14 words (under the 15-word brief) and well inside the 100-char gate.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "\"2 AM again? You finished the snacks at midnight. This is a welfare check.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
