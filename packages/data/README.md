# Galleon DeFi Data

**Know what the market data actually says.**

Four skills for checking crypto prices, yields and protocol figures. Claude pins down the exact token first, reads public data, and shows the source and time beside each number. When a figure is stale, missing or not comparable, it says so instead of filling the gap.

## What you can ask

> Screen Base USDC yields above $1m TVL. Rank by base yield, keep rewards separate and tell me what to check before I could exit.

> Compare the Bitcoin price from CoinGecko and DefiLlama, with the time of each reading.

> Is this the real USDC on Base: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913? Show its price, market cap and where the figures come from.

## Skills

| Skill | Use it to |
| --- | --- |
| `galleon-defi-market-snapshot` | Read timestamped prices or daily history, and compare two sources fairly |
| `galleon-defillama-yield-screen` | Shortlist yield pools by exact asset, chain, size and base return |
| `galleon-coingecko-token-research` | Tell a token from its lookalikes and bridged versions |
| `galleon-defi-data` | Judge whether figures are fresh, correctly identified and comparable |

## Where requests go

Claude reads three public services directly, using the token IDs and addresses you ask about: CoinGecko (`api.coingecko.com`), DefiLlama (`coins.llama.fi`, `api.llama.fi` and `yields.llama.fi`) and Coinbase Exchange (`api.exchange.coinbase.com`). They need no account or key. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach the web. They only read and explain. A listed price is not a quote you can trade at, and a high yield is not evidence that a pool is safe. Public services limit how often they can be read, so a check can fail; the answer then says what is missing. DefiLlama says its free yield data will close, and the yield screen reports that gap if it does. Nothing here is financial advice.

## Credit, licence and support

Made by Andrew Wilkinson and Galleon Labs. [MIT licensed](LICENSE): keep the licence notice when you reuse the text. The [full collection on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/data) covers more data services. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
