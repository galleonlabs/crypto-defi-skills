# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-lending/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities, risk parameters, live balances and schemas at use time.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement. No review below used a wallet, key, connected-provider simulation or real transaction.

## Protocol task expansion, checked 2026-09-27

Source URLs, read recipes and synthetic evidence are in each skill's recipe:

- `galleon-aave-position`: `skills/galleon-aave-position/references/recipe.md`
- `galleon-morpho-market`: `skills/galleon-morpho-market/references/recipe.md`
- `galleon-compound-borrow`: `skills/galleon-compound-borrow/references/recipe.md`

## Ethereum agent tool review, 2026-10-08

- [galleon-aave-v4 sources](skills/galleon-aave-v4/references/operations.md): version-specific official procedures, exact amount scales, rights, prerequisites and recovery. Synthetic cases were added.

## Standalone protocol workflows, reviewed 2026-10-25

Each linked file records official interface sources and verification limits; documentation and synthetic decisions were checked.

- [Euler V2 lending](skills/galleon-euler-lending/references/sources.md)
- [SparkLend position review](skills/galleon-sparklend-position/references/sources.md)
- [Kamino lending position](skills/galleon-kamino-lending/references/sources.md)
- [Save lending on Solana](skills/galleon-save-lending/references/sources.md)

## Upstream refresh, checked 2026-12-13

Registry, repository, documentation and unauthenticated read-only API checks.

- npm `@aave/client`: `latest` 7.1.0 (`aave/aave-v4-sdk`), `next` 4.0.0-next.54, `v3-latest` 0.16.0 (`aave/aave-sdk`). The V3 TypeScript guide still installs `@latest`, which resolves to the V4 client.
- [Morpho skills repository](https://github.com/morpho-org/morpho-skills): `morpho-integration`, `morpho-integration-review` and `migrate-graphql-to-rest` replaced the Earn and Borrow skills on 2026-11-17. [GraphQL migration](https://docs.morpho.org/developers/api/migrate-from-graphql/) gives a January 31, 2027 shutdown. The live Morpho MCP `tools/list` showed no prepare tools on this date.
- [Euler agent skills](https://github.com/euler-xyz/agent-skills): six skills including `euler-sdk`; npm `@eulerxyz/euler-v2-sdk` 4.5.0; legacy `@eulerxyz/euler-sdk` is deprecated on npm and its repository is archived.
- [SparkLend Gnosis deprecation](https://docs.spark.finance/products/sparklend/gnosis-deprecation): frozen, withdrawal-only.
- Kamino public API paths, Aave MCP tool names, Compound and Save documentation links were rechecked without change.

## Contract and SDK recheck, 2026-12-19

Read-only contract calls, simulated calls, published type files and live schemas. Nothing was signed or sent.

- [Morpho Vault V2 source](https://github.com/morpho-org/vault-v2/blob/main/src/VaultV2.sol): all four `max*` functions return the constant 0. On Base, a holder whose `maxRedeem` read 0 could still simulate a successful `redeem`.
- Morpho MCP `tools/list`: field definitions for `supply_apy`, `borrow_apy`, `net_apy` and `net_apy_excluding_rewards`. A market's rate matched the onchain spot rate, not the REST 24-hour average.
- [Aave V3.7 mode removal](https://github.com/aave-dao/aave-v3-origin/blob/main/docs/3.7/mode-removal.md) and [isolated eMode](https://github.com/aave-dao/aave-v3-origin/blob/main/docs/3.7/isolated-emode.md), with `POOL_REVISION()` read on each listed market. [Aave MCP tools](https://aave.com/docs/mcp/tools) separates the V3 and V4 collateral rules.
- npm `@solendprotocol/solend-sdk` 0.14.27 type files: none of the five older method names remain. npm `@kamino-finance/klend-sdk` 14.1.1 `ObligationType`: Multiply, leverage and fixed-rate positions are tags on one obligation account type.
