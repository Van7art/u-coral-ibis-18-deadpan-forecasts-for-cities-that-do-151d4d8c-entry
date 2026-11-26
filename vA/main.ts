// u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c — variant vA
// Writes exactly one deadpan weather forecast, 160 characters or fewer, for a
// city that does not exist, to /output/entry.txt. Deterministic, no network,
// no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In Zorbania, expect 14 centimetres of uphill rain falling sideways at 30 kilometres an hour, with umbrellas filing formal complaints by noon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
