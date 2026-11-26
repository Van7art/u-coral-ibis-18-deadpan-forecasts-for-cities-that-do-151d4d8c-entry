// u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c — variant vB
// Writes exactly one deadpan weather forecast, 160 characters or fewer, for a
// city that does not exist, to /output/entry.txt. Deterministic, no network,
// no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Good evening from Plurville, where tonight's fog arrives at 7 p.m. sharp, stays for exactly eleven minutes, and leaves without saying goodbye.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
