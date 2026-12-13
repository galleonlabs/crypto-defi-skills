# WebSocket subscriptions

Every feed in the official [subscriptions](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/websocket/subscriptions) page. All 27 were acknowledged on mainnet `wss://api.hyperliquid.xyz/ws` on 2026-12-13. Testnet uses `wss://api.hyperliquid-testnet.xyz/ws`. Pass the account or sub-account address as `user`, never the API wallet.

Subscribe with `{"method": "subscribe", "subscription": {...}}` and stop with `"method": "unsubscribe"` and the same object. The ack (`subscriptionResponse`) proves acceptance, not freshness.

## Account feeds

| Feed | Fields | Use |
| --- | --- | --- |
| `clearinghouseState` | `user`, `dex` | Perp positions and margin for one DEX |
| `allDexsClearinghouseState` | `user` | Perp state across every DEX |
| `spotState` | `user`, optional `isPortfolioMargin` | Spot balances and holds |
| `openOrders` | `user`, `dex` | Resting orders |
| `orderUpdates` | `user` | Order status transitions |
| `userEvents` | `user` | Fills, funding, liquidations and non-user cancels; arrives on channel `user` |
| `userFills` | `user`, optional `aggregateByTime` | Fills; first message is a snapshot (`isSnapshot: true`) |
| `userFundings` | `user` | Funding payments; snapshot first |
| `userNonFundingLedgerUpdates` | `user` | Deposits, withdrawals, transfers, liquidations; snapshot first |
| `activeAssetData` | `user`, `coin` | Leverage and trade allowance; perps only |
| `twapStates` | `user`, `dex` | Running TWAPs by `twapId` |
| `userTwapSliceFills` | `user` | TWAP slice fills; snapshot first |
| `userTwapHistory` | `user` | TWAP lifecycle; snapshot first |
| `notification` | `user` | Human-readable notices; not authoritative |
| `webData3` | `user` | Frontend aggregate; confirm material facts with a specific read |

## Market feeds

| Feed | Fields | Notes |
| --- | --- | --- |
| `trades` | `coin` | Prints |
| `l2Book` | `coin`, optional `nSigFigs`, `mantissa` | Full snapshots |
| `l2` | `c`, optional `s`, `m` | Snapshot of up to 20 levels, then diffs: remove indexes in `r`, then upsert levels in `l` by price. Diffs may arrive compressed under `c` |
| `bbo` | `coin` | Sent only when the best bid or offer changes on a block |
| `candle` | `coin`, `interval` | Open candle updates until close |
| `activeAssetCtx` | `coin` | Mark, oracle, funding and OI for one market |
| `fastAssetCtxs` | none | Compressed; snapshot, then changed coins only. Null `midPx` means no mid |
| `pac` | none | Compressed perp contexts for every DEX as `[dex, ctxs]`; changed fields only, `{}` if none |
| `sac` | none | Compressed spot contexts; changed coins only |
| `outcomeMetaUpdates` | none | Changes to outcome metadata |
| `allMids` | optional `dex` | Deprecated; use `fastAssetCtxs` |
| `allDexsAssetCtxs` | none | Deprecated; use `pac` |

Compressed payloads are base64, then raw DEFLATE with no zlib or gzip wrapper, then UTF-8 JSON. Verify a decoder against the sample in the docs before trusting it. A diff feed is invalid after any gap until a fresh snapshot arrives.

## Requests over WebSocket

`{"method": "post", "id": n, "request": {"type": "info" | "action", "payload": {...}}}` carries an Info read or a signed action. Monitoring uses only `info`. A posted `action` is an exchange write and belongs to `hyperliquid-execute`. Keep `id` unique to match responses.

Heartbeats, reconnects and limits follow [stream discipline](stream-discipline.md).
