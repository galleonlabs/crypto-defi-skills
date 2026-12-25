# Changelog

## 0.3.5 - 2026-12-25

- Superfluid: a vesting schedule that misses its claim date, or three days after its cliff or start when there is none, pays the recipient nothing. A stream that runs out of balance costs the sender the deposit.
- Sablier: an early claim in a variable-claim campaign gives up the unvested part for good.
- Superfluid: the deposit has a fixed minimum on some tokens, 69 DAIx on Ethereum. Read it before starting a small stream.
- Superfluid: a pool member who has not connected sees no payment until someone claims it. Say how to check and claim.
- Sablier: a cliff pays nothing extra unless the amount is set.
- x402: the offer's timeout sets how long a signed payment can be collected, up to 30 days in some offers.

## 0.3.4 - 2026-12-20

- Warn that Coinbase is retiring Agentic Wallet and the `awal` CLI, with a 15 January 2027 deadline to withdraw funds.
- Link the x402 specification at its home, `x402-foundation/x402`, and correct when `auth-capture` was added.

## 0.3.3 - 2026-12-20

- Run the ERC-20 receipt verifier when its skill folder is a symlink, as `npx skills add` installs it for Claude Code. It printed nothing and exited 0 before.

## 0.3.2 - 2026-12-13

- Point the attribution link at the payments pack, not the data pack.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.3.1 - 2026-12-13

- Point the Base finality link at its current URL.
- Cover the x402 `auth-capture` scheme: report a hold as authorized, not paid, and read its state before any retry.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.3.0 - 2026-11-22

- Verify a submitted ERC-20 payment against its intended payer, recipient, token and exact amount. The new standalone skill includes an offline Node.js verifier, a synthetic example and read-only RPC instructions.

## 0.2.4 - 2026-11-17

- Say that a stream rate is encoded in the protocol's rate scale, not the token's decimals: Sablier Flow uses UD21x18 and Superfluid Super Tokens are always 18 decimals.

## 0.2.3 - 2026-11-11

- Point the x402 protocol link at the current introduction page.

## 0.2.2 - 2026-10-25

- Remove repeated task-routing/persona scaffolding; retain stream arithmetic, authorization limits and uncertain-payment recovery.
- Reuse one maintained skill-file reader so show rejects symlinked skill roots, directories and files consistently.

## 0.2.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.2.0 - 2026-10-08

- Add Sablier and Superfluid stream skills with token/rate scale, funding and permission checks.
- Separate accrued, covered, claimable and received payment evidence.

## 0.1.3 - 2026-09-21

Add x402 v2 header and network checks, per-obligation payment identifiers, bounded retry recovery and deferred-settlement reporting. Include synthetic cases for network mismatch, expired deduplication and delivered-but-unsettled requests.

## 0.1.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.1 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.0 - 2026-09-05

Initial independent payments pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
