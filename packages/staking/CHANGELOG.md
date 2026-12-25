# Changelog

## 0.4.3 - 2026-12-25

- Symbiotic V2: a direct `redeem` or `withdraw` pays at once up to `withdrawable()`, but reverts while queued requests are unfilled.
- EigenLayer: some operators can have slashed stake paid to an address the service chose. Say how to check.
- EigenLayer: `getWithdrawableShares` leaves out shares already queued for withdrawal.
- EigenLayer is ending native restaking. Point pod owners at the steps due before 26 January 2027.
- EigenLayer: a withdrawal request takes deposit shares. Passing withdrawable shares after a slash leaves some behind.
- EigenLayer: withdrawals queued before the slashing release are missing from the current list. Say how to find and collect them.
- EigenLayer: the EIGEN strategy's underlying token is bEIGEN. Value it as EIGEN and ask for EIGEN when completing a withdrawal.

## 0.4.2 - 2026-12-20

- Symbiotic: read `withdrawable()` for an instant exit. `maxWithdraw` can report assets that are not liquid.
- Point Rocket Pool links at pages that still exist.

## 0.4.1 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.4.0 - 2026-12-13

- Branch Symbiotic withdrawals on vault generation: Core V2 vaults use a withdrawal-queue NFT, and epochs apply only to V1.
- Flag EigenLayer `DurationVaultStrategy` lock and maturity before estimating LST exits.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.3.3 - 2026-11-17

- Drop the Lido withdrawals compatibility claim about offline examples the skill does not ship.

## 0.3.2 - 2026-11-11

- Point the EigenLayer slashing post and Symbiotic vault accounting link at their current URLs.

## 0.3.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.

## 0.3.0 - 2026-10-25

- Add standalone protocol procedures for Rocket Pool rETH entry and exit, EigenLayer LST restaking and withdrawal, Symbiotic vault withdrawals.
- Include concrete reads, worked decisions, failure handling, self-contained sources and routing/behavioral fixtures.

## 0.2.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.2.0 - 2026-09-27

Add focused protocol procedures: galleon-lido-withdrawals. Include exact read recipes, worked decisions, protocol failure recovery, dated primary sources and behavioral fixtures. Preserve the original portable comparison skill and add protocol routing.

## 0.1.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.1 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.0 - 2026-09-05

Initial independent staking pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
