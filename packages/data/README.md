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
| `galleon-defi-data` | Set up data access and judge whether figures are fresh and comparable |

## Where requests go

Claude reads the provider directly, using the token IDs and addresses you ask about: CoinGecko (`api.coingecko.com`, `mcp.api.coingecko.com`), DefiLlama (`coins.llama.fi`, `yields.llama.fi`) and Coinbase Exchange (`api.exchange.coinbase.com`). The public routes need no account. DefiLlama's paid API and AIXBT need your own access, and the skills never sign you up or switch you to a paid route. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach the web. They read and explain; they don't trade, sign or connect a wallet. A listed price is not a quote you can trade at, and a high yield is not evidence that a pool is safe. Nothing here is financial advice.

## Licence and support

[MIT](LICENSE), copyright Galleon Labs. Keep the licence notice when you reuse the text; [ATTRIBUTION.md](ATTRIBUTION.md) has an optional credit line. The [full pack on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/data) also has local helper scripts for repeatable checks. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
