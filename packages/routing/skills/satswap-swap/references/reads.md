# Read recipes and sources

Reviewed 2026-12-25. These recipes establish documented interfaces, not an executed outcome. No key, account or header is needed.

## Price

```bash
curl -s "https://satswap.globalbtc.workers.dev/v1/price?sell=USDC&buy=ETH&amount=100&slippageBps=50"
```

`amount` is in whole tokens. `sellAmount`, `buyAmount` and `minBuyAmount` in the answer are integer strings in base units; the matching `...Text` fields are whole tokens. `block` and `quotedAt` date the quote.

## Prepare

```bash
curl -s -X POST https://satswap.globalbtc.workers.dev/v1/prepare \
  -H 'content-type: application/json' \
  -d '{"sell":"USDC","buy":"ETH","amount":"100","taker":"0xYOUR_WALLET"}' > response.json
```

Write `request.json` from what the user accepted, not from the response:

```json
{ "sell": "USDC", "buy": "ETH", "amount": "100", "taker": "0xYOUR_WALLET", "slippageBps": 50, "minBuyAmount": "0.0626" }
```

Errors return a JSON `error` and often the `field` at fault. A trade that would move the price by more than 10% is refused.

The same two tools, `swap_price` and `swap_prepare`, are served over MCP at `https://satswap.globalbtc.workers.dev/mcp`. Both only read and return data.

## Primary sources

- [SATSWAP service notes](https://satswap.globalbtc.workers.dev/llms.txt)
- [SATSWAP in the official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=satswap)
- [Uniswap contract deployments on Base](https://docs.uniswap.org/contracts/v3/reference/deployments/base-deployments)
- [Uniswap SwapRouter02 source](https://github.com/Uniswap/swap-router-contracts/blob/main/contracts/SwapRouter02.sol)
