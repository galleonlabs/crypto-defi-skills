# Official public research routes

Reviewed 2026-10-08 and rechecked 2026-12-20 against [Polymarket documentation](https://docs.polymarket.com/llms.txt) and [official CLI source](https://github.com/Polymarket/polymarket-cli).

[Market discovery](https://docs.polymarket.com/market-data/discover-markets) and [prices/order books](https://docs.polymarket.com/market-data/prices-order-books) define Gamma discovery and the official public client/API route. Current Gamma `version` determines whether `positionIds` or JSON-encoded `clobTokenIds` identify the outcomes. Parse arrays, confirm lengths/order and keep identifiers as strings. The maintained public clients are the unified SDKs, TypeScript `@polymarket/client` and Python `polymarket-client`; the legacy CLOB clients are deprecated in their favor ([migration guide](https://docs.polymarket.com/migrate/clob-sdk-to-unified-sdk)). The TypeScript SDK returns `assetId` with an epoch-millisecond `timestamp`; the raw public `GET https://clob.polymarket.com/book?token_id=<id>` response returns `asset_id` with a string epoch-millisecond `timestamp`; the Python SDK returns `asset_id` with a datetime `timestamp`. Normalize explicitly before comparing.

On the market-channel WebSocket, `hash` has been an empty string since the 2026-12-18 maintenance window. Use `epoch` and `seq` to detect missed updates ([keep a local order book in sync](https://docs.polymarket.com/market-data/realtime-data#keep-a-local-order-book-in-sync)). The REST book response still returns `hash`; do not treat an empty streamed hash as a changed or missing book.

The Rust CLI is experimental. Its latest tagged release, v0.1.5 (2026-03-10), predates the CLOB V2/pUSD changes later merged to its main branch, so check the installed build rather than the README alone. Its README documents public `markets`, `events`, `clob book`, `clob price`, `clob midpoint`, `clob tick-size`, `clob fee-rate`, `clob neg-risk` and `clob geoblock` reads. Its CTF examples alone are insufficient evidence of Protocol V2 ledger support. Prefer the maintained public client for a ledger the installed CLI cannot resolve. Do not run `setup`, `wallet create/import/show`, `approve set`, authenticated trading commands or lifecycle writes for a research task. Never put a private key in command arguments.

Do not read `clob fee-rate` or `GET /fee-rate` as the fee. It returns a legacy flag: `1000` when the market charges fees, and `0` or a 404 when it does not. Read `feesEnabled` and `feeSchedule` from Gamma, or `fd` from `GET https://clob.polymarket.com/clob-markets/{condition_id}`. `feeSchedule.rate` is not a flat percentage: the taker fee is shares × rate × price × (1 − price), so 100 shares at $0.50 with a rate of 0.05 cost $1.25 in fees ([fees](https://docs.polymarket.com/trading/fees)).

From the 2026-12-29 maintenance window, Polymarket accepts only the maximum pUSD allowance and rejects orders from a wallet with a partial one ([changelog](https://docs.polymarket.com/changelog/predictions)). When a plan depends on trading there, say that this means an unlimited approval and leave the choice to the user.

## Saved books

Check a saved public JSON book before calculating from it:

- **Identity:** its raw `asset_id` or normalized `assetId` equals the selected outcome, compared as strings.
- **Age:** its epoch-millisecond `timestamp`, set against an explicit comparison time, is within the age the user accepts. Convert a datetime timestamp first. Missing time remains unknown, and the retrieval time does not replace it.
- **Levels:** each price is above 0 and below 1, each size is above 0, and no price appears twice on one side.
- **Order:** the best bid is below the best ask. A crossed book is unusable for a current quote.

For a hypothetical buy, take asks from the lowest price upward until the share count is met. Gross cost is the sum of price × shares taken, and the average price is that cost divided by the shares filled. If the asks run out first, report the filled and unfilled shares. This is approximate research arithmetic: it excludes fees and later book changes and gives no signable amount. Label a book cut down to a sample as partial coverage.

No paid route, authentication or provider adapter is installed by this skill. Public read access does not establish account eligibility, resolution truth or execution.
