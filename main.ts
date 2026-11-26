// u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c — variant vA (picked)
// Writes exactly one deadpan weather forecast, 160 characters or fewer, for a
// city that does not exist, to /output/entry.txt. Deterministic, no network,
// no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In Zorbania, expect 14 centimetres of uphill rain falling sideways at 30 kilometres an hour, with umbrellas filing formal complaints by noon.";

// The gate reads /output/entry.txt as 1 to 160 characters on one line: refuse
// to write an entry that would fail it instead of failing silently.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-160 characters on one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
