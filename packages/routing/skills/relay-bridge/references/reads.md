# Read recipes and sources

Reviewed 2026-12-13. These recipes establish documented interfaces, not a live account or executed outcome.

`POST https://api.relay.link/quote/v3` with required `x-api-key` from private environment settings and JSON fields `user`, `originChainId`, `destinationChainId`, `originCurrency`, `destinationCurrency`, integer-string `amount`, `tradeType` (`EXACT_INPUT`, `EXACT_OUTPUT` or `EXPECTED_OUTPUT`) and documented recipient options. This constructs a quote, not an executed transfer. `/quote/v3` rejects unknown parameters, including `useExternalLiquidity`, `useFallbacks` and `protocolVersion`. Steps are flat: each carries `kind`, `status`, `data` and `check`, with no `items` array; read `requestId` from the top level. Fees are in `fees` (`execution`, `swap`, `platform`, `app`, `sponsored`), and wallet-paid origin gas is `originGas`. Signature steps post to `/execute/permits/v2`.

`/quote` and `/quote/v2` still answer during the deprecation window with `Deprecation` and `Sunset` headers. Keyless requests to them are throttled from 2026-12-11, their limits fall in stages from 2027-01-09, and they retire on 2027-02-23. Do not fall back to them to avoid a missing key.

`GET https://api.relay.link/intents/status/v3?requestId=...` tracks a known request and needs no API key. Preserve `status`, `inTxHashes`, `txHashes`, chains, `updatedAt`, `failReason` and `refundFailReason`; inspect current schema for refund data. Returned step check endpoints can use a different status version, so retain the documented step contract and do not rewrite it blindly.

The official read-only MCP server `@relayprotocol/relay-mcp` quotes and tracks through the same API and does not sign or broadcast.

## Primary sources

- [Relay current quote API](https://docs.relay.link/references/api/get-quote-v3)
- [Migrating to Quote v3](https://docs.relay.link/references/api/api_guides/migrating-to-quote-v3)
- [Relay current status](https://docs.relay.link/references/api/get-intents-status-v3)
- [Relay API keys and rate limits](https://docs.relay.link/references/api/api-keys)
