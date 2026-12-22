# Requests and identity

Checked 2026-12-22. These public CoinGecko addresses answer a plain GET without an account. All start with `https://api.coingecko.com/api/v3`. Send no credentials, use a 15-second limit, follow no redirects and don't retry automatically.

| Step | Address | Use |
| --- | --- | --- |
| Find candidates for a name or symbol | `/search?query=usdc` | Lists matches. Never pick the first one silently |
| Match a contract to a token | `/coins/{platform}/contract/{address}` | Gives the coin ID and every platform it is recorded on |
| Read its price | `/simple/token_price/{platform}?contract_addresses={address}&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true&include_last_updated_at=true` | Returns one entry keyed by the address |

Send one contract address per read; CoinGecko rejects more from the public with HTTP 400 (error 10012). For example, `/simple/token_price/ethereum?contract_addresses=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48&vs_currencies=usd&include_last_updated_at=true` reads Ethereum USDC, chain 1. It does not identify any other token.

## Tokens CoinGecko doesn't list

CoinGecko's pool-by-pool data isn't public. For an unlisted token, report that there is no aggregate price, then look at its pools on the exchange or a block explorer: contract identity, reserves, volume per pool and time. Record whether a price comes from one pool or an aggregate. A token with one thin pool cannot support a large exit estimate.

## Time and missing fields

Freshness is retrieval time minus `last_updated_at`, both in seconds. A missing, non-finite, future or overly old timestamp fails a strict freshness request; don't silently substitute retrieval time. Historical points are sampled at different intervals depending on the range, so a sampled point is not the price at an exact transaction time.

CoinGecko removed its `community_data` and `developer_data` fields. Their absence says nothing about a project's community or development. A price read also says nothing about who holds the token or how much.
