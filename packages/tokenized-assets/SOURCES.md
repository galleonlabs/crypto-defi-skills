# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-tokenized-assets/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement. No review below requested an account or attestation, used a wallet, ran a live simulation or sent a transaction.

## Standalone protocol workflows, reviewed 2026-10-25

Each linked file records official interface sources and verification limits; documentation and synthetic decisions were checked.

- [Ondo product access and settlement](skills/galleon-ondo-assets/references/sources.md)
- [OpenEden TBILL subscription and redemption](skills/galleon-openeden-tbill/references/sources.md)

## Upstream recheck, 2026-12-13

The [Ondo API quickstart](https://docs.ondo.finance/api-reference/quickstart) documents the single-asset price read at `/v1/assets/{symbol}/prices/latest` and serves Ondo Intelligent Portfolios beside Ondo Stocks, with a separate `PortfolioTokenManager`. OUSG redemption, USDY offering and OpenEden TBILL onboarding, redemption and structure pages were rechecked without change.
