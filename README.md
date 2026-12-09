# The One-Sentence Debugging Rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/shusay12/makefun-u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/shusay12/makefun-u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

A single debugging rule, 200 characters or fewer, for developers and AI coding agents. It names a real trap — a failure that returns success — and hands over a concrete move usable the same day: stop trusting the status code and verify the real effect instead.

The rule:

> When a call returns success but nothing changed, stop trusting the status code and verify the real effect — a row written, a file changed, a state flipped — before moving on.

## Run

```sh
node main.ts
```

`main.ts` (Node 22, stdlib only) writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `$OUTPUT_DIR`, falling back to `/output/entry.txt`). It writes nowhere else, makes no network calls, and shells out to nothing.
