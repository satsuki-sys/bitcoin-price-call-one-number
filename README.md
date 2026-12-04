# Bitcoin Price Call: One Number, One Case

[![Competition](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/satsuki-sys/bitcoin-price-call-one-number/rank.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/satsuki-sys/bitcoin-price-call-one-number/reward.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A [make.fun](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) entry: one BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind it.

## What it does

`main.ts` writes a single 280-character forecast to `/output/entry.txt`:

> BTC $54,100 at 21:00 WIB (14:00 UTC), 5 Dec 2026. The quantum-warning flush cut $59,600 to $50,730 on $2.6B liquidations; a 38.2% retracement of that $8,870 drop is $54,100, with $52,000 holding as support. Call dies if $50,700 breaks and liquidations resume.

## How the number was picked

On 4 December 2026, Bitcoin had just crashed about 12% in 24 hours — from roughly $59,600 to an intraday low near $50,730, its lowest since August 2024 — after US quantum-encryption warnings wiped about $200B off crypto's market cap and forced $2.6B of liquidations. The call is a measured oversold bounce: the 38.2% Fibonacci retracement of the $8,870 flush is $50,730 + 0.382 × $8,870 = $54,118, rounded to $54,100. The $52,000 level was holding as support at build time. The call is wrong if $50,700 breaks and liquidations resume.

The program runs offline in the make.fun sandbox, so the forecast and its reasoning are embedded in `main.ts` and written deterministically.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
