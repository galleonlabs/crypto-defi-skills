# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-derivatives/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Minara workflow review

Reviewed [Minara skills at b93aba1](https://github.com/Minara-AI/minara-skills/tree/b93aba1029827c37cf5ad82b19bfa8c289912091) on 2026-09-05 as research input. It informed the controller ownership, authorized bot handoff and manual-order conflict guidance and their offline acceptance cases; primary references sit inside each affected skill. No Minara CLI, hosted service, code or installer is bundled.

## Protocol workflow review, 2026-10-25

Each protocol procedure bundles its exact read recipes and dated primary source list. This review checked official documentation and source; it did not authorize accounts or test signing, trading, voting or settlement.

- [GMX position](skills/gmx-position/references/reads.md)
- [Derive options](skills/derive-options/references/reads.md)
- [Velocity position](skills/velocity-position/references/reads.md)
- [Pendle Boros](skills/pendle-boros/references/reads.md)
- [Jupiter perps](skills/jupiter-perps/references/reads.md)

## Velocity closure and Drift claims, 2026-12-25

Velocity's [closure notice](https://velocity.exchange/blog/velocity-perpetuals-exchange-orderly-wind-down) and [FAQ](https://velocity.exchange/blog/velocity-wind-down-faq) give the dates and what happens to remaining balances. Its data API lists every market as reduce-only. The developer docs do not mention the closure. Drift claim deadlines come from the [claim site](https://dfx.drift.trade) and its list of distributors: 1 July 2027 for insurance fund deposits and 1 January 2028 for DFX. No claim was made.

## GMX order status, 2026-12-20

[GMX API troubleshooting](https://docs.gmx.io/docs/api/troubleshooting/) explains why order status depends on the host that prepared the order. Its guidance on resending a signed withdrawal after a `503` applies to cross-chain withdrawals. The [SDK v2 examples](https://docs.gmx.io/docs/sdk/v2/examples/) no longer show `idempotencyKey` (rechecked 2026-12-25). SDK 2.7.0 removed it; `requestId` identifies the request and `orderKeys` the on-chain orders. Check the installed SDK and current API schema before using optional fields. This was a documentation check only.

## Upstream recheck, 2026-12-13

Rechecked official documentation, npm registry versions and public reads. No account, signer, order or transaction was used.

- GMX: `@gmx-io/sdk` is 3.3.0 and still ships SDK v1 (`GmxSdk`) and SDK v2 (`GmxApiSdk` from `/v2`). The [v2 order examples](https://docs.gmx.io/docs/sdk/v2/examples/) and package types add `prepared` and `relay_pending` to the order statuses read through `fetchOrderStatus`. The [SDK overview](https://docs.gmx.io/docs/sdk/overview/) still marks v1 maintenance-only.
- Derive: a public `public/get_ticker` POST to `https://api.derive.xyz/v3` succeeded. [Instrument names](https://docs.derive.xyz/trading/instrument-names.md), dry-run quote and margin simulation pages match the recipes. `@derivexyz/derive-ts` is 3.0.38.
- Velocity: `@velocity-exchange/sdk` 0.27.0 is still latest, and its types still expose `subscribe(): Promise<boolean>`, `getPerpMarketAccountOrThrow`, `getMMOracleDataForPerpMarket` and per-cluster `QUOTE_MINT_ADDRESS`. The [migration guide](https://docs.velocity.exchange/developers/migrate-from-drift) still covers SDK 0.20.0.
- Jupiter: the [Perps overview](https://developers.jup.ag/docs/perps) still calls its API a work in progress. The [Trading MCP](https://developers.jup.ag/docs/ai/trading-mcp) still lists no Perps domain. `@jup-ag/cli` 0.10.1 is still pre-v1 alpha.
- Boros: `@pendle/boros-mcp` is 0.3.0 and `@pendle/boros-sdk-public` is 0.4.1, targeting viem 2. The [official plugin](https://github.com/pendle-finance/pendle-ai/tree/main/packages/plugins/pendle-boros) lists the same read and mutating tools.
