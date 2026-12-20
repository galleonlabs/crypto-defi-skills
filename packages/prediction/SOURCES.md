# Sources

Reviewed 2026-10-08. These procedures are original Galleon guidance based on maintained primary documentation; no upstream CLI or signing implementation is bundled.

- [Polymarket CLI](https://github.com/Polymarket/polymarket-cli): public JSON market/book commands, experimental status and wallet-enabled command boundaries.
- [Market discovery](https://docs.polymarket.com/market-data/discover-markets): authoritative version and outcome identity mapping.
- [Prices and order books](https://docs.polymarket.com/market-data/prices-order-books): book levels, observation time, state hash and both position systems.
- [Positions and tokens](https://docs.polymarket.com/concepts/positions-tokens): ledger, collateral and split payouts.
- [Resolution](https://docs.polymarket.com/concepts/resolution): UMA proposals and disputes versus Chainlink TWAP markets.
- [Onchain position data](https://docs.polymarket.com/resources/onchain-position-data): canonical ledger balances, version-specific events and payouts.

## Recheck, 2026-12-13

- [Unified SDK migration](https://docs.polymarket.com/migrate/clob-sdk-to-unified-sdk): `@polymarket/client` and `polymarket-client` replace the legacy CLOB, relayer and builder-signing clients. npm and PyPI listed 0.23.0 for both.
- [Market feed sequencing](https://docs.polymarket.com/nex/market-feed-sequencing) and [predictions changelog](https://docs.polymarket.com/changelog/predictions): market-channel `hash` deprecated for `epoch`/`seq`; empty since the 2026-12-18 maintenance window (rechecked 2026-12-20).
- An unauthenticated public `GET /book` for a live Protocol V2 outcome returned `market`, `asset_id`, string epoch-millisecond `timestamp`, `hash`, `bids`, `asks`, `min_order_size`, `tick_size`, `neg_risk`, `last_trade_price` and `version`, matching the helper's accepted fields. Gamma returned `version: "v2"` with `positionIds`.
- The CLI's latest tag remains v0.1.5 (2026-03-10); CLOB V2 commits landed on its main branch on 2026-05-26.

## Recheck, 2026-12-20

- [Predictions changelog](https://docs.polymarket.com/changelog/predictions), entries of 9 December: `base_fee` from `/fee-rate` is a legacy flag, not a rate, and from 29 December only the maximum pUSD allowance is accepted.
- A public market-channel subscription returned an empty `hash` with `epoch` and `seq`, while the REST book still returned a hash.

Documentation and offline tests were reviewed. Live trading, account eligibility, wallet access and redemptions were not tested. Discover current contracts and market parameters at use time.
