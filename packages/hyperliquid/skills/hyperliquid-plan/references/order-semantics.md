# Order semantics

Verify every field against current official docs and SDK types.

## Identity and precision

- Default perps use their index in `meta.universe`.
- Spot uses `10000 + spotInfo["index"]` from `spotMeta`. That field is not the array position and is not the token index. Size precision comes from the base token.
- HIP-3 uses its DEX index and that DEX's metadata. Use the official asset-ID formula and verify the resulting coin mapping. Prices use perp decimal limits.
- Outcomes use `100000000 + 10 * outcome + side` from `outcomeMeta`; the coin is `#` plus that encoding.
- Mainnet and testnet identities differ.
- Price obeys the current significant-figure and decimal rules. Size rounds down to `szDecimals`.

Keep wire values as decimal strings. Reject scientific notation, negative zero, and unintended trailing precision.

## Order types

- `Gtc` may rest until fill or cancel.
- `Ioc` fills inside its limit and cancels the remainder.
- `Alo` must add liquidity and is rejected if it would cross.
- A market-style order is an `Ioc` with a user-approved worst price.
- A trigger separates `triggerPx` from execution price `p`. Mark price triggers it.
- Perp exit and protection orders are reduce-only.
- TP/SL market orders fill with up to 10% slippage; a limit bounds it, but if the price jumps past the limit the order rests unfilled and the position stays open.
- A trailing stop is a separate `trailingStop` action: `asset`, `isBuy`, `sz`, `reduceOnly`, `retracement` as `{"pct": "1.5%"}` or `{"px": "..."}`, and `activationPx` or null. It follows the best mark after activation, is perps only, and carries no client order ID or limit price; reconcile it by the returned order ID.
- A scale order is one `order` action with a leg per price, each with its own client order ID.
- A TWAP is `twapOrder` with asset, side, size, reduce-only, minutes and randomize flag. Docs allow 5 minutes to 7 days, a $100 minimum and 3% slippage per slice. It returns a `twapId`; `twapCancel` takes the asset and that ID.
- Outcome orders trade on the merged Yes/No book; buying one side at `p` equals selling the other at `1 - p`.

## Grouping

- `na` creates independent orders.
- `normalTpsl` ties TP/SL children to an entry.
- `positionTpsl` ties protection to the resulting position when supported by the chosen construction.
- `{"p": rate}` buys write priority at `rate / 1e8` of notional, paid from undelegated staking balance. Only for non-outcome orders that are all IOC or all non-reduce-only ALO.

An optional builder `{"b", "f", "s"}` charges `f` tenths of a basis point and may split it among up to 5 sub-builders. It needs a prior main-wallet approval covering the fee.

Do not assume children protect a partial IOC fill. Plan an immediate standalone reduce-only stop for any exposed remainder.

Fixed-size triggers do not resize when a position changes. Replace protection by placing and verifying the new trigger before canceling the old one.

## Identity and lifetime

Assign each leg a unique `0x` plus 32 hex-character client order ID. Persist it before submission. Use `expiresAfter` when supported and include it in the signed intent. User-signed actions do not all support expiry.

The plan states response classes and reconciliation reads:

- top-level action rejection
- per-order error
- resting with order ID
- filled with size, average price, and order ID
- waiting for trigger or parent fill
- partial fill
- unknown response after send

## Modification and cancellation

A resting-limit modification is a new order state with a new exchange order ID and client order ID. Do not treat trigger replacement as an atomic modify. The always-place flag places the new order even if the cancel fails; without it the new order must be ALO or non-executable GTC. Cancel by client order ID when available; otherwise use the exchange order ID read from current state. The fast-cancel flag rejects trigger orders. Omit either flag when false.

Scheduled cancel affects all open orders in scope, including protective triggers. It must be at least 5 seconds ahead and fires at most 10 times per UTC day. Never describe it as position-aware protection.

## Non-order actions

Take fields and units from the current [exchange endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/exchange-endpoint) and SDK. Watch the encodings: `ntli` is an integer with 6 decimals; vault and sub-account USDC amounts are integers in 1e-6 USDC per the SDK examples; staking amounts are wei from token decimals; transfer amounts are decimal strings; builder approval is a percent string; tokens are `name:tokenId`; the default perp DEX is `""` and spot is `"spot"`. User-signed actions carry `hyperliquidChain`, `signatureChainId` and a nonce or `time` equal to the request nonce, and do not accept `expiresAfter`.

The ticket's expected result names the read that proves it: a ledger entry with the signed nonce, a balance, `userRole`, `userAbstraction`, `maxBuilderFee`, `subAccounts`, `delegations`, `userVaultEquities`, `outcomeMeta`, or the deployer metadata the action changes.
