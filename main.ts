// main.ts — Bitcoin Price Tomorrow: One Number, One Reason
//
// Competition: https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Slug: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Target: ONE exact BTC price in USD for the Binance BTC/USDT daily close at
// 00:00 UTC on 2026-12-07 (the day after the entry deadline), plus ONE sentence
// of reasoning (two at most). Gate: /output/entry.txt must be UTF-8 text of
// 1-280 characters, not only whitespace.
//
// PRICE ANCHOR (R4 re-check, Finnhub snapshots 2026-12-06 11:28:38 UTC and
// 11:43:45 UTC; R3 independently verified the same figures):
// - Finnhub, Binance BTC/USDT: $45,107.06 as of 2026-12-06 11:43:45 UTC;
//   Dec 6 day open $43,832.33 / high $45,400 / low $40,832.87.
// - Dec 5 daily bar (Finnhub): open $45,500 / high $45,937.50 / low
//   $40,832.87 / CLOSE $43,078.71. Dec 4 close $45,500. 5 sessions -26.45%.
// - Finnhub is the primary anchor because its venue (Binance BTC/USDT) is
//   exactly the competition's pricing venue.
//
// R3 CORRECTIONS (the R2 header above this block in git history was wrong):
// - F1: R2 claimed "2026-12-05 close $45,028.17" and used a "pull toward the
//   December 5 close" as the magnet lifting price UP to $44,500. $45,028.17
//   was CoinGecko's Dec 5 00:00 reading, NOT the close. The real Dec 5 close
//   is $43,078.71 — BELOW spot — so that magnet pulls DOWN and cannot
//   produce an up-call. Every Dec-5-close-magnet candidate (C1/C2/C15) is
//   eliminated on facts, including the original C1 champion.
// - F2: the $40,833 low was printed on Saturday Dec 5 (13:09 UTC, Binance;
//   lowest since January 2024), not on Dec 6. The champion now calls it
//   "the $40,833 December 5 low", not an "intraday low".
// - F3: R2's "$44,200 reclaimed" had no sourced print. Replaced by the
//   round $44,000 (sourced: TokenPost, $44,041 on Binance at 05:26 UTC
//   Dec 6; Pluang, $44,570 at 09:57 UTC) and the $45,400 Dec 6 day high
//   (Finnhub).
// - Champion price $45,200 is +0.21% above the $45,107.06 re-check, just
//   under the $45,400 day high: the smallest move in the bounce family,
//   fully inside observed price action.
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
// - R2 FINAL (superseded by R4, see below): C1 beat C16 (same $44,500
//   price) and was crowned on the Dec-5-close magnet. That magnet rested on
//   the false $45,028.17 "close" (R3 finding F1) and is void.
//
// R4 RE-RUN (2026-12-06, on the corrected anchors in the PRICE ANCHOR block
// above; R3 independently re-derived the same outcome):
// - Killed on facts (F1): C1, C2, C15 — every line whose mechanism is the
//   December 5 close. The real close ($43,078.71) is below spot, so the
//   magnet points the wrong way; C2's "$45,028 exact repeat" premise is
//   simply false.
// - Killed on facts (F2/F3): any wording that calls $40,833 a Dec 6
//   intraday low, or cites $44,200 as a reclaimed level (no sourced print).
// - Survivors: C9 ($44,000 round-number magnet — now backed by sourced
//   prints above $44,000 on Dec 6), C10 ($45,500 = the real Dec 4 close,
//   but the call must first clear the $45,400 day high — a bigger move on a
//   thinner mechanism), and the new R4 line at $45,200.
// - FINAL: the $45,200 line wins. Its call sits between spot ($45,107.06)
//   and the day high ($45,400) — a +0.21% nudge, the smallest move in the
//   bounce family — and its mechanism is entirely observed price action:
//   the Dec 5 capitulation low was swept and left behind, $44,000 was
//   reclaimed on sourced prints, and dip buyers defending $44,000 carry
//   the close the short remaining distance. C9's single round-number
//   magnet is thinner; C10 has to break the day high first.
// - RUNNER-UP: C9. THIRD: C10.
//
// CHAMPION (R4, script-measured: 203 characters, 34 words, 2 sentences):
//   "Bitcoin closes at $45,200. After sweeping the $40,833 December 5 low,
//   BTC reclaimed $44,000 and holds below the $45,400 day high, and dip
//   buyers defending $44,000 carry the close to $45,200 by 00:00 UTC."
// - Exactly ONE call price ($45,200, stated twice as the same number —
//   repetition, not several prices). Reference levels ($40,833 December 5
//   low, $44,000 reclaimed round number, $45,400 day high) are framed as
//   observed price action, not alternative calls, per criterion 3's
//   explicit demand to name concrete levels.
// - No hedging words (no maybe/could/possibly); price first, two sentences,
//   readable in ~5 seconds; no charts, no extra analysis.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The champion entry (R4). One exact price ($45,200) + one sentence of
// reasoning (a second sentence carries the call itself; the brief allows
// two at most). Price anchor: Finnhub Binance BTC/USDT $45,107.06,
// 2026-12-06 11:43:45 UTC; day high $45,400; December 5 low $40,832.87 and
// close $43,078.71 (Finnhub daily bar). $45,200 = anchor +0.21%, just
// under the day high. (R2's $44,500 line was voided by R3 finding F1.)
const ENTRY =
  "Bitcoin closes at $45,200. After sweeping the $40,833 December 5 low, " +
  "BTC reclaimed $44,000 and holds below the $45,400 day high, and dip " +
  "buyers defending $44,000 carry the close to $45,200 by 00:00 UTC.";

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
  // price (e.g. "$44,000, and...") is NOT swallowed into the token.
  const prices = text.match(/\$\d{1,3}(?:,\d{3})*(?:\.\d+)?/g) ?? [];
  const callPrices = prices.filter((p) => p === "$45,200");
  if (callPrices.length < 1 || prices.some((p) => p !== "$45,200" && p !== "$40,833" && p !== "$44,000" && p !== "$45,400")) {
    throw new Error("gate: entry must carry exactly one call price ($45,200)");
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
