# bug-report-search-bar

[![make.fun - u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/rikkycontentquest/bug-report-search-bar/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/rikkycontentquest/bug-report-search-bar/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

> Bug: my six-hour report is gone, because I typed all of it into the search bar and then hit Enter.

Character count: 98 (limit: 200).

Bounty slug: `u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b`

`main.ts` runs directly under Node as TypeScript-flavoured ESM, uses only `node:` builtins (no dependencies, no network), writes the line plus a newline to `entry.txt` in `process.env.MAKEFUN_OUTPUT_DIR` (default `/output`) with mode 0644, verifies the written bytes match, and prints the line to stdout.

Run:

```
node main.ts
```
