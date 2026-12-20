# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-governance/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Protocol workflow review, 2026-10-25

Each protocol procedure bundles its exact read recipes and dated primary source list. This review checked official documentation and source; it did not authorize accounts or test signing, trading, voting or settlement.

- [Snapshot proposal](skills/snapshot-proposal/references/reads.md)
- [Governor proposal](skills/governor-proposal/references/reads.md)
- [Safe transaction](skills/safe-transaction/references/reads.md)

## Recheck, 2026-12-13

- Snapshot MCP: unauthenticated `initialize` to `https://mcp.snapshot.box` still returned 401 Bearer; the [MCP docs](https://docs.snapshot.box/tools/snapshot-mcp) still list `snapshot-query` and `snapshot-schema` as no-auth. Hub GraphQL answered a public proposals query.
- Safe: [API key guide](https://docs.safe.global/core-api/how-to-use-api-keys) and the `@safe-global/api-kit@5.0.4` constructor require `apiKey` for the default Safe-hosted service. A keyless REST read at `api.safe.global/tx-service/eth/api/v1/safes/<address>/` returned 200; the legacy `safe-transaction-mainnet.safe.global` host returned 308 to it.
- OpenZeppelin Contracts 5.x docs remain current (npm `latest` is the audited 5.6.1; 5.7.0 is final but unaudited and tagged `dev`; 5.8.0-rc.0 was published 2026-12-07). Cactus docs at docs.tally.xyz still document the `Api-Key` GraphQL header.

No account, alias, signing or transaction was exercised.
