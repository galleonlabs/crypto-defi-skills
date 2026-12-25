# Changelog

## 0.1.7 - 2026-12-25

- Polymarket Combos have no market page or order book, and one ready to redeem can still say `OPEN`. Say where to list them and how to read what they pay.

## 0.1.6 - 2026-12-20

- The order-book summary reports an order covered exactly by the visible levels as complete, instead of missing a rounding remainder.
- Say that Polymarket's `fee-rate` is a flag, not a fee, and how to compute the real one.
- Say that streamed book hashes have been empty since 18 December, and that from 29 December Polymarket accepts only the maximum pUSD allowance.

## 0.1.5 - 2026-12-20

- Run the order-book summary when its skill folder is a symlink, as `npx skills add` installs it for Claude Code. It printed nothing and exited 0 before.

## 0.1.4 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.1.3 - 2026-12-13

- Name Polymarket's unified SDKs as the maintained clients and state each surface's `asset_id`/`assetId` and timestamp format.
- Note the streamed book `hash` deprecation (empty from 2026-12-29) and that the CLI's last tag predates its CLOB V2 changes.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.1.2 - 2026-10-25

- Bundle the maintained shared skill-file reader, preserving exact show output and rejection of symlinked standalone content.

## 0.1.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.1.0 - 2026-10-08

- Add independent public market research and resolution reconciliation skills.
- Distinguish CTF and Protocol V2 identifiers, outcome ledgers and resolution mechanisms.
- Include an offline order-book helper and failure cases for unsorted levels, stale observations, missing liquidity and mismatched identities.
