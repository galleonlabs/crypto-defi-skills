# Changelog

## 0.2.5 - 2026-12-25

- USDY has 6 decimals on Solana and Sui and 7 on Stellar, as well as 6 on Tempo. The skills used to say 18 everywhere except Tempo.
- Ondo Stocks: one token is not one share. Use the shares multiplier when valuing a holding or setting `tokenAmount`.
- OpenEden TBILL: the vault charges twice the published fee at weekends and on US holidays. Read the fee before signing.
- Ondo Stocks: minting and redeeming stop outside a token's trading sessions.

## 0.2.4 - 2026-12-20

- Ondo: document the `USDY_InstantManager` route and where it is deployed.

## 0.2.3 - 2026-12-13

- Use the pack's published name, Galleon DeFi Tokenized-Assets Skills, in attribution notices.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.2.2 - 2026-12-13

- Correct the Ondo single-asset price endpoint.
- Distinguish Ondo Intelligent Portfolios from Stocks before preparing a manager call.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.2.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.

## 0.2.0 - 2026-10-25

- Add standalone protocol procedures for Ondo product access and settlement, OpenEden TBILL subscription and redemption.
- Include concrete reads, worked decisions, failure handling, self-contained sources and routing/behavioral fixtures.

## 0.1.3 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.1.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.1 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.0 - 2026-09-05

Initial independent tokenized assets pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
