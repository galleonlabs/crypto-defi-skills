# Primary sources and verification

Reviewed 2026-10-02. Current docs and public read behavior are separate evidence.

- [CoinGecko simple price](https://docs.coingecko.com/demo/reference/simple-price): CoinGecko-ID lookup, USD marks and requested `last_updated_at`.
- [CoinGecko Demo daily history](https://docs.coingecko.com/demo/reference/coins-id-market-chart): timestamp/price pairs, daily UTC auto-granularity above 90 days, current Demo range and documented key requirement. This workflow sends an unauthenticated public request; a success proves only that bounded public read.
- [CoinGecko methodology](https://www.coingecko.com/en/methodology): aggregate market metrics, not venue execution terms.
- [DefiLlama free endpoint reference](https://api-docs.defillama.com/llms-free.txt): public current price endpoint, timestamp and ID namespaces. The CoinGecko namespace does not make provider agreement independent.
- [DefiLlama official API SDK](https://github.com/DefiLlama/api-sdk): existing provider implementation for broader data workflows; no SDK runtime is copied here.

This is a bounded research procedure, not a provider client. Research instructions do not establish a running monitor or venue capability.

## Coinbase Exchange venue comparison

Verified 2026-11-22. The public product ticker supplies the last USD trade price, ID and UTC trade time. One exact product can be read without an account. [Coinbase Exchange product ticker](https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-ticker)
