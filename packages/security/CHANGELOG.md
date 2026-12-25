# Changelog

## 0.2.12 - 2026-12-25

- Safe API Kit 6 reads pending proposals and executed history through separate clients and service URLs.
- Say that the evidence helpers run on Node.js 22.18 or later as well as Bun.
- Safe: read pending transactions from the Queue Service. From 19 January 2027 the old service can miss them.

## 0.2.11 - 2026-12-20

- The evidence validator rejects a contract address given as a list.

## 0.2.10 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.2.9 - 2026-12-13

- State that Safe API Kit needs an API key for Safe's hosted service, and point Hermes and MetaMask links at their current URLs.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.2.8 - 2026-11-12

- Reject C1 control characters in token name and symbol ABI strings.

## 0.2.7 - 2026-11-12

- Point Ethereum JSON-RPC, Foundry fork-testing and Hermes docs links at their current URLs.

## 0.2.6 - 2026-11-12

- Report malformed token-diligence evidence as `Invalid report JSON` instead of echoing the file text.

## 0.2.5 - 2026-10-25

- Remove repeated task-routing/persona scaffolding while retaining focused approval and token-control examples and their failure cases.
- Reuse one maintained skill-file reader so show rejects symlinked skill roots, directories and files consistently.

## 0.2.4 · 2026-10-19

- Replace the deleted Pons contracts repository link with the region-restricted V2 documentation and the Robinhood Chain explorer, and state that Pons publishes no public contract repository.

## 0.2.3 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.2.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.2.1 - 2026-09-07

Separate scanner labels from verified liquidity custody and withdrawal rights, distinguish an owner address from its reachable powers including EIP-7702 delegation and upgradeable factory dependencies, treat fee tiers and quote assets as measured costs rather than vetoes, and keep receipt-level fee splits leg-specific. Lessons recorded from a live autonomous operator.

## 0.2.0 - 2026-09-06

Add a standalone token-diligence skill with conditional control, launch, liquidity and treasury investigations; bounded RPC snapshots; structured evidence validation; and comparisons that expose changed facts and lost coverage. Preserve the separate transaction-review skill.

## 0.1.2 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.1 - 2026-09-05

Verify full recipient provenance and nested beneficiaries against address poisoning; extend offline review cases.

## 0.1.0 - 2026-09-05

Initial independent security pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
