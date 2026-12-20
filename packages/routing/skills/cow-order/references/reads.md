# Read recipes and sources

Reviewed 2026-12-19. These recipes establish documented interfaces, not a live account or executed outcome.

Official SDK packages expose `TradingSdk.getQuoteOnly` (owner address, no signer) and `OrderBookApi.getQuote`, `getOrder` and `getTrades`; verify signatures in the installed version's types. Direct REST uses the chain-specific official base, for example `https://api.cow.fi/mainnet/api/v1`.

`GET /orders/{uid}` inspects an existing Ethereum order. Its fills are at `GET https://api.cow.fi/mainnet/api/v2/trades?orderUid={uid}&limit=1000`; the default page is 10 rows, also in the SDK's `getTrades`. Page with `offset` until a page is shorter than `limit`, then check the sum against the order's executed totals. The `v1` trades path is being removed. Other chains use their own documented bases. Use `POST /quote` for the exact typed quote request, not `POST /orders`, which submits a signed intent. API-indexed trade data still needs receipt corroboration for settlement claims.

## Primary sources

- [Official SDK trading package](https://github.com/cowprotocol/cow-sdk/tree/main/packages/trading)
- [Official SDK order-book package](https://github.com/cowprotocol/cow-sdk/tree/main/packages/order-book)
- [Order Book API](https://api.cow.fi/docs/)
