# Changelog

## 0.7.0 - 2026-12-25

- Add the standalone `satswap-swap` procedure for SATSWAP quotes and unsigned Base swaps. It needs no key, compares guaranteed minimum output, and ships a check that rebuilds the whole transaction from the accepted request and refuses any difference.

## 0.6.4 - 2026-12-25

- Across: after a failed destination action the token goes to `onFailure.recipient` or the transfer is refunded. Check that the last step delivers every asset, because tokens left in the handler can be taken by anyone.
- Jupiter: eight MCP tools are marked destructive, and two more that change live orders are not. A read-only setup needs only the tools marked read-only.
- LCX: `/v1/swap` always pays the taker and never crosses chains.
- CCTP: a burn accepts a wrong recipient. Say which address to use on Solana and Stellar.
- LI.FI and Relay fill in the sender as the recipient. Check that a contract wallet such as a Safe exists on the destination chain first.
- CoW, 0x, 1inch and Uniswap: check the quoted price itself. Slippage limits are measured from the quote, so they do not catch a bad one.
- Relay: funds returned by an exchange are not refunded automatically. LCX: a refund can wait in a vault until it is claimed.
- CCTP: fees come out of the burned USDC, so the recipient gets less than the amount sent.
- Scroll closes its public network on 6 January 2027 and asks people to leave before 1 January. Eclipse stops on 31 March 2027, with earlier bridge deadlines. Say how to leave, and check for closure notices before a bridge.
- Jupiter: a swap into SOL normally arrives as native SOL, so a token account shows nothing.
- CoW: read the real owner and deadline of a native ETH sale, and how to recover the ETH if it expires unsold.
- CCTP: amounts on Stellar have seven decimals, and a new Solana recipient needs a USDC token account first.
- LI.FI: some fees are paid on top of the quoted amount, usually in native currency. Count them when comparing routes.
- Relay: say where a deposit waits, and who can withdraw it, when no refund arrives.
- Jupiter: price impact is a percentage in one field and a fraction in another. Relay: send the user's slippage limit, or 2% is allowed.
- CCTP: follow a deposit to Hyperliquid to the account it credits, and say how to address one.
- Relay: a deposit-address order can move to a new request ID, so the first one can stay at `waiting`.
- Jupiter: tokenized stocks and some other mints show an amount that differs from the raw one by a multiplier. Say how to convert it.
- CCTP: Hyperliquid accepts no contract signatures, so a Safe cannot use a deposit credited to it.
- Jupiter: a swap that landed can read as missing after about a minute. Say how to look it up before sending another.
- CoW: `fulfilled` covers only the first half of a cross-chain swap. Say how to check delivery and recover a missed deposit.
- LI.FI: a shared transaction can show another wallet's result. Say which entry is the user's.

## 0.6.3 - 2026-12-20

- Across: compare `origin.maxAmount`, the most that can be charged, with the budget, and ask for an `exact` approval because the default is unlimited.
- CoW: read fills from `v2/trades` with a `limit`, because the `v1` path is being removed and the new one returns ten rows by default.
- CCTP: give the full message and fee paths. LI.FI: two of the 30 MCP tools are not read-only. LCX: the router now dispatches through an inner module and a fee module.
- The LI.FI settlement helper rejects a minimum of zero, which counted an empty delivery as met.

## 0.6.2 - 2026-12-20

- Run the LI.FI settlement helper when its skill folder is a symlink, as `npx skills add` installs it for Claude Code. It printed nothing before.

## 0.6.1 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.6.0 - 2026-12-13

- Relay: quote with `/quote/v3`, which requires an API key and returns flat steps; `/quote` and `/quote/v2` retire on 2027-02-23. A `failure` with `refundFailReason` set gets no automatic refund.
- Across: API keys come through a reviewed request form, and `maxFee` is set from the user's limit because an unset value falls back to 50%. 1inch: a keyless request gets an x402 pay-per-call offer, which is not paid without authorization. CCTP: V1 (Legacy) burns are disabled outside Noble.
- Refresh LI.FI rate limits, Uniswap routing and permit defaults, the CoW SDK v10 note, provider MCP discovery and dead Across documentation links.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.5.2 - 2026-12-02

- Add an optional 0x partner-fee comparison for exact-input swaps on Ethereum and Base. The default quote has no Galleon fee. The attributed workflow verifies the fee, its recipient and the user’s net output before an unsigned handoff.

## 0.5.1 - 2026-11-27

- Correct the LCX Liberty DEX router method reference and document current deployments. Same-chain handoff checks decode `swapSplit` and `makerSwap` and stop on other selectors.

## 0.5.0 - 2026-11-22

- Add the standalone `lcx-liberty-swap` procedure for LCX Liberty DEX quotes and unsigned same-chain or cross-chain builds. It stops before any request when `LCX_API_KEY` is unset, names the gas coin by its token contract where `/v1/chains` reports `nativeIsToken`, compares guaranteed minimum output in the output token's own units net of separately paid swap and approval gas without subtracting fees the output already carries, and hands off only when the build matches the live `/v1/chains` router, chain, native value and decoded tokens, amount, recipient, minimum and deadline. Its handoff reference records which router entrypoints were live on 2026-11-22.

## 0.4.5 - 2026-11-17

- 0x: in the AllowanceHolder flow the spender and `transaction.to` are both AllowanceHolder; Settler is the target only in the Permit2 flow.
- Relay: replace the nonexistent `delayed` status with the status v3 values and say which are final.
- CCTP: only the 1000 and 2000 finality thresholds exist; other values are mapped to them.
- Drop the Uniswap swap compatibility claim about offline helpers the skill does not ship.

## 0.4.4 - 2026-11-15

- Note that the CoW SDK adapter requirement applies from v7 onward; the current major is v9.

## 0.4.3 - 2026-11-12

- Name CCTP Fast and Standard Transfer `minFinalityThreshold` values. 1000 and 2000 are finality thresholds, not request counts.
- Point Across reads at API V5 on `api.across.to`. Swap API paths, `integratorId`, `tradeType` and fractional `slippage` are legacy.

## 0.4.2 - 2026-11-11

- Point the CoW SDK documentation link at docs.cow.fi; the old Mintlify host returns 404.
- Point the LI.FI quote docs at the current API reference.
- Replace the dead Across swap-skill path with the current skill, which deprecates `/swap/*`.

## 0.4.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.
- Correct the older Jupiter fixture to match current keyless quote-only v2 access and bounded rate-limit recovery.

## 0.4.0

- Add standalone 0x swap, 1inch swap, CoW order, Jupiter swap, Relay bridge, Across bridge, Circle CCTP procedures with concrete reads, worked outcomes and failure handling.
- Bundle source records, portable resources and routing/behavior exercises for independent installs.

## 0.3.2 · 2026-10-19

- Correct the CCTP API limit to 40 requests per second and the Uniswap quote field to `txFailureReasons`.

## 0.3.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.3.0 - 2026-10-08

- Add Across embedded-route/refund and Socket deposit-address lifecycle references.
- Distinguish signed Aave orders, route submission and actual destination settlement.

## 0.2.0 - 2026-09-27

- Add `uniswap-swap`: Quote Uniswap swaps, inspect Permit2 and reconcile AMM or order execution.
- Add `lifi-cross-chain`: Compare LI.FI quotes and reconcile destination delivery, partial fills and refunds.
- Add standalone read recipes, offline helper tests, worked outputs and protocol behavioral fixtures.


## 0.1.3 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.2 - 2026-09-07

Treat capital on another supported chain as deployable through a quoted bridge, add bridge fee accounting and bridge-verify-trade sequencing, and compare executable routes rather than preferred quote currencies.

## 0.1.1 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.0 - 2026-09-05

Initial independent routing pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
