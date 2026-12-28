---
name: galleon-morpho-market
description: "Use when evaluating a specific Morpho Blue market or Morpho vault allocation, oracle, LLTV, borrow liquidity or exit risk."
license: MIT
compatibility: "Read-only EVM RPC or official provider tools. No signer required."
metadata:
  version: "0.4.11"
  author: "Andrew Wilkinson and Galleon Labs"
  source: "https://github.com/galleonlabs/crypto-defi-skills"
---

# Morpho market diligence

Resolve the **chain plus market ID or vault address** before evaluating yield. Morpho Blue markets are permissionless. A listed market or curator brand is discovery evidence, not a risk endorsement.

## Identify the object

For a Blue market, read `idToMarketParams(id)` and record all five fields: loanToken, collateralToken, oracle, IRM and LLTV. Recompute the ID with the maintained SDK or the deployed market-ID library. Similar collateral tickers with different oracle, IRM or LLTV are different markets. Read code presence and token decimals on that chain.

For a vault, identify the implementation/version first. A legacy MetaMorpho V1 withdrawal queue is not the interface for Vault V2 adapters. Record asset, share decimals, curator/owner/guardian authority, fees, timelocks, caps and each allocation's downstream market identity. If version or adapter semantics are unknown, stop at a diligence report; do not fabricate a queue call.

## Market observations

Read `market(id)` and `position(id, account)` at a common block. Raw market totals can lag interest accrual; use the official accrual/share-conversion implementation for a current debt estimate. In particular, borrow shares are not loan-token units. Do not replace rounding and virtual-share offsets with a floating-point ratio.

Read the configured oracle's `price()` and its composition. Verify both token decimal conventions and the feed's freshness, fallback and manipulation assumptions. The Blue oracle price uses 1e36 scaling for raw collateral-to-loan conversion; token decimals are already embodied in that price. Applying token decimals twice can make the loan appear many orders of magnitude safer.

Calculate LTV against accrued debt and compare with the market's LLTV, then stress collateral price, loan price and interest. Read supply/borrow totals and identify immediately available liquidity. When the user's own loan or direct market deposit exceeds about 5% of that liquidity, also give the rate after it: isolated markets move a lot. Liquidation eligibility and profitable liquidation are different: oracle delay, liquidation incentive and collateral market depth matter.

## Vault decision

Return reward-free yield, incentive yield separately, top allocations, concentration, oracle dependencies, governance delay and an exit estimate. A Vault V2's APY can include donations, which may run out, even with rewards excluded; Morpho's MCP shows them as `apy_breakdown.surplus_boost_net_apy_excluding_rewards`. Count them as incentive yield. For legacy V1, inspect supply and withdrawal queues and downstream utilization; deposits and exits use different constraints. V1.0 lowers the share price when a loss is realized; V1.1 keeps the loss in `totalAssets()` and the price. On V1.1, subtract the value of shares held by `address(1)`, where losses are covered, from `lostAssets()`: anything left is missing, and the last holders to exit may go unpaid. `lostAssets()` updates only when someone next uses the vault. A Vault V2 holding a V1.1 vault hides the loss too. For V2, follow each adapter's documented withdrawal route and loss accounting. A vault's high total assets or unfilled deposit cap does not prove redeemability.

For a V1 (MetaMorpho) exit, pair share balance and `maxWithdraw`/`maxRedeem` with previews and same-state simulation. Vault V2 returns 0 from `maxDeposit`, `maxMint`, `maxWithdraw` and `maxRedeem` for every account by design, so a zero there says nothing about capacity. For V2, read the vault's idle assets and the liquidity behind `liquidityAdapter()`, check `canSendShares(owner)` and `canReceiveAssets(receiver)`, and simulate `redeem` or `withdraw` for the exact amount from the holder. If it reverts for lack of cash, simulate a forced exit before calling the money stuck: from the owner, one `multicall` of `forceDeallocate(adapter, data, assets, owner)` for the shortfall, one per market used, then `withdraw`. For a Blue market adapter, `data` is the ABI-encoded five market parameters and the market needs unborrowed cash; for a vault adapter, `data` is empty and that vault must be able to pay. Skip Midnight fixed-rate adapters, where the owner must pay cash in. Show the cost and leave shares to pay it: `forceDeallocatePenalty(adapter)`, up to 2% of the amount forced. The simulation decides.

Shared collateral across markets creates correlated exposure even when market IDs differ. Refuse to rank by headline APY when withdrawal liquidity or the relevant oracle cannot be read.

## Evidence and completion

Return the requested decision, exact deployment and chain, block/time, raw-unit observations, calculation assumptions, and the next missing read. Distinguish an indexed estimate, an onchain read, a simulated call and a confirmed transaction. Research ends with an actionable decision record; it does not require connecting a wallet.

For a requested write, prepare the complete unsigned sequence and simulate with the actual sender, amount, recipient and allowance state. Through Morpho's SDK or Action API, any Blue borrow or withdrawal, including a lender's, first needs `setAuthorization(bundle, true)`: a right over all the user's Blue positions on that chain, with no amount or expiry, until set to `false`. Tell the user this before they sign, and return `setAuthorization(bundle, false)` as the last step of the plan unless they ask to keep the right. A signed version's deadline limits the signature, not the right. Preserve authorization already supplied; research does not grant debt, spending or signing authority. Never request keys. After an authorized transaction, verify its receipt and the relevant balance or position change. On an ambiguous timeout, reconcile its hash and nonce before retrying.

Read [protocol references and worked record](references/recipe.md) only for the selected operation. Documentation checked 2026-12-19; refresh deployments and current parameters at use time.
