# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-lending/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Protocol task expansion, checked 2026-09-27

- `galleon-aave-position`: source URLs, read recipes and synthetic evidence in `skills/galleon-aave-position/references/recipe.md`.
- `galleon-morpho-market`: source URLs, read recipes and synthetic evidence in `skills/galleon-morpho-market/references/recipe.md`.
- `galleon-compound-borrow`: source URLs, read recipes and synthetic evidence in `skills/galleon-compound-borrow/references/recipe.md`.

Docs were researched; no real lending, redemption or staking transactions were executed. Deployment addresses, risk parameters, live balances and API versions must be read at use time.

## Ethereum agent tool review, 2026-10-08

- [galleon-aave-v4 sources](skills/galleon-aave-v4/references/operations.md): version-specific official procedures, exact amount scales, rights, prerequisites and recovery.

Documentation was researched and synthetic cases were added; no financial operation or connected-provider simulation was performed.

## Standalone protocol workflows, reviewed 2026-10-25

- [Euler V2 lending](skills/galleon-euler-lending/references/sources.md): official interface sources and verification limits.
- [SparkLend position review](skills/galleon-sparklend-position/references/sources.md): official interface sources and verification limits.
- [Kamino lending position](skills/galleon-kamino-lending/references/sources.md): official interface sources and verification limits.
- [Save lending on Solana](skills/galleon-save-lending/references/sources.md): official interface sources and verification limits.

Every linked directory contains an operational SKILL.md, not only source links. Documentation and synthetic decisions were checked; no wallet action or live simulation was performed.

## Upstream refresh, checked 2026-12-13

- npm `@aave/client`: `latest` 7.1.0 (`aave/aave-v4-sdk`), `next` 4.0.0-next.54, `v3-latest` 0.16.0 (`aave/aave-sdk`). The V3 TypeScript guide still installs `@latest`, which resolves to the V4 client.
- [Morpho skills repository](https://github.com/morpho-org/morpho-skills): `morpho-integration`, `morpho-integration-review` and `migrate-graphql-to-rest` replaced the Earn and Borrow skills on 2026-11-17. [GraphQL migration](https://docs.morpho.org/developers/api/migrate-from-graphql/) gives a January 31, 2027 shutdown. The live Morpho MCP `tools/list` showed no prepare tools on this date.
- [Euler agent skills](https://github.com/euler-xyz/agent-skills): six skills including `euler-sdk`; npm `@eulerxyz/euler-v2-sdk` 4.5.0; legacy `@eulerxyz/euler-sdk` is deprecated on npm and its repository is archived.
- [SparkLend Gnosis deprecation](https://docs.spark.finance/products/sparklend/gnosis-deprecation): frozen, withdrawal-only.
- Kamino public API paths, Aave MCP tool names, Compound and Save documentation links were rechecked without change.

Registry, repository, documentation and unauthenticated read-only API checks only; no wallet, key or transaction was used.
