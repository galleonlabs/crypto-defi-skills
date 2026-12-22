# Galleon DeFi Portfolio

**See assets, debt and queued exits together.**

One skill for turning scattered DeFi positions into a report you can check. Claude reconciles wallets, protocol positions, debt and cash flows across chains. It avoids counting a receipt token and its underlying asset twice, separates price moves from real profit, and keeps unpriced assets and missing coverage in view.

## What you can ask

> Reconcile the DeFi positions for [wallet] on Ethereum and Base. Separate assets, debt, queued withdrawals and anything without a reliable price.

> What is my net exposure to ETH across these wallets, counting staked and borrowed positions?

> Draft a rebalance plan from this report. Don't execute anything.

## Where requests go

Claude reads the services you choose, directly: the Zerion API (`api.zerion.io`) and DeBank Pro API (`pro-openapi.debank.com`) with your own keys, plus public RPC endpoints and block explorers. Those requests include the wallet addresses you ask about. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skill needs a Claude session that can reach those services. It can draft a rebalance plan, but it holds no keys and never treats a report as permission to trade. A total is only as complete as the services behind it, so the report lists what it couldn't see. Nothing here is financial or tax advice.

## Licence and support

[MIT](LICENSE), copyright Galleon Labs. Keep the licence notice when you reuse the text; [ATTRIBUTION.md](ATTRIBUTION.md) has an optional credit line. The [full pack on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/portfolio) also has the source notes and release history. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
