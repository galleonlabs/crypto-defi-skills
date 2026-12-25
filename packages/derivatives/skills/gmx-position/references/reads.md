# Read recipes and sources

Reviewed 2026-10-25; order status rechecked 2026-12-13 against `@gmx-io/sdk` 3.3.0. These recipes establish documented interfaces, not a live account or executed outcome.

Official package `@gmx-io/sdk`, v2 import `@gmx-io/sdk/v2`:

```ts
const sdk = new GmxApiSdk({ chainId });
const markets = await sdk.fetchMarkets();
```

Use current typed read methods `fetchMarketsInfo`, `fetchPositionsInfo`, `fetchOrders`, `fetchRates` and `getTradingCapacity` with their version-matched argument objects. Rates have 30 decimals and are a share of position size per second. For the current rate use `fetchMarketsInfo`: `longsPayShorts` says which side pays funding, and `fundingFactorPerSecond` is the paying side's rate, never negative. `fetchRates` is hourly history with signs: positive funding is received, negative is paid. Borrowing is always a cost. Other GMX reads differ: `/markets/tickers` is per hour, and the older `gmxinfra.io` API is per year with the funding sign reversed. Look up a submitted order with `fetchOrderStatus({ requestId })` on the same API host that prepared it. A peer returning `404` tells you nothing about execution. Terminal statuses are `executed`, `cancelled`, `relay_failed` and `relay_reverted`; `prepared`, `relay_accepted`, `relay_pending`, `relay_submitted` and `created` are intermediate. `relay_unknown` is inconclusive: keep checking the same `requestId` and do not replace the order. SDK types up to 3.4.1 omit it, so compare the string. `relay_reverted` ends the relay attempt, but the signature can still be used until its signed deadline. Before a replacement, wait for a block timestamp past that deadline, then check open orders and trade history. One request has one status: for a TWAP or an increase with TP/SL, check each order with `fetchOrders()`. Limit and trigger orders, and requests that only edit or cancel, can stay at `created`: stop polling there and track the orders with `fetchOrders()`. For an edit or cancel, `created` means the request landed, not that it took effect; on Arbitrum and Avalanche the order can still fill at its old terms during a short delay. The official order examples show prepare/sign/submit and status via `requestId`; signing/submission are excluded from readiness checks. SDK v1 needs separately checked receipt waiting and duplicate protection.

## Primary sources

- [GMX API troubleshooting](https://docs.gmx.io/docs/api/troubleshooting/) (host-specific order status checked 2026-12-20)
- [GMX SDK generations](https://docs.gmx.io/docs/sdk/overview/)
- [GMX v2 order lifecycle](https://docs.gmx.io/docs/sdk/v2/examples/)
- [GMX exchange router](https://docs.gmx.io/docs/api/contracts/exchange-router/)
