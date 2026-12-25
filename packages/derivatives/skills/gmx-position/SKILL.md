---
name: gmx-position
description: "Use when reviewing a GMX perpetual position or order through SDK v2, including market capacity, fees, keeper execution and request-id reconciliation."
license: MIT
compatibility: "Read-only protocol APIs or RPC through existing configured tools. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.2.8"
---

# GMX position

Return a market/position risk view or reconcile one GMX order. An API relay acknowledgement, onchain order creation and keeper execution are separate stages.

## Read current market and account state

Collect chain, public account, market, side, collateral token, intended size and order type. Discover the precise market symbol/address through current `GmxApiSdk` reads in [recipes](references/reads.md). Keep spot-only markets, long/short collateral and market-token identities distinct. Use SDK v2 for new integration; SDK v1 is maintenance-only, not the preferred new implementation.

Read prices, market configuration, available trading capacity, current positions and orders. Confirm data age and JIT-aware capacity for the requested side/size. Measure collateral and margin with protocol math, retaining raw USD/token units. Include position fees, borrowing, signed funding, price impact, execution/keeper gas and any relay charges separately. A displayed leverage limit does not guarantee current capacity.

Also read the user's GMX Account, a balance on Arbitrum that the position, order and wallet reads leave out. A close pays into it, not the wallet, when the order or trade record shows a `srcChainId` other than 0. For each token, call `getUint(keccak256(abi.encode(keccak256(abi.encode("MULTICHAIN_BALANCE")), account, token)))` on the DataStore `0xFD70de6b91282D8017aA4E741e9Ae325CAb992d8`. The user withdraws it in the GMX app, where received funding also waits to be claimed.

Most commodity, stock and index markets, such as GOLD, WTIOIL and SPY, use stricter off-hours settings from their US market close until just after it reopens, and the API returns only the settings in force now. Fees rise, and GOLD, SILVER, WTIOIL and BRENTOIL positions are liquidated once the collateral left falls below 0.8% of position size instead of 0.5% (2026-12-25), so the liquidation price moves with no price change. For a position held past the close, also give the liquidation price at GMX's [off-hours figures](https://docs.gmx.io/docs/trading/tradfi-markets/).

## Bound the unsigned plan

For a proposed change show size delta, collateral delta, acceptable price, execution fee, trigger/limit conditions and expected remaining exposure. Read the acceptable price from the payload being signed, not from `estimates`, which can omit slippage (0.3% unless you send `slippage`, in basis points, 2026-12-25). The signed number is in contract price format: multiply it by 10^(index token decimals) for 30-decimal USD. TWAP, stop-loss and `tpsl` orders are signed with no price limit (`0` or a huge number), whatever `slippage` you send: tell the user. The API sets the limit on a `limit` or `stop-market` entry from the current price, not the trigger, so a stop entry cannot fill if its trigger is further away than `slippage`. Raise `slippage` until the signed limit is past the trigger by the slippage the user accepts. A `limit` entry can sign a price far worse than its trigger. Show the user the signed limit in both cases. Identify whether this is increase, reduce or collateral-only, and whether collateral/output swaps occur. SDK prepare/sign/submit stages are not all reads; stop at reviewed preparation for research. Resolve current order/relay schema and contract deployments before any authorized handoff; never copy example private keys.

## Track original identity

Record the API host that prepared the order, its `requestId`, any order key and transaction hashes. Use that host for submission and status checks. A peer can return `404` because it has no record of the request.

After a timeout, query `fetchOrderStatus({ requestId })` on the original host. Check the account’s orders, onchain events and current position before considering a replacement. If the outcome is unclear, report it as unresolved and stop. Do not resend the signed order or prepare another while the first could still execute.

Relay acceptance alone cannot confirm a fill. Reconcile keeper execution with the change in position size, collateral and fees. Report partial fills or missing evidence. A stop order can fail to execute.

## Worked result

Synthetic request to reduce a $10,000 long by $4,000 is accepted by relay, but the position still reads $10,000 and keeper status is pending. Report pending reduction and unchanged observed exposure. Only after execution events and a $6,000 remaining size agree can the reduction be called verified.

## Sources and limits

Order status guidance rechecked against the GMX API documentation on 2026-12-20. No account authorization, signing or financial action was tested. [Read recipes and current primary sources](references/reads.md) ship with this skill. Recheck supported deployments and schemas before a consequential handoff. Research adds no permission to trade, transfer, vote or change account authority.
