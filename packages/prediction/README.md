# Galleon Prediction Markets

**Read the rules behind the prediction.**

Two read-only skills for understanding a Polymarket question. Claude finds the exact market and outcome, explains how it resolves, and reads the order book with its time shown. For a market that has ended, it works out what the result pays and whether a payout actually reached a wallet.

## What you can ask

> Research [Polymarket link]. What exactly has to happen for Yes to win, and who decides?

> What would 500 shares of Yes cost at the prices in the order book right now, before fees?

> This market resolved. What does each share pay, and has [wallet] received it?

## Skills

| Skill | Use it to |
| --- | --- |
| `galleon-prediction-market-research` | Find a market and outcome, and read its rules and order book |
| `galleon-prediction-market-resolution` | Explain a result, a dispute, the payout and whether it arrived |

## Where requests go

Claude reads Polymarket's public market data (`gamma-api.polymarket.com`) and order books (`clob.polymarket.com`), and public chain data when you ask about a payout, using the market or wallet you name. No account or key is needed. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach the web. They only read and explain. They never place orders, approve spending or collect winnings, and they don't tell you what to bet on. Prices and order books change quickly, so treat every figure as a dated reading.

## Credit, licence and support

Made by Andrew Wilkinson and Galleon Labs, who have no connection with Polymarket. [MIT licensed](LICENSE): keep the licence notice when you reuse the text. The [full collection is on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/prediction). Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
