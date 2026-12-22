---
name: galleon-prediction-market-resolution
description: Explain a Polymarket result, a disputed resolution, what each share pays, or whether a payout actually reached a wallet. Use when a market has closed or resolved. Read-only.
license: MIT
compatibility: Needs a session that can read public web and chain data. No account, key or wallet.
metadata:
  author: Galleon Labs
  version: "0.2.0"
---

# Reconcile prediction resolution

Separate the event outcome, oracle decision, recorded payout, redemption and received collateral. A closed market or displayed winning outcome is insufficient evidence of payment.

## Decision loop

1. Resolve market ID, condition ID, version, outcome identifier and owner address. Confirm CTF `v1` versus PositionManager `v2`, chain, deployed ledger, collateral and proxy/funder ownership. Field presence alone is not a reliable version discriminator. Use [the official ledger references](references/settlement.md).
2. Read the complete rules and resolution source. For UMA, distinguish proposed, challenged, escalated and finalized. Read the actual request and its bond and challenge period from current state. For Chainlink TWAP, compare the specified feed and lookback at the start/end; do not substitute a spot or unrelated oracle price. Recheck additional context and ties.
3. Verify finalized payout on the correct ledger at a recorded block. For CTF, read denominator and outcome numerators; zero denominator means unresolved. For V2, use current PositionManager resolution/payout reads and version-specific events. Do not transplant CTF reads to V2 or infer full payout from a binary label. Split payouts can exist; negative-risk rules differ.
4. Read the holder's canonical balance and any pending redemption state. Calculate entitlement from the verified outcome fraction and actual holdings, identifying fee/rounding/collateral units. A claimable amount is not received collateral; do not double-count a redeemed token and its released backing.
5. If a redemption hash or receipt was supplied, verify chain, success, canonical block/finality, ledger burn and collateral recipient/balance change. Redemption can also happen automatically, so look for that before saying a payout is still waiting. Index ERC-1155 transfers once, using lifecycle events as context rather than another balance change.
6. Report resolved/unresolved/disputed, payout fraction, claimable/paid/unknown and evidence identifiers. If someone isn't sure an earlier redemption went through, look up its hash and the wallet's balance. This skill never proposes or disputes an outcome, redeems anything or moves money.

## Worked decision

A market is closed and Yes displays 1.00, but the oracle has a disputed proposal and no finalized denominator. Report unresolved/disputed, with no verified claimable or received payout. In a separate finalized 50/50 market, 20 Yes shares give a gross entitlement of 10 collateral units before contract-specific rounding. A later successful redemption receipt still needs the actual recipient's collateral delta before describing it as paid.

## Completion

Provide the versioned identity, oracle stage, recorded payout, owner balance, existing redemption identifiers, final receipt and balance evidence, or exactly what is missing. A status flag, a proposal or an accepted request is not proof of payment.
