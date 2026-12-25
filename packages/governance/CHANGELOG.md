# Changelog

## 0.2.5 - 2026-12-25

- Safe API Kit 6 moved every read. Give the new calls beside the ones for v4 and v5.
- Safe: deleting a proposal does not cancel it, and pending transactions belong to the Queue Service before the old endpoints go on 19 January 2027.
- Read the clock of an older Governor that has no `clock()`. On Arbitrum One it counts Ethereum blocks.
- Give the last execution time of a queued proposal when the Timelock has one.
- Snapshot numbers its choices from 1, while Governor contracts and Snapshot X count from 0.
- A quorum of 0 usually means a wrong argument. Say what the Optimism and ZKsync Governors expect.
- A passed proposal's work on another chain can expire. Say where to read its deadline.

## 0.2.4 - 2026-12-20

- Say that npm's default OpenZeppelin Contracts release is the audited 5.6.1; 5.7.0 is unaudited and tagged `dev`.
- Note that the Cactus (formerly Tally) docs carry an out-of-date warning.

## 0.2.3 - 2026-12-13

- Point the attribution link at the governance pack, not the data pack.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.2.2 - 2026-12-13

- State that Safe API Kit v4+ requires an API key for the Safe-hosted Transaction Service.
- Record that the Snapshot MCP still requires OAuth as of 2026-12-13.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.2.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.

## 0.2.0

- Add standalone Snapshot proposal, Governor proposal, Safe transaction procedures with concrete reads, worked outcomes and failure handling.
- Bundle source records, portable resources and routing/behavior exercises for independent installs.

## 0.1.4 · 2026-10-19

- Note that the hosted Snapshot MCP returned 401 to an unauthenticated `initialize` on 2026-10-19, so reads may need a one-time OAuth connection.

## 0.1.3 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.1.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.1 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.0 - 2026-09-05

Initial independent governance pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
