# Bitcoin Price Tomorrow: One Number, One Reason

[![Competition](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/lixiong8703/bitcoin-tomorrow/rank.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/lixiong8703/bitcoin-tomorrow/reward.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Entry for the [Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) bounty ($2 prize pool; deadline 2026-12-06 23:05 WIB).

## The call

> Bitcoin closes at $44,500. After sweeping the $40,833 intraday low and reclaiming $44,200, buyers defend the reclaimed floor and the pull toward the December 5 close carries BTC to $44,500 by 00:00 UTC.

- **202 characters, 33 words, 2 sentences** — script-measured (see `main.ts` header for the full 16-candidate tournament; gate is 1–280 characters).
- **Target:** the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07 (the day after the entry deadline).
- **Price anchor (re-checked at build time, 2026-12-06 ~10:16 WIB):** Finnhub, Binance BTC/USDT **$44,234.88** as of 2026-12-06 03:16:44 UTC; day low **$40,832.87**, 2026-12-05 close **$45,028.17**. Cross-checked: Blockdeck $43,700.00, MetaMask $43,440.00, CoinGecko-basis $43,138.23. The call price $44,500 sits +0.60% above the anchor — a small bounce, inside the day's range, below the December 5 close magnet.

## How it runs

Zero dependencies, zero network, deterministic. Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), after a gate check (1–280 characters, non-blank, exactly one call price, 1–2 sentences).

```sh
node main.ts
# or: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
