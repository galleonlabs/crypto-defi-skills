# What each protocol's numbers mean

Reviewed 2026-12-22. Documentation shows how a product is meant to work; read the live contract or data before relying on a figure. Contracts and settings change, so give the date with every number.

| Protocol | Public data | Don't confuse |
| --- | --- | --- |
| Pendle | Market list and market data, below | PT, YT and SY; Boros is separate margin trading |
| Yearn | Kong vault data, below | V2 and V3 vaults; strategy queues, fees and loss limits |
| Spark and Sky | The savings vault contracts | Mainnet sUSDS, tokens on other chains and Savings V2 |
| Morpho | The vault contracts | Vault V2 and the older V1 |
| Euler | Euler's vault data, below | An Earn strategy vault and a lending vault |
| Ethena | The sUSDe contract | Staking USDe, issuing or redeeming it, and locked campaigns |

## Pendle

Two public addresses cover most questions: `https://api-v2.pendle.finance/core/v1/{chainId}/markets/active` lists live markets with their PT, YT, SY and expiry, and `https://api-v2.pendle.finance/core/v2/{chainId}/markets/{address}/data` gives one market's liquidity, volume, implied and underlying APY and PT discount with a timestamp.

One [PT](https://docs.pendle.finance/pendle-v2/ProtocolMechanics/YieldTokenization/PT) at maturity is a claim measured in its accounting asset, not necessarily one raw yield-bearing token. An ETH-denominated PT may redeem to ETH's worth of a receipt token. The fixed yield applies to the price actually paid and to a successful settlement at maturity; an early sale is at market price.

[YT](https://docs.pendle.finance/pendle-v2/ProtocolMechanics/YieldTokenization/YT) stops earning at maturity and its value reaches zero, while accrued rewards may still be waiting. Show the purchase cost, remaining time, fee and reward assumptions and break-even yield. YT has no principal to redeem.

## Yearn

Kong is Yearn's public vault data. `https://kong.yearn.fi/api/rest/list/vaults/{chainId}?origin=yearn` lists vaults, and `https://kong.yearn.fi/api/rest/snapshot/{chainId}/{address}` gives one vault's version, assets, idle cash, strategies, fees and rates. Leave out `origin=yearn` and other protocols' vaults appear too. Each figure has its own `blockTime`. Yearn has archived its older yDaemon service, although its documentation still describes it.

[VaultV3](https://docs.yearn.fi/developers/smart-contracts/V3/VaultV3/) keeps assets and shares apart and has an asymmetry that matters: `withdraw` accepts no loss by default, while `redeem` accepts realized losses. A figure for one doesn't hold for the other. Check `apiVersion`, holder-specific limits and strategy queue order; a wrong queue can misstate the most that could leave.

[Vault management](https://docs.yearn.fi/developers/v3/vault_management/) covers accountant fees, strategy debt, profit unlocking and limits. Compare share price over a sensible window, not one harvest as a yearly rate.

## Spark and Sky

[Spark Savings V2](https://docs.spark.finance/dev/savings/spark-vaults-v2) grows share value using a per-second rate, `vsr`. The assets it reports are not idle cash, because an approved operator puts liquidity to work outside the vault. `previewWithdraw` and `previewRedeem` can revert when liquidity is short; `convertToAssets` together with actual liquidity and limits is the estimate that doesn't fail.

[Savings Vault Intents](https://docs.spark.finance/dev/savings/savings-vault-intents) handles large exits by request. `vaultConfig(vault)` gives the size limits: on 2026-12-19 the Ethereum minimum was 5,000,000 USDC, USDT or PYUSD. The latest request replaces the earlier one for that account and vault without a cancellation event. A request is met in full or not at all, and a request made is not a payment received.

Mainnet sUSDS and its versions on other chains work differently. Read swap fees and limits from the contract even when the documentation says zero.

## Morpho and Euler

Morpho's Vault V2 returns 0 from every ERC-4626 `max*` function, so a zero there says nothing about what can leave. Keep vault APY, rewards, curator settings, allocation, liquidity and fees as separate facts.

An [EulerEarn](https://docs.euler.finance/build/earn-integrator-guide/) vault spreads deposits across strategies. `https://v3.euler.finance/v3/earn/vaults?chainId={chainId}` lists them without a key. Look at allocation, roles, fees, caps, queues and how losses are counted. A standard vault interface does not make every strategy liquid or equally risky.

## Ethena

[Staking key functions](https://docs.ethena.fi/technical-design/staking-usde/staking-key-functions) describes a configurable cooldown and freeze permissions. The documentation talks about days, but `cooldownDuration()` has read 0 since 2026-11-26, which makes ordinary redemption the exit. Read the live value rather than assuming seven days, and don't confuse staking with separately locked campaigns.

[APY is calculated weekly](https://docs.ethena.fi/protocol-overview/rewards-mechanism), and a week's rewards arrive in smaller payments through the week after. Annualizing one recent payment can therefore differ from the published APY. Redeeming USDe with the issuer needs an approved, identity-checked account; buying it on an exchange doesn't provide one.

## Standards

[ERC-4626](https://eips.ethereum.org/EIPS/eip-4626) standardizes single-asset vault shares, conversions, previews and limits. [ERC-7540](https://eips.ethereum.org/EIPS/eip-7540) adds requests that are met later, and [ERC-7575](https://eips.ethereum.org/EIPS/eip-7575) covers vaults whose share is a separate token. Check what the vault actually does. A standard's name alone doesn't establish liquidity, loss limits or safety.
