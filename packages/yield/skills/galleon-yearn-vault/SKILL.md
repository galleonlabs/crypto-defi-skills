---
name: galleon-yearn-vault
description: "Use when reviewing a Yearn V2 or V3 vault, strategy allocation, share value, withdrawal queue or explicit loss tolerance before an entry or exit."
license: MIT
compatibility: "Official read APIs, SDKs or chain RPC; provider access stays in the user's environment. No signer required for research."
metadata:
  version: "0.4.8"
  author: "Andrew Wilkinson and Galleon Labs"
  source: "https://github.com/galleonlabs/crypto-defi-skills"
---

# Yearn vault deposit and exit review

## Resolve vault version

Identify chain, vault, underlying asset, owner, amount/unit and requested outcome. Use Yearn's official Kong GraphQL service at `https://kong.yearn.fi/api/gql` for discovery. Introspection is switched off, so take field names from `packages/web/app/api/gql/typeDefs` in [yearn/kong](https://github.com/yearn/kong) rather than inventing them. Filter `vaults` with `yearn: true`, because unfiltered results include other protocols' vaults, and pass `limit` and `offset`: the default is 100 rows, and mainnet alone had 618 on 2026-12-19. Confirm onchain `apiVersion()` and verified implementation; V2 vaults, V3 multi-strategy vaults and standalone TokenizedStrategy contracts differ. The eight Ethereum vaults named Katana Pre-Deposit are spent receipts, though Kong still values them at about $140M and their share price still reads 1. The deposits were paid out as Yearn vault shares on Katana between 30 June and 27 August 2025, nearly always to the same address, though a contract's share may have gone elsewhere. Do not count the receipts or wait for liquidity; read that address on Katana.

For the selected implementation read asset, decimals, owner share balance, total assets/supply, idle assets, strategy debt/allocation, fees/accountant, profit unlocking, shutdown and deposit/withdrawal limits. Staked shares are missing from the owner's balance and `maxRedeem`: ask Kong for the vault's `staking { address source }` and read `balanceOf(owner)` at that address. Unstake first, with `redeem(shares, receiver, owner)` where `source` is `VeYFI` and `withdraw(shares)` elsewhere; both return vault shares. Kong lists no staking for yBOLD: also read Staked yBOLD, `0x23346B04a7f55b8760E5860AA5A77383D63491cD`, a vault of its own whose `redeem(shares, receiver, owner)` returns yBOLD. Use version-matched standard conversions/previews and strategy queue reads. A share-price increase is not an immediately realizable cash amount.

## Assess entry or exit

1. Keep assets and shares separate. For a V3 exit, compare owner-specific `maxWithdraw`/`maxRedeem` using the exact supported loss and strategy-queue arguments with requested amount. Locked yvUSD (`0xAaaFEa48472f77563961Cdb53291DEDfB46F9040`) returns 0 from both unless the owner is inside an exit window; that is not missing liquidity. Read `getCooldownStatus(owner)` first, because a new `startCooldown(shares)` cancels one already running or ready. After `cooldownDuration()` (14 days on 2026-12-25) the owner has `withdrawalWindow()` (5 days) to redeem. Report the closing time: a missed window means starting again. The exit pays yvUSD, which needs its own redemption.
2. Inspect strategy liquidity and queue order. Total assets include deployed debt; a custom queue can change feasibility. Identify canonical/default queue behavior before quoting an available maximum.
3. State realized-loss tolerance explicitly in basis points. Yearn V3 `withdraw` and `redeem` have different defaults; a zero-loss request must not rely on permissive `redeem` defaults. Inspect the precise overloaded ABI when encoding.
4. Simulate the exact action from owner/caller with chosen receiver, loss bound and queue. Approval/allowance, deposit limit and liquidity are independent prerequisites.
5. For rate comparison, separate base yield, rewards, fees and unrealized/profit-unlocking effects. Report the observation window; do not annualize one harvest as a promise.

## Worked decision

Synthetic 1,000 shares convert to 1,050 USDC accounting value. The owner-specific current withdrawal limit with a 0-bps loss bound is 800 USDC; a requested 1,000-USDC exit is not fully supported. A simulated `redeem` with `max_loss = 100` returns 1,040; `previewRedeem` takes no loss argument and would still show 1,050. Present both as different terms, retain the user's 0-bps bound and request no loss-tolerance expansion automatically. Shares and accounting assets must not be added as separate holdings.

If Kong lags or a strategy changes liquidity, refresh direct contract state and invalidate the earlier executable quote. If a custom queue omits liquid strategies, explain the mismatch and simulate a documented compatible queue rather than claiming the vault has no assets. If simulation reverts, return the failed bound or strategy.

## Evidence and completion

Return version/address, block, shares/assets, limits, allocation/queue, explicit max-loss setting, fees, simulation and requested decision. Research grants no asset approval or deposit authority. Reconcile an uncertain transaction before retrying. After separately authorized execution, require successful receipt, burned/minted shares and actual underlying receiver balance; a vault request or approval does not prove an exit.

Read [current official sources and interface limits](references/sources.md) for the selected deployment. Reviewed 2026-12-19; refresh live amounts, access and contract configuration at use time.
