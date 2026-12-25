# Intent and user preferences

Use the user's existing configuration when supplied. No particular strategy, model,
provider, storage format, horizon, leverage, or risk appetite is required by this pack.
A preference guides preparation; it is not signing authority.

## Reuse context without inventing defaults

Keep a compact working record: source and revision of user preferences, network,
account scope, permitted markets, objective, horizon, risk per trade, total exposure
and daily loss limits, leverage/margin preferences, slippage limits, and reporting
format. Record only supplied or verified values; missing fields remain unknown.
Keep it in the conversation or a user-selected local artifact. Persistent storage
is optional; never require an account with a particular provider.

Apply an explicit task correction to the relevant field and preserve the rest.
Show which material limits changed. Revalidate affected tickets and approvals.
Do not convert "aggressive", "small", "usual", or "best" into numerical spending
or leverage authority. Ask once for the material missing amount or limit while
finishing identity and market reads. Research can compare labeled scenarios before
those choices exist.

## Intake by action

| Action | Inputs and checks beyond network/account/market | Do not demand |
| --- | --- | --- |
| Entry or exposure increase | Side, order type, price bound, risk and aggregate limits, stop/invalidation, stressed fills, fees, leverage/margin, horizon and resulting protection | A provider subscription when equivalent tools are already available |
| Reduce or close | Verified current side/size, requested fraction or quantity, reduce-only (perps), worst exit price/slippage, fees, remainder protection and open-order interaction | A new entry signal or an invented risk-per-trade percentage |
| Cancel | Exact live order ID/client ID and scope, whether it is protective or a parent, remaining exposure/protection and race with fills | Entry price, new notional, or a new stop-distance sizing calculation |
| Modify or replace protection | Exact existing order, requested changed fields, current position, post-change risk, and replacement sequence | Rebuilding unrelated strategy settings |
| Leverage or isolated margin | Current mode/value, exact requested mode/value or signed margin delta, balance and liquidation effect, aggregate risk | A fictitious entry order or order client ID for a non-order action |
| TWAP | Total quantity, side, minutes, randomize flag, reduce-only, exposure limits and protection of partial fills | Assumed cancellation semantics, guaranteed average price, a client order ID, a limit price, or the app's trigger and max/min price options, none of which the `twapOrder` action carries |
| Trailing stop | Side, size, reduce-only, retracement as percent or price distance, optional activation price, remaining protection | A client order ID or limit price, which `trailingStop` does not carry |
| Scale | Price range, leg count, per-leg size and price, total exposure, per-leg client IDs | One averaged price standing in for the legs |
| Nonce invalidation (`noop`) | Signer and the exact pending nonce to consume, and the unknown action it ends | A replacement order in the same ticket |
| Send, transfer or withdrawal | User-supplied amount, token, source and destination balance or DEX, recipient, network, fee, and signer. `usdSend`, `spotSend` and `sendAsset` stay on Hyperliquid; `withdraw3` pays out on Arbitrum | A trade thesis or risk percentage |
| Vault, staking, backstop or sub-account move | User-supplied vault, validator, DEX or sub-account, amount and unit, lock-up or queue, and signer | Yield forecasts presented as facts |
| Outcome split, merge or negate | Outcome and question IDs from `outcomeMeta`, amount or approved max, resulting side balances | A price view |
| API wallet, builder fee, account mode, multi-sig, referrer | Exact address or value supplied by the user, effect on existing agents, approvals, balances and action caps, and the master-wallet signer | Discovered addresses or a default mode |
| Deployer or validator action | Variant, every documented field, role evidence, gas or staking requirement, and network (several are testnet-only) | Copied example payloads |

An exit cannot reverse the position. A cancel that removes the only protective
stop is materially different from canceling a resting entry. Surface the difference
and keep the resulting protection check; fewer intake fields does not waive it.

Fund-moving and authority-changing tickets name the signer the action requires.
Many need the account owner's wallet rather than an API wallet; say so in the
ticket so execution does not stall on a missing signer.

## First useful answer

Lead with the chosen action, proposed effect, largest constraint, and readiness.
Attach the full ticket only to the extent needed for inspection or machine handoff.
For a hypothetical calculation, show supplied numbers, arithmetic and missing live
preflight fields, without creating an executable ticket or asking for approval.

Example: "Cancel order 123 on the supplied account. Current reads show it is an
unfilled entry, not protection. The existing position and stop remain unchanged.
Unsigned draft; final freshness, expiry and execution approval are still required."

If a required field is not applicable, say why rather than populating zero or a
made-up value. Preserve the complete action, identity, recovery and expiry evidence.
