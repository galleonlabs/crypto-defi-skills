# Order safety

## Construction

Use a maintained SDK for signing and current official types for payloads. Keep signing outside the skill and repository. Preserve numeric wire fields as decimal strings.

- `Gtc`: may rest.
- `Alo`: must rest or reject.
- `Ioc`: fills inside the approved limit and cancels the remainder.
- Trigger: mark-price condition plus a separate executable limit.
- Perp close, stop, and take-profit: reduce-only. Market-style TP/SL fill with up to 10% slippage per the [TP/SL docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/take-profit-and-stop-loss-orders-tp-sl); a limit bounds it, but if the price jumps past the limit the order rests unfilled and the position stays open.
- Scale: one `order` action with one leg per price level, each with its own client order ID. Legs can partly succeed; inspect every status.
- Trailing stop: the separate `trailingStop` action. It is a market order once the mark retraces by `retracement` from its best level after `activationPx`. It carries no client order ID or limit price, so persist the action digest and reconcile by the returned `oid`.
- TWAP: `twapOrder` slices allow up to 3% slippage each and carry no limit price. Reconcile by `twapId`.
- Outcomes: orders use the outcome asset ID; buying one side equals selling the other at `1 - p` on the merged book.
- Priority: a `{"p": rate}` grouping pays from the undelegated staking balance and is allowed only for non-outcome orders that are all IOC or all non-reduce-only ALO. It replaces TP/SL grouping.

Never change time in force or widen a price bound after approval.

## Order identity

Persist a unique client order ID for every leg before sending. Record the request digest, signer address, user account, network, nonce, and `expiresAfter` without recording a key or signature material that creates replay risk.

## Modify and cancel flags

`modify` and `batchModify` place the new order only if the cancel succeeds unless the always-place flag `a` is true. Without it, the new order must be ALO or a non-executable GTC. Cancel's fast flag `f` rejects trigger orders. Both flags are omitted when false, and appear only when the ticket shows them.

## Grouped protection

Grouped entry children do not make every partial state safe. After any partial IOC or parent cancellation, read fills and current detailed orders. Place a separately approved stop for exposed size if no valid child rests.

Fixed-size protection becomes stale after an add or reduce. Replacement order:

1. Read live position size.
2. Place new reduce-only trigger.
3. Prove the new trigger is resting and correctly sized.
4. Cancel the old trigger.
5. Prove the old trigger is absent.

## Close

Read size seconds before submission. Send a reduce-only IOC inside the approved bound. Re-read the position:

- Flat: identify orphaned protection and cancel it through its own authorized step.
- Smaller: preserve position-tied protection or resize fixed protection before any cancel.
- Unchanged or larger: incident. Do not resend.

## Scheduled cancel

Use only when the user explicitly approved its scope and time. It cancels protective triggers as well as maker orders. If it fires with exposure open, the account is unprotected.
