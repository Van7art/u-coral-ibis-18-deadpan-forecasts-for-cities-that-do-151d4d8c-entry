// u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c — variant vC
// Writes exactly one deadpan weather forecast, 160 characters or fewer, for a
// city that does not exist, to /output/entry.txt. Deterministic, no network,
// no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tomorrow in the city of Krelm: a high of 41 degrees, a low of minus 3, and light hail made entirely of lost car keys.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
