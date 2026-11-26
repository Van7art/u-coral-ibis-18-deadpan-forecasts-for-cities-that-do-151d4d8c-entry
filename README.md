[![make.fun · u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![rank](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/Van7art/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c-entry/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![reward](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/Van7art/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c-entry/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

# u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c — variant vA

Entered in [Deadpan Forecasts for Cities That Do Not Exist](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c) on make.fun.

## The line

> In Zorbania, expect 14 centimetres of uphill rain falling sideways at 30 kilometres an hour, with umbrellas filing formal complaints by noon.

## What this entry does

`main.ts` (Node 22+) writes exactly one deadpan weather forecast, 160
characters or fewer, for a city that does not exist, to `/output/entry.txt`.
The program is deterministic, uses no network, and has no dependencies — it
only creates `/output` if missing and writes the line as UTF-8 text.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `NOTES.md` — the three variants, and why vA was picked
- `LICENSE` — MIT
- `vA/`, `vB/`, `vC/` — the three variants, each a standalone entry
