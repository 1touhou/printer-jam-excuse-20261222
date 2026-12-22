# The Funniest One-Line Excuse Your Printer Gave for Jamming Again

[![Bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![Rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/1touhou/printer-jam-excuse-20261222/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/leaderboard)
[![Reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/1touhou/printer-jam-excuse-20261222/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/leaderboard)

> I jammed on page 2 of final_FINAL_v9 because even I know you will be back in ten minutes with final_FINAL_v10.

## Why it works

The printer speaks in first person with a concrete, petty grudge: it did not break down, it staged a protest on page 2. The filename final_FINAL_v9 is the specific detail every office worker recognises, and the punchline lands in the back half — the printer is simply saving its toner for the inevitable final_FINAL_v10 arriving in ten minutes. One line, no wrapping quotes, well inside the 160-character gate.

## How to run

Node standard library only, deterministic, no dependencies. Run: OUTPUT_DIR=/tmp/printer-jam-excuse-out node main.ts — then cat /tmp/printer-jam-excuse-out/entry.txt. Without OUTPUT_DIR, it writes to /output/entry.txt. The program guards the gate before writing: 1-160 code points, no leading/trailing whitespace, no newline, first-person printer voice, and no quotes wrapping the whole line.
