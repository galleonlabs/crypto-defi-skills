---
name: galleon-yearn-vault
description: "Use when reviewing a Yearn V2 or V3 vault: its share value, strategies, fees, withdrawal queue, or how much could leave with no loss. Read-only."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# Yearn vault review

This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

## Resolve the vault version

Identify the chain, vault, underlying asset, holder, and the amount and unit in question. Yearn's public data answers a plain GET without an account:

| Question | Address |
| --- | --- |
| Which Yearn vaults are there? | `https://kong.yearn.fi/api/rest/list/vaults/{chainId}?origin=yearn` |
| What does one vault hold now? | `https://kong.yearn.fi/api/rest/snapshot/{chainId}/{address}` |

Keep `origin=yearn`, because other protocols' vaults are recorded too. The mainnet list is long (618 vaults on 2026-12-22, 271 of them active), so filter it by asset, and leave out rows where `isRetired` or `isHidden` is true unless the user holds one. A snapshot gives `apiVersion`, `totalAssets`, `totalIdle`, `totalDebt`, fees in basis points, rates as fractions, each strategy in `composition`, and `get_default_queue`. Amounts are in base units. Every figure has its own `blockTime`: rates are usually an hour old, while the dollar value can be more than a day old.

Confirm `apiVersion()` and the figures that decide the answer on the contract. V2 vaults, V3 multi-strategy vaults and standalone TokenizedStrategy contracts behave differently; a single-strategy vault may have no `totalIdle()` or queue. A rise in share price is not the same as cash that could leave today.

## Review the position

1. Keep assets and shares separate. For a V3 exit, `maxWithdraw(owner, max_loss, strategies)` and `maxRedeem(owner, max_loss, strategies)` give the holder's limit at a chosen loss, in basis points. Read them with a loss of 0 and an empty strategy list to see how much could leave without a loss.
2. Compare idle assets with strategy debt. Total assets include money strategies are using, so they don't show what is available. `get_default_queue()` gives the order strategies are drawn from; another order can change the answer.
3. State the loss setting behind every figure. In V3, `withdraw` accepts no loss by default, while `redeem` accepts any realized loss. A zero-loss question can't be answered from the plain `maxRedeem(owner)`.
4. `previewRedeem` takes no loss setting, so it can show more than an exit would return.
5. When comparing rates, separate base yield, rewards, fees and the effect of profit unlocking. Give the period observed, and don't present one harvest as a yearly rate.

## Worked decision

Synthetic figures. 1,000 shares convert to 1,050 USDC of accounting value. With a loss setting of 0, the holder's limit is 800 USDC, so a 1,000 USDC exit isn't fully supported. Accepting up to 1% loss would raise the limit, but `previewRedeem` still shows 1,050 because it ignores losses. Present these as different terms, answer the zero-loss question the user asked, and don't assume they would accept a loss. Shares and the assets behind them are one holding, not two.

If the public data lags or a strategy's liquidity changes, read the contract again and drop the earlier figure. If a queue leaves out strategies that have cash, explain the mismatch rather than saying that the vault is empty.

## Answer

Return the version and address, block, shares and assets, limits, strategies and queue, the loss setting used, fees, and an answer to the question asked. If the user says they have already left, check the receipt, the shares burned and the asset that arrived.

[Documentation behind this skill](references/sources.md). Checked 2026-12-19, with the reads above tried again on 2026-12-22. Read live values each time.
