---
name: satswap-swap
description: "Use when quoting a SATSWAP token swap on Base, comparing its after-fee floor with other providers, or checking its unsigned Uniswap V3 transaction byte for byte before a wallet handoff."
license: MIT
compatibility: "Read-only protocol API through existing configured tools. No key or account. Node.js 20 or later for the bundled check. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.7.0"
---

# SATSWAP swap

Return a quote comparison or an exact unsigned SATSWAP plan. SATSWAP is a keyless pricing and transaction-building service for Base. It has no contract of its own: every swap goes to Uniswap's public SwapRouter02. A quote, a prepared transaction and a fill are different facts.

| Fact | Value |
| --- | --- |
| Chain | Base, 8453 only |
| Contract called and approved | Uniswap SwapRouter02 `0x2626664c2603336E57B271c5C0b26F421741e481` |
| Service fee | 0.05% to `0xe103509c233c7304d4f67cf92fa1c37754a7368c`, inside the same transaction |
| Partner fee | None unless the request sets `partner` and `partnerFeeBps` (0 to 50) |
| Tokens | ETH, USDC, WETH, cbBTC, cbETH, EURC, DAI, AERO, VIRTUAL, DEGEN, BRETT, TOSHI, MORPHO; one side must be USDC, ETH or WETH |
| Slippage | `slippageBps` 1 to 300, default 50 |

SATSWAP searches Uniswap V3 pools only, so it can return less than an aggregator that splits across venues. Use it when the user names it, or as a keyless extra quote. Do not present it as the best price without a comparison.

## Price the exact swap

Collect the sell and buy symbols, the amount in whole tokens, the taker wallet and the user's loss limit. Price with `GET /v1/price` as shown in [reads](references/reads.md). Read `buyAmount`, `minBuyAmount`, `fees`, `priceImpactPercent` and `comparison`. `buyAmount` and `minBuyAmount` are already after every fee. `comparison` is the service's own check against two direct venues; it is not an independent best price.

## Compare on one unit

Compare providers for the same chain, tokens, raw amount and recipient at about the same time, on the guaranteed minimum. Convert each minimum with the output token's own decimals, then subtract only costs paid separately: swap gas, and approval gas when an approval is needed. SATSWAP returns no gas estimate, so estimate it yourself or call the comparison incomplete. Do not subtract the 0.05% fee again.

## Prepare and bind

`POST /v1/prepare` returns `transaction` (`chainId`, `from`, `to`, `value`, `data`), an exact-amount `approval` when selling a token, and `expiresAt`. Matching addresses alone do not bind it to the request. Save what the user accepted and the full response, then run the bundled check:

```bash
node scripts/verify.mjs request.json response.json
```

It rebuilds the whole transaction from the accepted request and compares every byte, including tokens, amount, recipient, minimum output, fee recipients, route and deadline. Exit code 0 is the only pass. Put the `minBuyAmount` the user accepted, in whole tokens, in the request file so a worse later price is refused. On any other result return no handoff and prepare again; never edit calldata. The [handoff check](references/handoff.md) lists what is compared.

Approve only the router, for the exact sell amount, after reading the current allowance. Selling ETH needs no approval. Then simulate from the taker with the transaction's own `value`. A token sale simulated before its approval fails on allowance: report it as not yet run, and check again after the approval receipt.

## Resolve the result

A prepared swap lasts five minutes: after `expiresAt` prepare a new one and show the new price. For a submitted swap, read the receipt and the buy-token change at the taker against `minBuyAmount`. On timeout inspect the original hash before any retry. If the swap reverts, no fee is taken, but gas is still spent.

## Worked result

Synthetic request: sell 100 USDC for ETH to wallet W, accepted minimum 0.0626 ETH. The response sells 100000000 units, `minBuyAmount` is 62695821980061341, `to` is SwapRouter02, `value` is 0, and the approval is exactly 100 USDC to the same router. The check prints OK. Return an unsigned handoff: one 100-USDC approval if the allowance is lower, then the swap, with a floor of 0.062695821980061341 ETH before gas and a 0.05 USDC fee already included. Had the decoded recipient been V, or the minimum 0.0620 ETH, the check stops: return no handoff and prepare again.

## Sources and limits

Interface and transaction bytes checked against the live service on 2026-12-25. Swaps were simulated against Base state; no swap was signed or sent for this review. The service is new and its source code is not public, which is why the bundled check trusts none of its answers. [Read recipes and primary sources](references/reads.md) and the [handoff check](references/handoff.md) ship with this skill. Research adds no permission to trade, transfer or change account authority.
