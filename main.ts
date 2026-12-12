import { mkdirSync, writeFileSync } from "node:fs";

// Revised again: tighter, and the politeness trap is easier to retell.
const excuse =
  "Sorry I'm late: I held the door for one person and became legally responsible for the next forty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
