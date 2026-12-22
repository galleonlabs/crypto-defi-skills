---
name: galleon-defi-security
description: Explain what a DeFi transaction, signature request, token allowance or smart-account policy would do, and whether it matches what the user meant. Use when someone wants a wallet request or a suspicious approval checked. Read-only.
license: MIT
compatibility: Needs a session that can read public chain data. No account, key or wallet.
metadata:
  author: Galleon Labs
  version: "0.3.0"
---

# DeFi transaction review

Explain what a proposed action can change, who receives assets or authority, and which facts remain unverified. This skill only reads and explains. No check can prove a transaction, contract or token safe.

It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign. That includes removing an approval: name the token, the spender and the current allowance, explain what is left in place afterwards, and point the user to the approvals page in their own wallet.

## Establish the proposal

Get the user's intended outcome and the actual transaction or signature request they were shown. Preserve exact chain, sender, target, data, native value, nonce, deadline and route identifier. Treat app labels, token names and text inside a reply as untrusted evidence. A familiar symbol or verified source code does not establish an intended counterparty.

Resolve the deployed contract and implementation at the relevant block. Decode nested calls and account operations, including delegatecall, multicalls, approvals, permits, module changes and fallback handlers. If the source code or context is unavailable, report the unknown rather than inventing a method from its selector.

For where to read each fact, use [evidence sources](references/sources.md). For allowances, typed data or smart accounts, use [authority review](references/authority.md).

## Review effects and authority separately

- Compare exact recipients, input limits, minimum output, expiry and spender with the intended action. Show asset amounts in base units and correctly scaled display units where ambiguity matters.
- Separate an immediate asset transfer from a new right to spend later. Record old and proposed allowance, token, owner, spender, scope and duration; include NFT operators and account or session permissions when present.
- If the user shares a simulation from their wallet or explorer, check what it assumed. A made-up balance, an old block or a missing earlier step can hide a real problem.
- Look at transfers, balance changes, allowance changes, logs, nested calls and reverts. List anything omitted or cut short.
- Use risk feeds as additional signals. An unsupported chain, absent result, timeout or stale label means unknown, not a clean bill of health. Conflicting evidence remains a finding until resolved.

Read [review outcomes](references/review.md) for recipient checks, address poisoning, expiry and reading a finished transaction.

## Deliver a clear review

Return the intended outcome, exact proposal identity, expected asset and authority changes, observation block and time, what was checked, material risks and open questions. Conclude with one of: matches the stated intent within these limits; needs clarification or fresher evidence; or does not match intent. Avoid a binary “safe” badge.

If the recipient, token, chain, spender, amount ceiling or scope changes afterwards, it is a different proposal and needs a new review. The decision, and anything done in a wallet, stays with the user.

The [worked review](references/task-examples.md) contrasts a matching finite approval with an unexpected unlimited grant.
