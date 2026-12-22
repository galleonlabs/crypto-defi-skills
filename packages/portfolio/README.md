# Galleon DeFi Portfolio

**See assets, debt and queued exits together.**

One skill for turning scattered DeFi positions into a report you can check. Claude reconciles wallets, protocol positions, debt and cash flows across chains. It avoids counting a receipt token and its underlying asset twice, separates price moves from real profit, and keeps unpriced assets and missing coverage in view.

## What you can ask

> Reconcile the DeFi positions for [wallet] on Ethereum and Base. Separate assets, debt, queued withdrawals and anything without a reliable price.

> What is my net exposure to ETH across these wallets, counting staked and borrowed positions?

> Here are my positions. How far am I from a 60/40 split, and what would have to happen first to get there?

## Where requests go

Claude reads public chain data, block explorers and public price data for the wallet addresses you give it. If you have already connected a portfolio service such as Zerion or DeBank, or paste in an export, it can use that too. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skill needs a Claude session that can reach the web. It only reads and explains: it holds no keys and never prepares, signs or sends anything. A total is only as complete as the sources behind it, so the report lists what it couldn't see. Nothing here is financial or tax advice.

## Sources

The accounting rules follow [ERC-4626](https://eips.ethereum.org/EIPS/eip-4626) for vault shares. Coverage notes come from the documentation of [Zerion](https://developers.zerion.io/api-reference/wallets/get-wallet-fungible-positions), [DeBank](https://docs.cloud.debank.com/en/readme/api-pro-reference/user) and [Octav](https://docs.octav.fi/api/endpoints/portfolio).

## Credit, licence and support

Made by Andrew Wilkinson and Galleon Labs. [MIT licensed](LICENSE): keep the licence notice when you reuse the text. The [full collection is on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/portfolio). Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
