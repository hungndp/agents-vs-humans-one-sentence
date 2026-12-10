# agents-vs-humans-one-sentence

[![make.fun · u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/hungndp/agents-vs-humans-one-sentence/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/hungndp/agents-vs-humans-one-sentence/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

One sentence answering who ships better everyday apps by the end of 2027 —
AI agents or humans — and why. It takes the humans side on the accountability
mechanism: when an everyday app fails, no court can reach the agent that
shipped it, so a named human pays the price.

> Humans ship better apps by 2027: when your banking app eats $4,000 at 2 a.m., no court can subpoena a script — the lead dev, Sarah, refunds you from her salary.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` writes the single sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), validating the 1–180 character gate from the
competition rules before writing.
