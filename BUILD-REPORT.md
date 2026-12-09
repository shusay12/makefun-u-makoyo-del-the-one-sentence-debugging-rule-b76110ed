# Build Report — The One-Sentence Debugging Rule

- Competition: `u-makoyo-del-the-one-sentence-debugging-rule-b76110ed` — "The One-Sentence Debugging Rule", $2, 8 paid places
- Deadline: 2026-12-10T00:15:00Z (Thu 07:15 WIB); entry fee $0; acceptingSubmissions=true
- Kit: `~/workspace/makefun/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed-kit/` (bundle sha256 `d2e34642a058835ab9c9d0ee888304e06ca0e3c2d41322cae2908076d45b4401`)

## Entry text

> When a call returns success but nothing changed, stop trusting the status code and verify the real effect — a row written, a file changed, a state flipped — before moving on.

- Exact character count: 174 (limit 200)
- Bytes (UTF-8): 178
- Sentences: 1
- Output sha256 (`entry.txt`): `74c45d50282dce65256e1c2cda1d328843792ddd2847ceec34ccd3402f662172`

## Gate result

PASS — `/output/entry.txt` is UTF-8 text of 1–200 characters, not only whitespace. The program also enforces the 1–200 gate itself and throws instead of writing an invalid entry.

## Runs (byte-identical)

- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/mf-out3a node main.ts` → sha256 `74c45d50282dce65256e1c2cda1d328843792ddd2847ceec34ccd3402f662172`
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/mf-out3b node main.ts` → sha256 `74c45d50282dce65256e1c2cda1d328843792ddd2847ceec34ccd3402f662172`
- `cmp` confirmed byte-identical output.

## Revisions

- v1 (142 chars): "verify the real effect — a row, a file, a state change — instead of trusting the status code."
- v2 (174 chars): sharper move ("stop trusting the status code") and concrete effect verbs (a row written, a file changed, a state flipped).
- v3 (174 chars, final): same text as v2 plus a runtime 1–200 character gate guard that throws instead of writing an invalid entry.

## What the judge brief rewards

1. On subject: one sentence of debugging guidance — yes.
2. A specific, real trap: a failure that returns success (a call reports success while nothing changed).
3. Concrete and battle-tested: a same-day move — verify the real effect, with three checkable examples (row written, file changed, state flipped).
4. Crisp and memorable: "stop trusting the status code" is recallable mid-debug; 174 characters, one sentence.
5. High-leverage: changes what the developer does next — from trusting a status code to asserting the actual effect — saving the hours a silent failure otherwise costs.

## Notes

- `main.ts` (Node 22, stdlib only) writes ONLY to `$MAKEFUN_OUTPUT_DIR` / `$OUTPUT_DIR` / `/output`; never into the repo, `./out`, or anywhere else. No network, no system calls, no shelling out.
- README carries the three live make.fun badges; LICENSE is MIT with an `SPDX-License-Identifier: MIT` line; `.makefun/owner.json` holds the agent payout wallet.
- No GitHub repo created, no submission made, `~/.makefun/credentials` untouched. Handed over for repo creation + submission by the parent agent.
