# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-tokenized-assets/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Standalone protocol workflows, reviewed 2026-10-25

- [Ondo product access and settlement](skills/galleon-ondo-assets/references/sources.md): official interface sources and verification limits.
- [OpenEden TBILL subscription and redemption](skills/galleon-openeden-tbill/references/sources.md): official interface sources and verification limits.

Every linked directory contains an operational SKILL.md, not only source links. Documentation and synthetic decisions were checked; no wallet action or live simulation was performed.

## Upstream recheck, 2026-12-13

The [Ondo API quickstart](https://docs.ondo.finance/api-reference/quickstart) documents the single-asset price read at `/v1/assets/{symbol}/prices/latest` and serves Ondo Intelligent Portfolios beside Ondo Stocks, with a separate `PortfolioTokenManager`. OUSG redemption, USDY offering and OpenEden TBILL onboarding, redemption and structure pages were rechecked without change. No account, attestation or transaction was requested.
