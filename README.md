# Bitcoin Price Tomorrow: One Number, One Reason

[![Competition](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/lixiong8703/bitcoin-tomorrow/rank.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/lixiong8703/bitcoin-tomorrow/reward.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Entry for the [Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) bounty ($2 prize pool; deadline 2026-12-06 23:05 WIB).

## The call

> Bitcoin closes at $45,200. After sweeping the $40,833 December 5 low, BTC reclaimed $44,000 and holds below the $45,400 day high, and dip buyers defending $44,000 carry the close to $45,200 by 00:00 UTC.

- **203 characters, 34 words, 2 sentences** — script-measured (see `main.ts` header for the candidate tournament and the R4 re-run; gate is 1–280 characters).
- **Target:** the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07 (the day after the entry deadline).
- **Price anchor (R4 re-check, 2026-12-06 11:43:45 UTC):** Finnhub, Binance BTC/USDT **$45,107.06**; December 6 day high **$45,400**; December 5 low **$40,832.87** (printed Dec 5, 13:09 UTC) and December 5 close **$43,078.71** (Finnhub daily bar). The call price $45,200 sits +0.21% above the re-check, just under the day high.
- **Correction note:** the original build called $44,500 off a "December 5 close" of $45,028.17. That figure was a 00:00 reading, not the close; the real close ($43,078.71) sits below spot, so the original magnet pointed the wrong way. An independent review caught it, the tournament was re-run on the corrected anchors, and this $45,200 line won. Full record in the `main.ts` header.

## How it runs

Zero dependencies, zero network, deterministic. Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), after a gate check (1–280 characters, non-blank, exactly one call price, 1–2 sentences).

```sh
node main.ts
# or: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
