---
name: galleon-euler-earn
description: "Use when reviewing an EulerEarn vault: its strategies, curator, fees, share value, or how much its withdrawal queue could pay today. Not for Euler's lending vaults or for making a deposit. Read-only."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# EulerEarn vault review

This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

## Resolve the vault

Identify the chain, vault, holder, underlying asset, and the amount and unit in question. Euler's public data at `https://v3.euler.finance/v3/earn/vaults?chainId={chainId}` lists EulerEarn vaults, and `https://v3.euler.finance/v3/earn/vaults/{chainId}/{address}` describes one. `vaultType` should say `earn`; `evk` is an Euler lending vault and works differently. If the vault isn't listed, say so rather than guessing which kind it is.

## Read strategies and liquidity

The public data gives total assets and shares, `availableAssets`, `lostAssets`, rates over 7, 30 and 90 days, and each strategy's allocation, with a `snapshotTimestamp`. It can lag behind the chain, so confirm the figures that decide the answer on the contract:

| Function | Tells you |
| --- | --- |
| `asset()`, `decimals()`, `balanceOf(owner)` | The underlying token, share units and the holder's shares |
| `convertToAssets(shares)`, `maxWithdraw(owner)`, `maxRedeem(owner)` | Accounting value and the holder's limits |
| `withdrawQueueLength()`, `withdrawQueue(index)` | The strategies a withdrawal draws from, in order |
| `fee()`, `lostAssets()` | The performance fee and losses not yet covered |
| `owner()`, `curator()`, `guardian()`, `timelock()` | Who can change the vault, and the delay in seconds |

Token and share decimals can differ. A listing or a curator's name does not establish liquidity or safety.

## Answer the question

1. Convert the holder's shares to assets at one block. Shares, the assets behind them and the strategies' allocations are one holding seen three ways.
2. Compare the amount with the holder's limit and with what each strategy in the queue could return. Keep total allocation separate from available cash.
3. Attribute yield and losses to strategies, fees and the period observed. Incentives go on their own line, and a displayed APY is not a fixed future return.
4. Say whether the allocation is concentrated and whether a change to the vault's settings is waiting on its timelock.

## Worked decision

Synthetic figures. 1,000 shares convert to 1,100 units of the asset. Two strategies hold 700 and 400, but the holder's limit is 300. Of a 500-unit exit, 300 is supported and 200 is not. The accounting value of 1,100 does not mean every strategy could return its share now. A curator's proposed change doesn't raise the limit until it takes effect.

If the public data and the contract disagree about the asset, stop and settle which vault this is. If the liquidity figure is old, keep it as context and read the current limit.

## Completion

Return the vault and its type, block, shares, accounting value, strategies and queue, current limit, fees, who can change it, and an answer to the question. If the user says they have already left, check the receipt, the change in shares and the asset that arrived; a position missing from an indexer is not enough.

[Documentation behind this skill](references/sources.md). Reads tried on 2026-12-22. Read live values each time.
