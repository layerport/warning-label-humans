# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/layerport/warning-label-humans/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/layerport/warning-label-humans/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the [The Most Honest Warning Label for Humans](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes one warning label — the
label that should come printed on the box of a human being — to
`/output/entry.txt`.

The label: everyone has insisted "I'm fine" while visibly falling apart,
and everyone knows the only honest fix is food, sleep, and being left
alone for a bit. One sentence, one line, no trailing newline.

The entry line is 109 characters and 16 words long:

> WARNING: Will insist "I'm fine" while visibly malfunctioning; restart with food, sleep, and being left alone.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.
`main.ts` also self-checks the gate before writing — one line, 1–180
characters, at most 25 words, plain text, no trailing newline.
