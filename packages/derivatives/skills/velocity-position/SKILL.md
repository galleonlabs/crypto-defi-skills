---
name: velocity-position
description: "Use when closing a position or withdrawing from Velocity Exchange, which shuts on 31 December 2026, checking what it returned afterwards, or finding what an old Drift account can still claim. Also use it to refuse a new position or deposit there."
license: MIT
compatibility: "Read-only protocol APIs or RPC through existing configured tools. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.2.8"
---

# Velocity position

**Velocity is closing: exit only.** Never plan a deposit, borrow or new position. Users can reduce, repay and withdraw until the app closes at 00:00 UTC on 31 December 2026 (the end of 30 December). A large withdrawal can be refused until the market's 24-hour limit frees up, so start early. From 1 to 7 January 2027 Velocity closes open positions at the exchange's price, takes borrows out of collateral and sends the rest to the wallet that owns each account. Velocity insurance fund stakes take 13 days to unstake; any left are returned to the wallet too. The owner signs nothing, and there is no claim site. After 7 January, look for the payment in that wallet; if it is missing, use Velocity's Discord. [Closure notice](https://velocity.exchange/blog/velocity-perpetuals-exchange-orderly-wind-down) · [FAQ](https://velocity.exchange/blog/velocity-wind-down-faq)

Return a deployment-specific Velocity position assessment. Official migration guidance says the original Drift program is paused; Velocity has a new program, new account layouts and no transferred onchain state. A legacy Drift address is not a Velocity balance.

## Verify program and source generation

Collect cluster, RPC, public owner/subaccount and market. Resolve the current Velocity program ID and SDK version from official deployment/source records, then verify the onchain account owner. Use `@velocity-exchange/sdk` with its matching account layout. Do not decode a Velocity account with archived Drift types because a discriminator happens to match.

Verify the mint on spot market 0 against the chosen cluster’s SDK configuration before labeling quote amounts. Velocity mainnet uses USDT, devnet uses dUSDT and legacy Drift mainnet used USDC. A mismatch or missing mint leaves collateral and settlement units unresolved.

An old Drift account is history, not exposure. Its positions were settled at the 1 April 2026 snapshot and nothing moved to Velocity. Two claims remain at https://dfx.drift.trade, using the wallet that controlled the account that day. The claim for Drift insurance fund deposits closes at 00:00 UTC on 1 July 2027; unclaimed ones go to the recovery pool. DFX recovery tokens close at 00:00 UTC on 1 January 2028; unclaimed ones are burned. Redeeming DFX is final. Both claims release Drift from legal claims and ask the claimant to confirm they are not a US person, so have the user read the terms first. Do not create or fund a new account.

## Read fresh subscriptions and risk

Use the existing read client or version-matched account decoding in [reads](references/reads.md). SDK `subscribe()` can return false; check it explicitly. Record slot, market/oracle freshness and subscription health, then read positions, collateral, orders and margin with official SDK math. A connected RPC with a failed subscription is not current market evidence.

Keep BN integer precision for quote, base, price and funding calculations; convert only for display. Separate oracle price, vAMM bid/ask and order-book depth. Evaluate stale oracle, open-order margin, funding, liquidation and reduce-only behavior under the deployed program's actual limits.

## Return and reconcile

An unsigned plan can only be an exit: name program, subaccount, market index, side, base amount, limit, reduce-only set to true, fees and margin before and after. SDK methods such as `placePerpOrder` send transactions; do not invoke them as read checks. Current delegate/Swift permissions must be inspected rather than assumed harmless.

For an existing signature inspect confirmation, transaction errors, fills and resulting position/orders. An accepted order can be resting. On timeout query the original signature and account before another send. Close subscriptions when the bounded read finishes; do not leave a polling service running.

## Worked result

Synthetic legacy Drift account still shows 5 SOL, and the owner has no Velocity account. Report no current exposure, because the position was settled at the 1 April 2026 snapshot. Do not hedge it. Name the two claims and their deadlines. If a new-program subscription returns false, report failed data readiness, not zero positions or permission to initialize a wallet.

## Sources and limits

Primary documentation and source reviewed 2026-12-25; no account authorization, signing or financial action was tested. [Read recipes and current primary sources](references/reads.md) ship with this skill. Recheck supported deployments and schemas before a consequential handoff. Research adds no permission to trade, transfer, vote or change account authority.
