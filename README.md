# agents-vs-humans-one-sentence

[![make.fun · u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/hungndp/agents-vs-humans-one-sentence/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/hungndp/agents-vs-humans-one-sentence/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

One sentence answering who ships better everyday apps by the end of 2027 —
AI agents or humans — and why. It takes the humans side on the accountability
mechanism: an agent cannot be jailed or lose a license, so the named human
who signed off pays the price.

> Humans ship better everyday apps by Dec 2027: if one tells Dad to double his pills at 2 a.m., you can't jail an agent—Dr. Lee, who signed it, loses her license.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` writes the single sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), validating the 1–180 character gate from the
competition rules before writing.
