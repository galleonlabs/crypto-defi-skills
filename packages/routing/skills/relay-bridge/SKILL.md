---
name: relay-bridge
description: "Use when preparing a Relay quote or tracking a cross-chain request through source confirmation, destination execution, delay or refund."
license: MIT
compatibility: "Read-only protocol APIs or RPC through existing configured tools. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.7.0"
---

# Relay bridge

Produce a route comparison or reconcile a single Relay request. Start recovery from its request ID and source hash, not a replacement quote.

## Read a versioned quote

Collect source/destination chains, exact currency identities, raw input or output amount, user, recipient, trade type and the user's slippage limit. Send that limit as `slippageTolerance` in basis points: without it Relay allowed 2%, even from ETH to USDC (2026-12-25). Check the destination chain's own site for a closure notice: on 2026-12-25 Relay still listed Scroll and Eclipse as open, after both had announced they were closing. Use current `/quote/v3` in [reads](references/reads.md); `/quote`, `/quote/v2` and `/price` are deprecated and retire on 2027-02-23. `/quote/v3` requires a valid `x-api-key` from private configuration and answers 401 `UNAUTHORIZED_QUOTE` without one; respect the configured app limits. On 401/403 report missing access without changing account or payment scope.

Preserve top-level requestId and every step in order. A quote can require signatures, approvals and transactions on different chains; inspect each step's kind and exact payer before handoff. Step ids can repeat, so tell steps apart by position and kind. Verify returned amount bounds, route, `fees`, `originGas` and expected duration. Keep native gas additional to input separate from fees already included in output.

## Review every step

For transaction steps decode chainId, sender, target, value and data. For signature steps inspect typed domain, spender, amount, nonce and expiry. Verify the ultimate destination recipient rather than only the intermediate depositor. `recipient` defaults to `user`. If that is a contract wallet such as a Safe, read its code and owners on the destination chain: the same address there can be empty or belong to someone else. If the user has no wallet there and cannot create one at that address, ask for another recipient. Warn before sending to an exchange deposit address: if the exchange returns the funds, the request stays `success` with no automatic refund, and funds returned to Relay's router usually cannot be recovered. Funds returned to a solver address can be forwarded: contact Relay Support with the request ID and return hash. Deposit-address and permit flows have different lifecycle identities; use their current documented request checks instead of inventing a generic transaction.

Quote terms are not signing authority. Return the ordered unsigned steps, expiry and limits. If a changed amount or recipient alters the quote, rebuild the entire bound plan. Do not insert app fees or skip a failed prerequisite.

## Track delivery or refund

Query current status v3 with the same requestId. For a deposit address, `waiting` on the quote's requestId does not mean the deposit is missing: a requote or a later deposit can run under a new one. With the API key that made the quote, read `GET /requests/v3?depositAddress=<address>&includePendingRequests=true`. The ID in an onchain deposit event is an `orderId`; status v3 answers `unknown` for it. From only a transaction hash, get the requestId from the app that made the transfer or, with any key, from `GET /published-requests?depositTxHash=<hash>`, which lists finished requests only. Retain source hashes and destination/refund hashes separately. `waiting`, `depositing`, `pending`, `submitted`, `refund` and `failure` require different evidence; only `success` and `refund` are final, and `failure` can still move to `pending` or `refund` unless `refundFailReason` names a reason, in which case no automatic refund follows; destination submission is not final success. If `refundFailReason` names a reason (not `N/A` or null), the money may still be in Relay's contract. The depositor can check [relay.link/withdraw](https://relay.link/withdraw); a withdrawal is finished only when its last transaction confirms. For a deposit address, the depositor is the quote's `refundTo` or `recoveryAddress`, not the wallet that paid. If nothing is listed, contact Relay Support with the request ID. Read actual destination receipt and beneficiary token deltas against the accepted minimum.

For a refund identify chain, recipient, currency and net amount. A refunded source obligation is not payment at the destination. If the status endpoint is delayed or unknown, use original onchain evidence and a bounded next-check time; never repair uncertainty by another deposit.

## Worked result

Synthetic 1,000-USDC request has a source-confirmed deposit and Relay status `pending`; no destination hash exists. Report funds in transit, the same requestId and the missing destination stage. If a later 997-USDC refund reaches the origin owner, report refunded with 3-USDC cost, while the intended recipient remains unpaid.

## Sources and limits

Primary documentation and source reviewed 2026-12-13; no account authorization, signing or financial action was tested. [Read recipes and current primary sources](references/reads.md) ship with this skill. Recheck supported deployments and schemas before a consequential handoff. Research adds no permission to trade, transfer, vote or change account authority.
