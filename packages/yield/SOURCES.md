# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-yield/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Protocol task expansion, checked 2026-09-27

- `galleon-pendle-maturity`: source URLs, read recipes and synthetic evidence in `skills/galleon-pendle-maturity/references/recipe.md`.
- `galleon-vault-exit`: source URLs, read recipes and synthetic evidence in `skills/galleon-vault-exit/references/recipe.md`.

Docs were researched; no real lending, redemption or staking transactions were executed. Deployment addresses, risk parameters, live balances and API versions must be read at use time.

## Exit assessment, checked 2026-10-10

The vault-exit skill now includes a same-block observation contract, offline helper and synthetic snapshots. [Protocol recipes](skills/galleon-vault-exit/references/recipe.md) cite ERC4626, ERC7540, ERC7575 and current Centrifuge documentation. They distinguish synchronous limits/previews from asynchronous controller claims and external share tokens.

The helper computes from supplied observations; no provider access, deployment compatibility, simulation or financial outcome is inferred from a passing test. Official tools remain responsible for collection and any separately authorized transaction preparation.

## Standalone protocol workflows, reviewed 2026-10-25

- [Yearn vault deposit and exit review](skills/galleon-yearn-vault/references/sources.md): official interface sources and verification limits.
- [Spark and Sky savings exits](skills/galleon-spark-savings/references/sources.md): official interface sources and verification limits.
- [EulerEarn vault allocation and exit](skills/galleon-euler-earn/references/sources.md): official interface sources and verification limits.
- [Ethena sUSDe staking and cooldown](skills/galleon-ethena-susde/references/sources.md): official interface sources and verification limits.

Every linked directory contains an operational SKILL.md, not only source links. Documentation and synthetic decisions were checked; no wallet action or live simulation was performed.

## Upstream refresh, checked 2026-12-13

- [Morpho skills repository](https://github.com/morpho-org/morpho-skills): `morpho-integration` replaced `earn-integration` on 2026-11-17; [GraphQL migration](https://docs.morpho.org/developers/api/migrate-from-graphql/) gives a January 31, 2027 shutdown.
- [Spark Savings deprecations](https://docs.spark.finance/products/spark-savings/guides/op-unichain-withdrawal): Optimism and Unichain savings, and Avalanche spUSDC, are withdrawal-only.
- Pendle: `POST /v3/sdk/{chainId}/convert` remains the documented builder in the [live schema](https://api-v2.pendle.finance/core/docs); the hosted MCP at `https://api-v2.pendle.finance/core/mcp` answered `initialize`; npm `@pendle/boros-mcp` 0.3.0 and `@pendle/boros-sdk-public` 0.4.1.
- Yearn Kong GraphQL answered a schema probe; `yearn/ydaemon` remains archived. Ethena `StakedUSDeV2` cooldown and `unstake` signatures are unchanged.

Registry, repository, documentation and unauthenticated read-only API checks only; no wallet, key or transaction was used.
