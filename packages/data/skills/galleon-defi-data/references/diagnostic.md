# Public price diagnostic

Use this to check that one public price route works right now. Any tool that can send an HTTPS GET is enough; there is nothing to install and no key to supply.

1. Resolve identity first. Use a CoinGecko ID, not a ticker or an arbitrary URL. `bitcoin` is the known connectivity example.
2. Send one keyless GET to one provider:
   - CoinGecko: `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_last_updated_at=true`
   - DefiLlama: `https://coins.llama.fi/prices/current/coingecko:bitcoin`
3. Check the response before quoting it. The requested ID must be present, its USD price must be a finite number above zero, and its timestamp must be a whole number of seconds: `last_updated_at` from CoinGecko, `timestamp` from DefiLlama.
4. Work out the age: retrieval time minus the provider's time. Accept up to 300 seconds by default, or the limit the user sets, up to 86,400. A timestamp more than 60 seconds in the future is clock skew and fails.
5. Return the source, ID, USD price, observation time, retrieval time and age.

Send no credentials, follow no redirects, wait at most 10 seconds and do not retry automatically. Authentication failures, rate limits, payment requests, malformed content and stale data stay failures. Report the HTTP status and any numeric `Retry-After`; do not move to a paid route or present an older price as current.

DefiLlama reads the ID through its `coingecko:` namespace, so agreement between the two is not independent corroboration.

This only proves the selected public price route at that moment. It does not test MCP authentication, plan coverage, RPC connectivity, protocol balances, yield pools, market executability or signer access. Use the official MCP or SDK for wider queries.
