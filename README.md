# Elevator Excuse Line

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/mlakumlakucom-max/elevator-excuse-line/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/mlakumlakucom-max/elevator-excuse-line/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

Entry for "The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors": exactly one English line, at most 160 characters, in the first-person voice of the elevator itself, explaining why it stopped between floors — with a specific passenger, a specific grudge, and the punchline in the back half.

## Run

```sh
node main.ts
```

No dependencies (Node 22+). The program validates the line (1–160 characters, a single line, no leading or trailing whitespace, no links, no wrapping quotes), writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `./out/` when that variable is unset), and prints the line with its character count.
