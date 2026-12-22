# Comparing yields and exits

## Compare a real holding period

Record input, underlying, share and accounting assets with their decimals, chain and version, when and over what window the rate was observed, fees, compounding method, rewards and expiry. Compare over the user's horizon in one currency. Keep points as unpriced extra exposure unless there is a defensible value; don't add them to base yield. Show historical APY, the current rate and a forward scenario as different figures.

For a vault, read deposit and withdrawal limits for the actual holder. Standard conversions are estimates; previews and caps answer different questions. Check rounding and decimals with exact arithmetic.

For PT and YT, resolve the market and maturity along with SY and the accounting asset. PT's return depends on the price paid and redemption in the accounting asset, with the underlying's own risk. YT is an expiring claim on yield: estimate rewards net of cost and fees, with no principal at maturity. Swapping or unwrapping after redemption has its own cost and depth.

## Understand the exit

`withdraw` is measured in assets and `redeem` in shares, and some vaults treat losses differently between them. Look at any unusual loss default, the strategy order and the liquidity that is idle now. A larger loss limit can make an exit possible at a worse result; report it as different terms, not a fix.

For vaults that pay out later, identify who the request belongs to, its shares or assets, request ID, deadline and what makes it ready. A queue doesn't prove that a vault follows ERC-7540.

Separate a request from its fulfilment, and fulfilment from money arriving. When someone isn't sure an earlier exit worked, look up the existing transaction or request.

## Describe a position

Record underlying principal, receipt shares, conversion rate, uncollected rewards, maturity or cooldown, pending exits and how fresh the data is. Don't count a receipt token and its underlying assets as two holdings.

## Cases that are easy to get wrong

| Situation | What the answer needs |
| --- | --- |
| Someone wants a zero-loss exit from a Yearn vault and asks about plain `redeem` | Explain that it accepts losses by default, and give the figure for a zero-loss limit |
| Yearn's `maxRedeem` changes when a strategy queue is reordered | Find the vault's own queue and version before quoting a maximum |
| Spark V2 `totalAssets` is 10 million but idle cash is 10 thousand | Limit an immediate exit by idle cash and holder limits; mention a request-based exit only if the size meets its minimum |
| Spark request B replaces request A without a cancellation event | Treat B as the live one; don't report two outstanding withdrawals |
| Someone moves vault shares after making a Spark request | Recheck the shares behind the request before assuming it can be met |
| PT-ezETH (ETH) matures with a receipt rate above one ETH | One ETH of receipt value per PT, not one ezETH per PT |
| YT matures while rewards remain uncollected | No remaining principal or future yield; list accrued rewards separately |
| sUSDe's published APY differs from the latest payment annualized | Explain the windows; it isn't a data error |
| Morpho Vault V2 shows rewards separately from realized APY | Keep base, rewards and fees apart and check current allocation and liquidity |
| A bridged sUSDS token has no mainnet deposit method | Use that chain's own interface |
| A conversion works but the deposit cap is zero | Report the estimate and the closed deposit. Morpho Vault V2 is the exception: it always returns 0 from `maxDeposit`, so read its caps and gates |
| A transfer succeeded but the position isn't shown yet | Check the receipt and onchain shares before calling it complete |

See [protocol notes](protocol-notes.md) for review dates and documentation.
