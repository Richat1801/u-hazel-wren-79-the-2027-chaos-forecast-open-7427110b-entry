[![make.fun · u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/Richat1801/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b-entry/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/Richat1801/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b-entry/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

# The 2027 Chaos Forecast Open

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b): one line forecasting how chaotic the 2027 economic crisis will be — a concrete scene, a number, a thing a person would say out loud when it happens.

## The line

> In 2027, eggs cost $14 a dozen, the factory gates are chained, and the only line longer than the food bank's is the one at the pawnshop.

136 characters, one line. A price you can check ($14 eggs), a job loss you can photograph (chained factory gates), and a queue you can stand in — then the twist that lands it: the pawnshop line has outgrown the food bank line, so the crisis is measured not in hunger alone but in people selling what they own to eat.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 8 original candidate lines, scores each against the judge's five published criteria in order (on-subject, specific scene, memorability, believable economics, fits one line), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```
