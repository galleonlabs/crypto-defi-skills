# Public price check

Use this to check that one public price source works right now. Any tool that can read an HTTPS address is enough.

1. Resolve identity first. Use a CoinGecko ID, not a ticker or an arbitrary address. `bitcoin` is the known example.
2. Send one GET to one provider:
   - CoinGecko: `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_last_updated_at=true`
   - DefiLlama: `https://coins.llama.fi/prices/current/coingecko:bitcoin`
3. Check the response before quoting it. The requested ID must be present, its USD price must be a finite number above zero, and its timestamp must be a whole number of seconds: `last_updated_at` from CoinGecko, `timestamp` from DefiLlama.
4. Work out the age: retrieval time minus the provider's time. Accept up to 300 seconds by default, or the limit the user sets, up to 86,400. A timestamp more than 60 seconds in the future is clock skew and fails.
5. Return the source, ID, USD price, observation time, retrieval time and age.

Send no credentials, follow no redirects, wait at most 10 seconds and do not retry automatically. Refusals, rate limits, payment requests, malformed content and stale data stay failures. Report the HTTP status and any numeric `Retry-After`, and do not present an older price as current.

DefiLlama reads the ID through its `coingecko:` namespace, so agreement between the two is not independent corroboration.

This proves only that one public price source answered at that moment. It says nothing about protocol balances, yield pools or the price a trade would get.
