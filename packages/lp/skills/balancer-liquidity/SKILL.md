---
name: balancer-liquidity
description: "Use when withdrawing from a Balancer pool or gauge, or checking whether a position is staked, paused or in recovery mode. Balancer is winding down: no new deposits."
license: MIT
compatibility: "Read-only protocol APIs or RPC through existing configured tools. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.8.5"
---

# Balancer withdrawals

Produce an unsigned withdrawal plan for one Balancer position, with minimum outputs taken from a current quote.

Balancer is winding down ([BIP-928](https://forum.balancer.fi/t/7107), approved 2026-09-29). Since 2026-10-30 every pool that can be paused is withdrawals only and bug bounty coverage has ended. The V3 Vault has been paused since 2026-11-30. Do not prepare a deposit. Some older V2 pools still accept joins onchain; that is not a reason to add liquidity.

Also check for money rescued from the November 2025 V2 attack, which some holders from that time are owed even if they have since withdrawn. Read `https://api.merkl.xyz/v4/users/<address>/rewards?chainId=1,10,100,137,8453,42161&test=true`. The claims are real, but Merkl files most of them under its test flag, so its own site and a read without `test=true` leave them out. Rescue entries have a Balancer pool ID as their `reason`; ignore test tokens such as `aglaMerkl`. Where `claimed` is below `amount`, prepare `claim` on Merkl's distributor `0x3Ef3D8bA38EBe18DB133cEc108f4D14CE00Dd9Ae` on that chain, sent by the owner, and simulate it. Claim before 29 January 2027, the earliest date Merkl's policy lets it [reclaim unclaimed rewards](https://docs.merkl.xyz/distribute-with-merkl/fee-model). Balancer's own window ends in early February ([BIP-923](https://forum.balancer.fi/t/7091)). On Gnosis, claim before 14 February 2027, when Merkl's policy first allows it; GnosisDAO's own window ends about 20 March, according to the terms on [`gnosis-balancer-claim.eth`](https://gnosis-balancer-claim.eth.link/), a page made by members of the Gnosis community and opened here through the eth.link gateway. Use it to read the terms; reading them needs no wallet.

## Identify the position

Collect chain, owner, token address, amount and accepted slippage, then establish what the token is:

- **Staked or not.** A gauge token answers `lp_token()` with the pool token (BPT). Unstake first; that returns BPT and does not exit the pool. Where `bal_pseudo_minter()` answers, the call is `withdraw(amount)`; other gauges take `withdraw(amount, true)`, which also claims rewards. An external wrapper has its own unstake step.
- **Locked in veBAL.** The 80/20 BAL/WETH pool token can be locked in `0xC128a9954e6c874eA3d62ce62B468bA073093F25` on Ethereum. Read `locked(owner)` for the amount and end time; `balanceOf` falls to 0 by the end with the tokens still inside. After that, `withdraw()` from the owner returns the pool token, which needs its own exit. BAL can be burned for a share of Balancer's treasury only from the end of May to the end of November 2027 ([dates](https://balancer.fi/)).
- **Generation.** `getVault()` on the pool returns its V2 or V3 Vault; a V1 pool has no such function. A router, vault or query contract from another generation cannot exit the position.
- **Token order.** Read it from the Vault, along with balances and any BPT the pool itself holds.

Check every address against the registry in Balancer's official exit guide, linked in [reads](references/reads.md).

## Let the pool's state choose the call

| Pool | State | Exit |
| --- | --- | --- |
| V3 | `Vault.isPoolInRecoveryMode(pool)` is true | Approve the BPT to the Router, then `Router.removeLiquidityRecovery(pool, exactBptAmountIn, minAmountsOut)`. Quote it with `queryRemoveLiquidityRecovery(pool, exactBptAmountIn)` as an `eth_call` from the zero address |
| V3 | Paused, not in recovery mode | Anyone can call `Vault.enableRecoveryMode(pool)`. It goes first, as its own transaction; then use the recovery exit |
| V2 | `pool.inRecoveryMode()` is true | `Vault.exitPool` with `userData = abi.encode(255, bptAmountIn)`. `queryExit` never works for kind 255, so compute each output as `balance × bptAmountIn / virtualSupply`, where virtual supply is `totalSupply` less any BPT the pool holds, and simulate the full call from the owner |
| V2 | Unpaused, with `inRecoveryMode()` either false or reverting because the pool lacks it | The proportional exit for that pool type in the guide, with that type's own `userData`. Quote it with `queryExit`, except on FX pools (`pool.viewWithdraw`; match its amounts to tokens through `derivatives(0)` and `derivatives(1)`, not the Vault's order) and Element pools (ask for about 99% of your share of the Vault balances, then simulate the full call from the owner). Linear and phantom-stable pools exit only in recovery mode; the earliest ones lack it and have no exit |
| V2 | Paused, `inRecoveryMode()` is false | No exit until governance enables recovery mode. Say so; no other exit kind works |
| V2 | Paused, `inRecoveryMode()` reverts (Gyroscope E-CLPs) | The pause does not block the proportional exit: use kind 1, quote it with `queryExit`, and simulate the full call from the owner. If that reverts because a token's own transfers are paused, as GYD's are, set `toInternalBalance` to true, then withdraw each working token with `Vault.manageUserBalance`. Simulate that second step too; it was not tested here |

On the paused V3 Vault, proportional and deposit calls revert with `VaultPaused()` (`0xda9f8b34`). That rules out those calls, not the withdrawal: check the recovery route before telling anyone their funds are stuck.

## Set minimums and hand off

Take the user's slippage off each quoted output. A 1% limit on 60 tokens gives a minimum of 59.4. Zero minimums need the user's explicit choice.

Return the target contract, calldata, token order, minimums, recipient and any approval. V3 needs the BPT approved to the Router; a V2 exit burns BPT through the Vault and needs no approval. Boosted pools pay wrapper shares or inner pool tokens, not the underlying asset, so add each redemption as its own step.

If a token's own contract blocks transfers, or the position sits in a wrapper you cannot read, return that specific dependency. Requote after any approval, unstake or changed balance. A mined receipt plus the BPT burned and token deltas establishes the withdrawal; an unstake alone does not.

## Worked result

Synthetic V3 recovery exit: 100 BPT quotes 60 wrapped USDC and 39 wrapped USDT. The user accepts 1%, so the minimums are 59.4 and 38.61. The plan is three steps: approve 100 BPT to the Router, call `removeLiquidityRecovery`, then redeem the wrapper shares. Status is prepared. An earlier proportional query that reverted with `VaultPaused()` does not change this plan.

## Sources and limits

Reviewed 2026-12-19 against Balancer's exit guide and read-only calls to deployed contracts; no account authorization, signing or financial action was tested. [Read recipes and current primary sources](references/reads.md) ship with this skill. Recheck pool state at the block you quote. Research adds no permission to trade, transfer or change account authority.
