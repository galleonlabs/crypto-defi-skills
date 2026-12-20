# Read recipes and sources

Reviewed 2026-10-25; order status rechecked 2026-12-13 against `@gmx-io/sdk` 3.3.0. These recipes establish documented interfaces, not a live account or executed outcome.

Official package `@gmx-io/sdk`, v2 import `@gmx-io/sdk/v2`:

```ts
const sdk = new GmxApiSdk({ chainId });
const markets = await sdk.fetchMarkets();
```

Use current typed read methods `fetchMarketsInfo`, `fetchPositionsInfo`, `fetchOrders`, `fetchRates` and `getTradingCapacity` with their version-matched argument objects. Look up a submitted order with `fetchOrderStatus({ requestId })` on the same API host that prepared it. A peer returning `404` tells you nothing about execution. Terminal statuses are `executed`, `cancelled`, `relay_failed` and `relay_reverted`; `prepared`, `relay_accepted`, `relay_pending`, `relay_submitted` and `created` are intermediate. Confirm the values in the installed types. The official order examples show prepare/sign/submit and status via `requestId`; signing/submission are excluded from readiness checks. SDK v1 needs separately checked receipt waiting and duplicate protection.

## Primary sources

- [GMX API troubleshooting](https://docs.gmx.io/docs/api/troubleshooting/) (host-specific order status checked 2026-12-20)
- [GMX SDK generations](https://docs.gmx.io/docs/sdk/overview/)
- [GMX v2 order lifecycle](https://docs.gmx.io/docs/sdk/v2/examples/)
- [GMX exchange router](https://docs.gmx.io/docs/api/contracts/exchange-router/)
