# Handoff check

`scripts/verify.mjs` has no dependencies, uses no network and reads no key. It rebuilds the expected transaction from the accepted request and refuses any difference.

| Part | Must equal |
| --- | --- |
| Chain, sender, target | 8453, the taker, SwapRouter02 |
| `value` | The amount sold when selling ETH, otherwise 0 |
| Outer call | `multicall(uint256,bytes[])` `0x5ae401dc`, deadline in the future and at most 15 minutes away |
| Swap | `exactInput` `0xb858183f`, through one or two Uniswap V3 pools, with only WETH or USDC in the middle |
| Recipient | The taker. When buying ETH, the router, followed by `unwrapWETH9(uint256,address)` `0x49404b7c` to the taker with the same minimum |
| Minimum output | At least the quote less the slippage limit, and at least the minimum the user accepted |
| Fee | Exactly 0.05% to the published wallet, plus only the partner fee in the request |
| Approval | The exact sell amount to SwapRouter02; none when selling ETH |

When the sold token carries the fee, it is moved with `pull` `0xf2d5d56b` or `wrapETH` `0x1c58db4f`, then `sweepToken` `0xdf2ab5bb`. Otherwise the fee share is swapped on the same route and sent to the fee wallet. Every call sits in one transaction, so a failed swap pays no fee.

The token, router and fee addresses are fixed in the script on purpose. If the service adds a token or moves its fee wallet, the check stops until the script is reviewed and updated.

The check does not prove that the price is good, that the pool stays liquid or that the wallet can pay. Compare, read the allowance and simulate as well.
