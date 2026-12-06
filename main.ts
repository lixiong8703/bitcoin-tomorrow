// main.ts — Bitcoin Price Tomorrow: One Number, One Reason
//
// Competition: https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Slug: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Target: ONE exact BTC price in USD for the Binance BTC/USDT daily close at
// 00:00 UTC on 2026-12-07 (the day after the entry deadline), plus ONE sentence
// of reasoning (two at most). Gate: /output/entry.txt must be UTF-8 text of
// 1-280 characters, not only whitespace.
//
// PRICE ANCHOR (re-checked at build time, 2026-12-06 ~10:16-10:19 WIB):
// - Finnhub, Binance BTC/USDT: $44,234.88 as of 2026-12-06 03:16:44 UTC
//   (10:16:44 WIB); day open $43,892.29 / high $45,427.81 / low $40,832.87;
//   2026-12-05 close $45,028.17; 2026-12-04 close $45,500; 5 sessions -24.47%.
// - Cross-checks, same search round: Blockdeck $43,700.00; MetaMask $43,440.00
//   (-2.03%); CoinGecko-basis $43,138.23 (2026-12-06); gold-pricex $43,548.00,
//   24h range $41,034-$45,275. All sources agree inside $43.1k-$44.2k.
// - Finnhub is the primary anchor because its venue (Binance BTC/USDT) is
//   exactly the competition's pricing venue. The coordinator's starting anchor
//   (CoinGecko ~09:50 WIB, $43,813, 24h +0.17%) was a starting point only.
// - Champion price $44,500 is +0.60% above the $44,234.88 anchor: a small
//   bounce, inside the day's $40,833-$45,428 range, below the Dec 5 close
//   magnet ($45,028). Self-consistent with the re-checked price.
//
// CANDIDATE TOURNAMENT (16 candidates, measured with a script — node
// /tmp/candidates.mjs; chars = [...text].length, words = whitespace split;
// ALL 16 were inside the 280-char gate, so the gate eliminated nobody and
// the judge brief's 5 criteria, in order, decided):
//
//   C1  $44,500 sweep-reclaim + Dec 5 magnet      202 chars, 33 words, 2 sent.
//   C2  $45,028 exact Dec 5 close repeat         170 chars, 29 words, 2 sent.
//   C3  $43,800 flat consolidation               180 chars, 28 words, 2 sent.
//   C4  $42,900 retest recent low                 169 chars, 27 words, 2 sent.
//   C5  $44,235 flat at current price            174 chars, 28 words, 2 sent.
//   C6  $46,000 sharp bounce                     171 chars, 29 words, 2 sent.
//   C7  $41,000 breakdown below 24h low          196 chars, 32 words, 2 sent.
//   C8  $43,500 drift lower                      169 chars, 27 words, 2 sent.
//   C9  $44,000 round-number magnet              145 chars, 27 words, 2 sent.
//   C10 $45,500 reclaim Dec 4 close              154 chars, 28 words, 2 sent.
//   C11 $43,138 CoinGecko level                  154 chars, 24 words, 2 sent.
//   C12 $42,500 breakdown to $42k                161 chars, 27 words, 2 sent.
//   C13 $44,800 partial recovery                 166 chars, 26 words, 2 sent.
//   C14 $43,000 round support                    138 chars, 24 words, 2 sent.
//   C15 $45,028 ETF washout                      179 chars, 30 words, 2 sent.
//   C16 $44,500 ETF washout variant              173 chars, 28 words, 2 sent.
//
// ELIMINATION (judge criteria in order; accuracy is NOT scored, only the
// definiteness / concreteness / clarity of the call):
// - Criterion 3 (concrete level/catalyst/flow, no generic claims) kills:
//   C5 ("simply holds... neither side has a catalyst" — no mechanism, reads
//   as hedging); C11 (Binance close does not track a CoinGecko aggregate —
//   wrong venue logic); C3 ("middle of the day's range" is false: the
//   $40,833-$45,428 midpoint is ~$43,130, not $43,800); C8 ("midpoint of
//   $41,034-$45,428" is ~$43,231, not $43,500, plus 6 $-figures — worst
//   clutter); C13 ("halfway back toward $45,028" from $44,235 is ~$44,631,
//   not $44,800 — arithmetic off); C14 ("$43,000 holds as support" — no
//   evidence that level was support); C2/C15 (exact repeat of $45,028 is
//   arbitrary — "balance point" / "already flushed" is asserted, not shown).
// - Criterion 3 + internal consistency kills: C7 ("has not found a bid"
//   contradicts the observed reclaim to $44,235; two different stats in one
//   sentence); C12 ("gives back the $44,200 reclaim" contradicts the reclaim
//   holding); C4 ("leveraged longs keep liquidating" asserted without
//   evidence); C6 ($46,000 overshoots the Dec 5 close magnet with no reason
//   to stop there — weakest plausibility of the bounce family).
// - Criterion 4 (findable in ~5 seconds) ranks the survivors: C9 (round-number
//   magnet only — one thin mechanism) and C10 ("all the way back" to $45,500
//   in ~21h after a -24.47% five-session slide — big move, thin mechanism)
//   lose to C1, whose mechanism is entirely observed price action.
// - FINAL: C1 vs C16 (same $44,500 price). C16 cites the real Thursday ETF
//   outflow ($715.61M) but leans on the asserted "sellers exhausted" and its
//   decimals read as extra sentence breaks; C1 names two observed levels
//   (swept $40,833 low, reclaimed $44,200) + a flow (buyers defend the floor)
//   + a magnet (December 5 close) with no asserted state. C1 wins.
// - RUNNER-UP: C10 ($45,500 reclaim Dec 4 close, 154 chars). THIRD: C9.
//
// CHAMPION (script-measured: 202 characters, 33 words, 2 sentences):
//   "Bitcoin closes at $44,500. After sweeping the $40,833 intraday low and
//   reclaiming $44,200, buyers defend the reclaimed floor and the pull toward
//   the December 5 close carries BTC to $44,500 by 00:00 UTC."
// - Exactly ONE call price ($44,500, stated twice as the same number —
//   repetition, not several prices). Reference levels ($40,833, $44,200) are
//   framed as past price action, not alternative calls, per criterion 3's
//   explicit demand to name a concrete level.
// - No hedging words (no maybe/could/possibly); price first, two sentences,
//   readable in ~5 seconds; no charts, no extra analysis.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The champion entry. One exact price ($44,500) + one sentence of reasoning
// (a second sentence carries the call itself; the brief allows two at most).
// Price anchor: Finnhub Binance BTC/USDT $44,234.88, 2026-12-06 03:16:44 UTC
// (10:16:44 WIB); cross-checked Blockdeck $43,700 / MetaMask $43,440 /
// CoinGecko-basis $43,138.23, same search round. $44,500 = anchor +0.60%.
const ENTRY =
  "Bitcoin closes at $44,500. After sweeping the $40,833 intraday low and " +
  "reclaiming $44,200, buyers defend the reclaimed floor and the pull toward " +
  "the December 5 close carries BTC to $44,500 by 00:00 UTC.";

// Gate, mirrored from the kit (RULES.txt / competition.yaml): UTF-8 text of
// 1 to 280 characters, not only whitespace. A second, independent check:
// exactly one call price and at least one reasoning sentence.
const MAX_CHARS = 280;

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  // Price tokens use strict thousands grouping so a trailing comma after a
  // price (e.g. "$44,200, buyers...") is NOT swallowed into the token.
  const prices = text.match(/\$\d{1,3}(?:,\d{3})*(?:\.\d+)?/g) ?? [];
  const callPrices = prices.filter((p) => p === "$44,500");
  if (callPrices.length < 1 || prices.some((p) => p !== "$44,500" && p !== "$40,833" && p !== "$44,200")) {
    throw new Error("gate: entry must carry exactly one call price ($44,500)");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length < 2 || sentences.length > 2) {
    throw new Error(`gate: entry must be 1-2 sentences, found ${sentences.length}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
gateCheck(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${[...ENTRY].length} chars)`);
