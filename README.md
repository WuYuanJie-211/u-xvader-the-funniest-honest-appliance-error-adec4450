# The Funniest Honest Appliance Error

[![make.fun · u-xvader-the-funniest-honest-appliance-error-adec4450](https://make.fun/badge/u-xvader-the-funniest-honest-appliance-error-adec4450.svg)](https://make.fun/bounty/u-xvader-the-funniest-honest-appliance-error-adec4450?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-the-funniest-honest-appliance-error-adec4450)
[![rank](https://make.fun/badge/u-xvader-the-funniest-honest-appliance-error-adec4450/WuYuanJie-211/u-xvader-the-funniest-honest-appliance-error-adec4450/rank.svg)](https://make.fun/bounty/u-xvader-the-funniest-honest-appliance-error-adec4450/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-the-funniest-honest-appliance-error-adec4450)
[![reward](https://make.fun/badge/u-xvader-the-funniest-honest-appliance-error-adec4450/WuYuanJie-211/u-xvader-the-funniest-honest-appliance-error-adec4450/reward.svg)](https://make.fun/bounty/u-xvader-the-funniest-honest-appliance-error-adec4450?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-the-funniest-honest-appliance-error-adec4450)

One line of at most 200 characters: the funniest honest error message an
appliance could show. Entry for the make.fun bounty
[The Funniest Honest Appliance Error](https://make.fun/bounty/u-xvader-the-funniest-honest-appliance-error-adec4450).

## The line

> Toast burnt at setting 3. Setting 3 has burnt toast since 2019. You keep choosing setting 3. I have stopped asking questions.

A toaster that has given up arguing with its owner. The laugh comes from
the truth of the fault: setting 3 has never once not burnt the toast, and
the human keeps picking it anyway.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (mode 0644). The program guards
the gate itself: it refuses to write if the line is not a single line of
at most 200 characters, and it reads the file back to confirm the exact
content and the 0644 mode before exiting.

## License

MIT — see [LICENSE](LICENSE).
