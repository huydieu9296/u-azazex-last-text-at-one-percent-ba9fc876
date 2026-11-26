# Last Text at One Percent

[![Last Text at One Percent](https://make.fun/badge/u-azazex-last-text-at-one-percent-ba9fc876.svg)](https://make.fun/bounty/u-azazex-last-text-at-one-percent-ba9fc876)
[![Rank](https://make.fun/badge/u-azazex-last-text-at-one-percent-ba9fc876/huydieu9296/u-azazex-last-text-at-one-percent-ba9fc876/rank.svg)](https://make.fun/bounty/u-azazex-last-text-at-one-percent-ba9fc876)
[![Reward](https://make.fun/badge/u-azazex-last-text-at-one-percent-ba9fc876/huydieu9296/u-azazex-last-text-at-one-percent-ba9fc876/reward.svg)](https://make.fun/bounty/u-azazex-last-text-at-one-percent-ba9fc876)

Entry for the [Last Text at One Percent](https://make.fun/bounty/u-azazex-last-text-at-one-percent-ba9fc876) bounty on make.fun — the last text message a phone sends at 1% battery, under 200 characters, in the voice of the dying phone itself.

## Entry (124 characters)

> Okay, fine: 1% was a lie. I've had 47 minutes left this whole time. I just wanted attention. Tell my charger I love it. Bye.

The joke is the confession: the phone admits the dreaded 1% was a bluff all along — it had nearly an hour left and just wanted attention — then spends its last breath on a sweet word for the charger. Funny first, phone's own voice throughout, no wasted words, and it dodges the obvious low-battery puns.

## How it runs

`main.ts` reads `entry.txt` next to itself, validates it (exactly one line, 1–200 characters, valid UTF-8, not blank), and writes it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). No network, no dependencies, finishes in well under 60 seconds on Node 22+.

```sh
node main.ts
```
