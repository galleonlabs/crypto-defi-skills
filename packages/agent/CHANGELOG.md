# Changelog

## 0.1.9 - 2026-12-25

- Nethermind's builder returns an unlimited token approval whatever amount you ask for. The plan skill now says to replace it with the planned amount; its worked example used to call it exact.
- The simulation record helper runs on Node.js 22.18 or later as well as Bun.
- The defi-skills builder sends Uniswap v3 and Balancer liquidity calls with no price limit and drops the one you pass. Say to build those elsewhere.

## 0.1.8 - 2026-12-20

- Use Foresight's real field name for a tracked balance, `trackedAccount`.
- Stop listing Alchemy as a simulation provider; it retired those methods on 30 September 2026.
- Leave a test file out of the npm package.

## 0.1.7 - 2026-12-13

- Attribute the pack and its skills to Galleon DeFi Agent Skills; they named the governance pack.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.1.6 - 2026-12-13

- State that Alchemy CLI 0.31.0's simulate commands call the deprecated simulation methods, so they are not a replacement backend.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.1.5 - 2026-11-17

- Map the simulation classifications to the labels the offline record helper prints, and describe Alchemy's simulation API as deprecated in the README.

## 0.1.4 - 2026-11-11

- Point Tenderly simulation and Ethereum JSON-RPC links at their current documentation URLs. The simulations overview does not document forks.

## 0.1.3 - 2026-10-25

- Bundle the maintained shared skill-file reader, preserving exact show output and rejection of symlinked standalone content.

## 0.1.2 · 2026-10-19

- Replace redirected Alchemy simulation citations with Alchemy's replacement guide for the deprecated methods.

## 0.1.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.1.0

- Add separate unsigned planning and transaction simulation procedures with primary provider references.
- Add a bounded offline record diagnostic that rejects changed payloads, independent dependent-call simulations and incomplete effect coverage.
- Include standalone installation metadata, routing fixtures and behavioral exercises.
