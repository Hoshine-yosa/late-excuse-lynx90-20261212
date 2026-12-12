import { mkdirSync, writeFileSync } from "node:fs";

// Revised: the door now promotes its prisoner before charging for the workout.
const excuse =
  "Sorry I'm late: our revolving door promoted me to unpaid hamster, kept me for three extra laps, then charged me for the cardio.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
