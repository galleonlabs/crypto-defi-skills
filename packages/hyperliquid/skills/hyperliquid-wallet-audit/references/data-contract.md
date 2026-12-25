# Public read contract

Verified against the official Info documentation on 2026-10-09. Mainnet endpoint: `https://api.hyperliquid.xyz/info`. Testnet: `https://api.hyperliquid-testnet.xyz/info`. Every request is POST with `Content-Type: application/json`. No signing or authentication is used. Query the account being examined, not its API-agent address.

The five snapshot request bodies are:

```json
{"type":"userRole","user":"0x1111111111111111111111111111111111111111"}
{"type":"userAbstraction","user":"0x1111111111111111111111111111111111111111"}
{"type":"clearinghouseState","user":"0x1111111111111111111111111111111111111111","dex":""}
{"type":"spotClearinghouseState","user":"0x1111111111111111111111111111111111111111"}
{"type":"frontendOpenOrders","user":"0x1111111111111111111111111111111111111111","dex":""}
```

The history request bodies add epoch-millisecond `startTime` and `endTime`, both inclusive:

```json
{"type":"userFillsByTime","user":"0x1111111111111111111111111111111111111111","startTime":1790812800000,"endTime":1790899199999,"aggregateByTime":false}
{"type":"userTwapSliceFillsByTime","user":"0x1111111111111111111111111111111111111111","startTime":1790812800000,"endTime":1790899199999}
{"type":"userFunding","user":"0x1111111111111111111111111111111111111111","startTime":1790812800000,"endTime":1790899199999}
```

Use the actual input values. The example address and dates are synthetic inputs.

`userFillsByTime` leaves out every trade made by a TWAP order. `userTwapSliceFillsByTime` returns those, each as `{"fill": {...}, "twapId": n}` with the usual fill fields and an all-zero `hash`. On ten mainnet accounts checked on 2026-12-25 no trade appeared in both. The helper adds the two together, so closed PnL, fees, volume and fill counts cover both. Net is unavailable when the first page of either read fails; a later failure gives a partial net. It is also unavailable for an older capture that has no TWAP read, and for a window older than every fill still held. Hyperliquid names this read only on its rate-limit page; the documented `userTwapSliceFills` returns the same rows but only the 2000 most recent.

`userFunding` can return old funding as one row per coin per UTC day instead of one per hour. Such a row has an integer `nSamples` (1 to 24, the number of payments; hourly rows have `null`), `usdc` is their sum, and `time` is 00:00:00.000 UTC at the start of the day it covers. Active accounts were seen to change roughly 7 to 10 days after the day ended; idle accounts keep hourly rows for months, so check `nSamples`, not age. In a daily row `szi` is an average, not a position. The API filters on `time` only: a window that starts after 00:00 UTC omits that whole day, and one that ends part-way through a day still returns that whole day. Use windows from 00:00:00.000 to 23:59:59.999 UTC. The helper leaves out a daily row that includes payments after the window end, states the amount, and marks coverage partial. Hyperliquid does not document this; it was observed on mainnet on 2026-12-25.

## Pagination and completeness

The general time-range documentation limits responses to 500 elements or distinct blocks. Both fill reads have an additional 2000-row response limit. Hyperliquid documents that 10000 ordinary fills are kept. TWAP trades can go much sooner: on 2026-12-25 three busy accounts held only the last 4 to 12 hours. Capture soon after trading. The helper also reads each fill type once from `startTime` 0 with no end. If that returns 2000 rows and the oldest is later than the window start, older fills may have been deleted and coverage is partial. Fewer than 2000 rows is everything still held. Requests after a page use the last returned timestamp as the next inclusive `startTime`. The helper conservatively continues for any page of at least 500 rows, retaining boundary overlap for deduplication. A shorter page ends pagination.

The helper never increments the boundary by one millisecond to escape a saturated timestamp, because that could skip unseen records at that timestamp. A saturated page with no timestamp progress ends as `timestamp-stall`. A finite page budget, read failure or stall keeps coverage partial. Malformed pages are saved in a live capture, then deterministic analysis fails closed.

`api-exhausted` describes the fetched available history only. It does not prove that the requested window predates no retained records or that earlier opening costs are known. `completeWindow` is always false. A gap-free bounded report remains subject to retention and scope limits. Empty data alone does not identify the intended account; the role observation is retained.

## Market and state scope

`dex: ""` selects validator-operated perpetuals. Snapshot positions and outcome accounting cover that DEX only. Fills/funding can include other markets: spot names begin with `@` or contain `/`, outcome coins begin with `#`, and HIP-3 names contain `:`. These are captured and counted as excluded activity, not mixed into default-perp accounting. Other DEX exposure, subaccounts, vaults, staking and lending are not enumerated.

Account abstraction mode is read independently. Under unified/portfolio-margin modes, spot token balances are the authoritative trading-balance endpoint; perpetual margin summary must not be added to them. The helper reports observed balances by token, without a USD conversion or portfolio-equity estimate. Read a borrow from `borrowed`, and confirm it with `borrowLendUserState`. `total` can be negative or positive while a borrow is open, and neither it nor `hold` is the debt. A negative `hold` also appears with no borrow. Outcome-token balances carry no token index, so `token` is `null`.

Position state and open orders are current at their sequential read times. They are not historical state at the window end. Open-order flags describe those records only. They do not prove protection between reads or for a matching position size and trigger price.

## Failure bounds

The defaults are 10 pages per history type and 15 seconds per read. Allowed bounds: 1..50 pages and 1..60000 milliseconds. Each response is limited to 8 MiB, with 64 MiB across all raw responses. Offline capture files are limited to 160 MiB, and replay enforces the same per-response and total byte bounds. Redirects and custom endpoints are rejected. HTTP 429, timeouts and other failures are captured without automatic retries; the user or harness can start a fresh bounded capture later.
