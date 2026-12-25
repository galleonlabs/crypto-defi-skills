---
name: revert-position
description: "Use when inspecting a Revert-indexed LP position or requesting a liquidity action through Revert, including custody, approval links and request status."
license: MIT
compatibility: "Read-only protocol APIs or RPC through existing configured tools. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.8.4"
---

# Revert position

Return a position assessment, or one Revert approval request the user asked for. Revert is an optional provider; do not move a normal LP task into Revert custody without a user-selected reason.

## Connect with the least access

Revert's MCP requires OAuth 2.1 with consent signed by the user's wallet; an unauthenticated call returns 401. Ask for `account:read` only. `tx:prepare` is a separate permission that the user must choose. Without a connection, read the position by RPC or open it on revert.finance.

## Inspect the actual capability

Collect account, network, protocol and position identity. On a connected server discover the current schemas, call `get_protocol_capabilities` for the selected venue and `get_chain_status` for freshness. Then use `get_positions` for the account and `get_position_details` with that exact identity. Preserve pagination and observation age. A venue supported for reads may not support requests.

Revert treats `aero` as a protocol distinct from legacy `aerodrome` deployments. On Base, only `request_configure_auto_compound` and `request_configure_auto_staking` accept it; every other `request_*` tool rejects it, so other Aero actions are a website handoff, never a legacy plan.

Separate directly owned NFTs, gauge custody and Revert Lend collateral. Read principal, collectible fees, debt and owner independently. If this is only a PnL question, report available cash-flow coverage and indexed/chain differences; do not create a request as a diagnostic.

## Request only the action the user asked for

`request_*` tools, such as `request_create_position`, `request_increase_liquidity`, `request_withdraw_liquidity`, `request_move_range` and `request_collect_fees`, never return calldata. Each one queues a 15-minute approval on revert.finance and returns `approval_id`, `approval_url`, `intent_digest` and `expires_at`. That is a write to the provider, so do not call one during read-only research.

Before calling, settle network, protocol, position, amounts, slippage limits and any extra swap with the user. Range moves need canonical price orientation and usable ticks from the exact pool; `normalize_position_range` returns both. The owner is the connected wallet. `open_position_creator` and `open_position_action` return a prefilled website link instead; let the user choose between the two paths.

The user reviews and signs on Revert's page, not here. Token approvals are signed first and the page rebuilds the plan after each receipt, so the final transaction shown there is the one to compare with the agreed amounts, recipient and fees.

## Reconcile custody and outcome

Borrow, collateralize, leverage, automation and staking change permissions or risk. They are separate actions, not incidental prerequisites for ordinary liquidity research.

Opening `approval_url` proves nothing. Check the request with `get_request_status`: only `executed` with a `tx_hash` is done. Then verify the receipt, owner and custody, position amount, token deltas and debt onchain. `pending`, `rejected` and `expired` requests did not execute, but a token approval signed along the way may have; reconcile it before creating another request. On a stale indexer, absent capability or unsupported custody, identify the gap and keep the direct RPC or website route.

## Worked result

Synthetic increase: `request_increase_liquidity` returns approval A. The user signs a finite 500-USDC token approval, then leaves the page, and `get_request_status` later reports `expired`. Return `token approval confirmed; liquidity not increased`, with the allowance still open. Create request B only if the user still wants the increase. A failed indexer read cannot turn this into an empty position or permission to create another one.

## Sources and limits

Reviewed 2026-12-19 against Revert's served agent skill and unauthenticated responses; no account authorization, signing or financial action was tested. [Read recipes and current primary sources](references/reads.md) ship with this skill. Recheck supported deployments and schemas before a consequential handoff. Research adds no permission to trade, transfer or change account authority.
