---
name: galleon-vault-exit
description: "Use when checking how much could leave an ERC-4626 vault now, reconciling pending and ready ERC-7540 redemptions, or explaining the difference between withdraw and redeem limits. Read-only."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# Vault exit check

Answer how much of the exit someone has in mind fits today's limit, what would stay behind, and which read would settle an open question. This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign. A reading describes one block, so read again before calling an amount available now.

## Resolve the vault and the accounts

Resolve the chain, vault address, implementation, underlying asset, share token, owner and, for queued exits, the controller of the request. Keep token addresses and decimals separate. In an ordinary ERC-4626 vault the vault is the share token. For ERC-7575 and ERC-7540, read `share()` and use the returned token for balance and decimals. A zero balance at the vault address does not prove that separate shares are missing.

Identify how **redemption** works from the verified implementation and its documentation. A vault that takes deposits instantly can still pay out later. ERC-7540 redemption support answers true to `supportsInterface(0x620ee8e4)`; check ERC-165 and ERC-7575 support too. A false or failed answer does not prove ordinary ERC-4626 behavior. If this can't be settled, say what is missing before going further.

Use [contract reads](references/contract-reads.md) for the exact functions. Take every reading at one block number and hash. Know whose account each limit describes: the owner for instant exits, the controller for queued ones.

## Instant redemption

Read `asset()`, share and asset decimals, `balanceOf(owner)`, `maxWithdraw(owner)` and `maxRedeem(owner)`. Read total assets, supply, pause state, fees and strategy liquidity when they help explain the limit. Total assets or a token balance alone cannot stand in for the owner's limit.

`max*` is a limit only when the vault works one out. Known exceptions: Morpho Vault V2 returns 0 for every account; Symbiotic Core V2 returns the holder's full balance even when nothing can be withdrawn; Ethena sUSDe returns the full balance while a nonzero cooldown makes `withdraw` and `redeem` fail. For these, record the limit as unread, never as 0, and read the protocol's own liquidity or gate functions. If those don't settle it, leave the answer open.

- For an amount of assets, compare it with `maxWithdraw`, then read `previewWithdraw` for the amount that fits and compare the shares it needs with the shares owned.
- For a number of shares, compare it with `maxRedeem` and the balance, then read `previewRedeem` for the number that fits.
- When only part fits, read a preview for exactly that part. Never scale down a full-size preview, because fees and rounding may not be proportional.

Previews include exit fees but ignore withdrawal limits. `convertToAssets` is an idealized conversion, not what an exit pays. Leave a missing or failed preview unknown, keep the observed limit, and name the next read.

## Queued redemption

The controller of a request may differ from the original owner of the shares. Read `maxWithdraw(controller)` and `maxRedeem(controller)`. Take request IDs from receipts, events or the vault's own request list, then read `pendingRedeemRequest(requestId, controller)` and `claimableRedeemRequest(requestId, controller)`.

Keep three observations apart: **wallet shares**, **pending shares** and **ready shares**. Requested shares may already be held by the vault or burned, so the wallet balance does not cap what a controller is owed. Don't turn pending shares into promised assets, or assume a date or further yield. In queued vaults, redemption previews are meant to fail; that does not make the shares worthless.

A request is identified by chain, vault, controller and request ID. ID zero is an aggregate, so read it once rather than once per past transaction. Different nonzero IDs may be met at different rates and times. Say whether the list of requests is complete, partial or unknown. Limits for the whole controller can't be pinned on one request.

| Observation | What to tell the user |
| --- | --- |
| Positive controller limit | How much is ready, in the unit they asked about |
| Pending shares, zero limit | How many shares are waiting, and what the vault's documentation says about timing. A request made is not a payment |
| Nothing pending or ready | Check the request list, controller, receipts and balance before concluding that anything was collected |
| Request larger than the limit | What fits and what remains, in the original unit. Mention requests already waiting |
| Shares still in the wallet that were never requested | That they are outside the queue, and that asking for them would be a separate step |

## Optional written assessment

When exact arithmetic or repeated readings make the answer hard to follow, fill in the [assessment record](references/assessment.md) from readings at one block and apply its rules in order. Two synthetic records show the shape: a [queued example](examples/async-partial.json) and an [instant example](examples/sync-partial.json).

## Answer

Lead with the amount asked about, the part that fits and the rest, with units. Then give the chain, vault, asset and share token, whose account was read, the block number and hash, how complete the request list is, and the next read. Separate what was observed from what was estimated.

If the user says they have already left, check the receipt and events, the change in shares or request, and the balance that arrived. A request changing from pending to ready is not money received.

Sources checked 2026-10-10.
