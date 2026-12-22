# Pendle worksheet

## Public data

Checked 2026-12-22. Neither address needs an account.

| Question | Address | Read |
| --- | --- | --- |
| Which markets are live? | `https://api-v2.pendle.finance/core/v1/{chainId}/markets/active` | `name`, `address`, `expiry`, `pt`, `yt`, `sy`, `underlyingAsset`, and `details` with liquidity and rates |
| What does one market pay now? | `https://api-v2.pendle.finance/core/v2/{chainId}/markets/{address}/data` | `timestamp`, `liquidity`, `tradingVolume`, `impliedApy`, `underlyingApy`, `ptDiscount` |

Rates are fractions, so 0.0786 is 7.86%. A PT's price in its accounting asset is 1 minus `ptDiscount`. It also equals (1 + `impliedApy`) to the power of minus the days left divided by 365. Use one to check the other. Both describe the pool before fees and size.

## What a sale of one size returns

Pendle's RouterStatic contract answers this as a plain read, with nothing to sign. `swapExactPtForSyStatic(market, exactPtIn)` returns four numbers: the SY received after the pool's fee, that fee, the price impact, and the rate afterwards. Multiply the SY by its own `exchangeRate()` to get the accounting asset; both use 18 decimals of precision.

| Chain | RouterStatic |
| --- | --- |
| Ethereum | `0x263833d47eA3fA4a30f269323aba6a107f9eB14C` |
| Base | `0xB4205a645c7e920BD8504181B1D7f2c5C955C3e7` |
| Arbitrum | `0xAdB09F65bd90d19e3148D9ccb693F3161C6DB3E8` |

These come from Pendle's [deployment list](https://github.com/pendle-finance/pendle-core-v2-public/tree/main/deployments), which has the other chains. The figure is for one block. It leaves out gas and the step from SY to another token.

## Worked comparison

Synthetic figures. 10,000 accounting-asset units buy 10,200 PT with 90 days remaining. The gross return from holding is 2%, which is about 8.11% as a simple annual rate and 8.36% compounded. Neither includes gas, fees, a depeg or redemption limits. If the costs of leaving total 30 units, proceeds at maturity are 10,170 units and the net return is 1.7%. A quote of 9,950 units to sell all of it today would be a realized loss of 50 units, despite the positive fixed yield on display.

If the accounting asset is USDe and redemption pays sUSDe, convert at the SY's actual exchange rate. The answer is not 10,200 sUSDe, or 10,200 dollars. If expiry has passed but the underlying asset has a cooldown, "PT redeemed" and "money received" are different dates.

## Documentation

- [Pendle FAQ](https://docs.pendle.finance/pendle-v2/FAQ)
- [PT, YT and LP compared](https://docs.pendle.finance/pendle-academy/cheatsheet-for-the-impatient/pt-yt-lp-cheatsheet)
- [Pendle's contracts](https://github.com/pendle-finance/pendle-core-v2-public)
