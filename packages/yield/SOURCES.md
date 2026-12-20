# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-yield/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities, risk parameters, live balances and schemas at use time.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement. No review below used a wallet, key, live simulation or real transaction.

## Protocol task expansion, checked 2026-09-27

Source URLs, read recipes and synthetic evidence are in each skill's recipe:

- `galleon-pendle-maturity`: `skills/galleon-pendle-maturity/references/recipe.md`
- `galleon-vault-exit`: `skills/galleon-vault-exit/references/recipe.md`

## Exit assessment, checked 2026-10-10

The vault-exit skill includes a same-block observation contract, offline helper and synthetic snapshots. [Protocol recipes](skills/galleon-vault-exit/references/recipe.md) cite ERC4626, ERC7540, ERC7575 and current Centrifuge documentation. They distinguish synchronous limits/previews from asynchronous controller claims and external share tokens.

The helper computes from supplied observations; no provider access, deployment compatibility, simulation or financial outcome is inferred from a passing test. Official tools remain responsible for collection and any separately authorized transaction preparation.

## Standalone protocol workflows, reviewed 2026-10-25

Each linked file records official interface sources and verification limits; documentation and synthetic decisions were checked.

- [Yearn vault deposit and exit review](skills/galleon-yearn-vault/references/sources.md)
- [Spark and Sky savings exits](skills/galleon-spark-savings/references/sources.md)
- [EulerEarn vault allocation and exit](skills/galleon-euler-earn/references/sources.md)
- [Ethena sUSDe staking and cooldown](skills/galleon-ethena-susde/references/sources.md)

## Upstream refresh, checked 2026-12-13

Registry, repository, documentation and unauthenticated read-only API checks.

- [Morpho skills repository](https://github.com/morpho-org/morpho-skills): `morpho-integration` replaced `earn-integration` on 2026-11-17; [GraphQL migration](https://docs.morpho.org/developers/api/migrate-from-graphql/) gives a January 31, 2027 shutdown.
- Spark Savings deprecations: the [withdrawal guide](https://docs.spark.finance/products/spark-savings/guides/op-unichain-withdrawal) covers Optimism and Unichain; the [vault page](https://docs.spark.finance/dev/savings/spark-vaults-v2) marks Avalanche spUSDC deprecated and withdrawal-only.
- Pendle: `POST /v3/sdk/{chainId}/convert` remains the documented builder in the [live schema](https://api-v2.pendle.finance/core/docs); the hosted MCP at `https://api-v2.pendle.finance/core/mcp` answered `initialize`; npm `@pendle/boros-mcp` 0.3.0 and `@pendle/boros-sdk-public` 0.4.1.
- Yearn Kong GraphQL answered a schema probe; `yearn/ydaemon` remains archived. Ethena `StakedUSDeV2` cooldown and `unstake` signatures are unchanged.

## Contract recheck, 2026-12-19

Read-only contract calls and simulated calls from real holders. Nothing was signed or sent.

- Ethena sUSDe: `cooldownDuration()` went from 86400 to 0 on 2026-11-26 (block 26498715). `redeem` simulates successfully and `cooldownShares` reverts with `OperationNotAllowed`. [Ethena's docs](https://docs.ethena.fi/technical-design/staking-usde/staking-key-functions) still describe a cooldown of days.
- [Morpho Vault V2 source](https://github.com/morpho-org/vault-v2/blob/main/src/VaultV2.sol): all four `max*` functions return the constant 0.
- [Spark Savings Vault Intents](https://docs.spark.finance/dev/savings/savings-vault-intents): `vaultConfig` on Ethereum matched the documented minimums, and a 10,000 USDC request reverted with `IntentAssetsBelowMin`. Avalanche spUSDC `redeem` still simulated successfully.
- Yearn Kong GraphQL now refuses introspection. [VaultV3 source](https://github.com/yearn/yearn-vaults-v3/blob/master/contracts/VaultV3.vy): `previewWithdraw` and `previewRedeem` take no loss argument.
