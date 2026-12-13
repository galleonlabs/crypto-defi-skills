# Official public research routes

Reviewed 2026-10-08 and rechecked 2026-12-13 against [Polymarket documentation](https://docs.polymarket.com/llms.txt) and [official CLI source](https://github.com/Polymarket/polymarket-cli).

[Market discovery](https://docs.polymarket.com/market-data/discover-markets) and [prices/order books](https://docs.polymarket.com/market-data/prices-order-books) define Gamma discovery and the official public client/API route. Current Gamma `version` determines whether `positionIds` or JSON-encoded `clobTokenIds` identify the outcomes. Parse arrays, confirm lengths/order and keep identifiers as strings. The maintained public clients are the unified SDKs, TypeScript `@polymarket/client` and Python `polymarket-client`; the legacy CLOB clients are deprecated in their favor ([migration guide](https://docs.polymarket.com/migrate/clob-sdk-to-unified-sdk)). The TypeScript SDK returns `assetId` with an epoch-millisecond `timestamp`; the raw public `GET https://clob.polymarket.com/book?token_id=<id>` response returns `asset_id` with a string epoch-millisecond `timestamp`; the Python SDK returns `asset_id` with a datetime `timestamp`. Normalize explicitly before comparing.

On the market-channel WebSocket, the book `hash` is deprecated in favor of `epoch` and `seq` and becomes an empty string from the 2026-12-29 maintenance window ([market feed sequencing](https://docs.polymarket.com/nex/market-feed-sequencing)). The REST book response still documents `hash`; do not treat an empty streamed hash as a changed or missing book.

The Rust CLI is experimental. Its latest tagged release, v0.1.5 (2026-03-10), predates the CLOB V2/pUSD changes later merged to its main branch, so check the installed build rather than the README alone. Its README documents public `markets`, `events`, `clob book`, `clob price`, `clob midpoint`, `clob tick-size`, `clob fee-rate`, `clob neg-risk` and `clob geoblock` reads. Its CTF examples alone are insufficient evidence of Protocol V2 ledger support. Prefer the maintained public client for a ledger the installed CLI cannot resolve. Do not run `setup`, `wallet create/import/show`, `approve set`, authenticated trading commands or lifecycle writes for a research task. Never put a private key in command arguments.

## Saved-book helper

Save a public JSON book, then run:

```bash
node scripts/book-summary.mjs --file book.json --asset 123456789012345678901 --shares 5 --now-ms 1791446400000 --max-age-ms 60000
```

`--now-ms` is your explicit observation comparison time, not a replacement for the provider timestamp. The helper accepts raw `asset_id` or normalized `assetId`, decimal price/size levels, and an epoch-millisecond `timestamp`; convert a datetime timestamp first. Missing time remains unknown. It uses approximate JavaScript arithmetic for research, excludes fees, and never reports signable amounts or execution. It rejects malformed or duplicate aggregated levels, mismatched identities and invalid inputs, finds best prices independently of ordering, and labels stale, future or crossed observations. Input is bounded to a regular file of 2 MiB and 10,000 levels per side; larger sources need a deliberately bounded research sample, identified as partial coverage.

No paid route, authentication or provider adapter is installed by this skill. Public read access does not establish account eligibility, resolution truth or execution.
