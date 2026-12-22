# Request and record contract

Read these endpoints with whatever HTTPS tool the agent has. Nothing needs installing and no key is used.

## Snapshot

The defaults apply unless the user says otherwise. State any default that affects the answer.

- **IDs:** 1–10 distinct lowercase CoinGecko IDs, `bitcoin` and `ethereum` by default. A ticker alone does not identify an asset.
- **Providers:** CoinGecko and DefiLlama by default, or either alone. A venue check pairs CoinGecko with one Coinbase Exchange USD last trade, for `bitcoin`, `ethereum` or `solana` only.
- **Maximum age:** 300 seconds by default, 86,400 at most. An observation more than 60 seconds in the future fails.
- **Maximum skew:** 120 seconds between the two providers by default, 3,600 at most. Only fresh, aligned rows get a numerical price spread.

| Provider | Request | Price and time |
| --- | --- | --- |
| CoinGecko | `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_last_updated_at=true` | `usd` and `last_updated_at`, in seconds |
| DefiLlama | `https://coins.llama.fi/prices/current/coingecko:bitcoin,coingecko:ethereum` | `price` and `timestamp`, in seconds, under `coins` |
| Coinbase Exchange | `https://api.exchange.coinbase.com/products/BTC-USD/ticker`, or `ETH-USD` or `SOL-USD` | `price`, `time` in UTC and `trade_id` |

Send at most one GET per provider, with no credentials, no redirects and a 10-second deadline.

For each read, record the provider, the endpoint, the retrieval time, and the SHA-256 of the raw response when the tools can compute one. For each row, record the CoinGecko ID, USD price, provider observation time and age. A valid price is a finite number from `1e-12` to `1e12`. Keep missing, stale and malformed rows in the record as failures, with the reason.

For a Coinbase row, also record the exact product and trade ID, and label it a last trade. A last trade can differ from the current bid or ask.

For paired providers, spread = absolute mark difference / arithmetic mean × 100. Work it out only when both rows are fresh and their timestamps are within the maximum skew. Otherwise call the comparison incomplete or unaligned and leave the spread unknown. It is a discrepancy measure, not a consensus price or oracle test.

## History

Send one GET to `https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=180`.

Use 91–365 days so that CoinGecko returns daily points automatically. The defaults are `bitcoin` and 180. Do not add an interval override, a Pro host or a paid fallback. CoinGecko documents a Demo key for this endpoint, so a keyless success proves only that one read.

Check `prices` before using it:

- Timestamps are ascending, unique and no later than retrieval.
- Every point is at 00:00 UTC, apart from at most one trailing point from the current UTC day. Exclude that point and say so. Any other intraday point means the granularity is wrong.
- There are no daily gaps, and there are at least one fewer points than the days requested.
- The latest daily point is today or yesterday.

A young or partially covered asset has insufficient history. Say so rather than shortening the period silently.

Record the ID, USD, the daily interval, the endpoint, the retrieval time, the raw response's SHA-256 when available, and the dated prices. These are aggregate samples at midnight UTC, not venue candle closes.

## Failures

Report each failure plainly: HTTP 401 or 403 (authentication required), 402 (payment required), 429 (rate limited, with a numeric `Retry-After` of up to an hour), any other HTTP error, a timeout, a network error, a response that is not JSON, or a failed check above. Do not retry automatically. One provider's failure does not cancel the other's usable rows.

Preserve useful partial evidence and original timestamps. Use the existing authorized provider path to resolve access or coverage; do not silently widen a query, enroll in a plan, lower the freshness rule or turn errors into zeros.
