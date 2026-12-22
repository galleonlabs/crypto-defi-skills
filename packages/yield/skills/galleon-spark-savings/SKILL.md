---
name: galleon-spark-savings
description: "Use when reviewing sUSDS or Spark Savings Vaults V2 shares, the cash a vault has idle, or how a large exit by request works. Not for SparkLend borrowing. Read-only."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# Spark and Sky savings review

This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

## Identify the savings product

Resolve the chain, vault or token, underlying asset, holder, and the assets or shares in question. Mainnet sUSDS, the Spark V2 vaults (spUSDC, spUSDT), tokens on other chains and SparkLend's spTokens are different products, and a similar symbol does not mean a token can be redeemed on that chain.

Two closures matter. Spark ended Savings on Optimism and Unichain on 2026-11-23: deposits are off and USDC can no longer be withdrawn there, so its [deprecation guide](https://docs.spark.finance/products/spark-savings/guides/op-unichain-withdrawal) describes converting sUSDC to sUSDS and moving it to Ethereum. Avalanche spUSDC is also closed to deposits and earns 0%, but direct exits still work there up to the vault's idle USDC.

Read `asset()`, decimals, `balanceOf(owner)`, `totalAssets()`, `totalSupply()`, `convertToAssets(shares)`, the holder's limits and the asset the vault actually holds. For Spark V2 also read the rate, `vsr`, and the current share value. Accounting growth continues while money is at work outside the vault, so it does not show available cash.

## Work out the exit

1. Compare the amount with the vault's idle cash and the holder's limit. Spark V2 previews can fail when cash is short. Use `convertToAssets` for the accounting value and the idle balance for what could leave; a failed preview doesn't mean the shares are worthless.
2. If a stablecoin conversion is part of the route, read its current assets, fees and limits. Don't assume that every route is free or exactly 1:1.
3. If the amount is more than the idle cash, check whether Savings Vault Intents covers this vault and network. `vaultConfig(vault)` on the intents contract gives `minIntentAssets` and `maxIntentAssets`, and a request outside them fails. On 2026-12-19 the Ethereum minimum was 5,000,000 USDC, USDT or PYUSD and 1,250 ETH; on X Layer it was 1,000,000. Below the minimum, only the idle cash can leave until more returns.
4. A request has shares, a deadline and conditions, and it is met in full or not at all. The latest request for a holder and vault replaces the earlier one, without a cancellation event. It is not a reserved payout.

## Worked decision

Synthetic figures. Shares convert to 20,000 USDC, but the vault can pay 6,000 now. Of a 10,000 exit, 6,000 is supported and 4,000 is not. A request for 4,000 is far below the minimum, so the rest waits for idle cash; don't promise when. Above the minimum, a request covers its whole amount, is never filled in part, and has no guaranteed completion time. If a later request replaces it, the earlier deadline no longer matters.

If a token on another chain can't be redeemed there, say which route its own documentation gives and that each leg completes separately.

## Answer

Return the product, chain and block, share value, idle cash and limits, the rate and when it was read, conversion costs and the latest request. The savings rate varies and isn't a fixed return. If the user says they have already left, check the receipt or the request's outcome and the balance that arrived.

[Documentation behind this skill](references/sources.md). Checked 2026-12-19. Read live values each time.
