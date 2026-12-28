# Read recipes and sources

Reviewed 2026-12-13. These recipes establish documented interfaces, not a live account or executed outcome.

Base `https://api.1inch.com/swap/v6.1/{chainId}` with `Authorization: Bearer $ONEINCH_API_KEY`, or the name of the variable the user keeps the key in. Refer to the variable; never read out, print or write its value. v6.1 is the recommended Classic version. Without a key the gateway answers HTTP 402 with a `payment-required` x402 offer: batch settlement in USDC on Base, $0.00024 per Swap call and a $2 minimum prepaid deposit on 2026-12-13. Sending a key uses the plan path instead. Do not pay without explicit authorization for that spend.

- `GET /quote?src=...&dst=...&amount=...`: raw input, expected `dstAmount`.
- `GET /approve/spender`: documented router spender.
- `GET /approve/allowance?tokenAddress=...&walletAddress=...`: current allowance.
- `GET /swap?src=...&dst=...&amount=...&from=...&origin=...&slippage=...`: unsigned transaction construction; include documented receiver when it differs. The current schema requires both `from` (calling address) and `origin` (initiating EOA); resolve both rather than assuming they are equal.

Select the endpoint schema for the current chain/product. Classic routes and Fusion order lifecycles are not interchangeable. HTTP retrieval constructs no wallet authority.

## Primary sources

- [1inch Classic introduction](https://business.1inch.com/portal/documentation/apis/swap/classic-swap/introduction)
- [Classic quote reference](https://business.1inch.com/portal/documentation/apis/swap/classic-swap/methods/v6.1/chainId/quote/method/get)
- [x402 pay-per-call](https://business.1inch.com/portal/documentation/payment-methods/x402)
- [Classic swap reference](https://business.1inch.com/portal/documentation/apis/swap/classic-swap/methods/v6.1/chainId/swap/method/get)
