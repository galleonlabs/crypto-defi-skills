# Galleon DeFi Yield

**Understand what the yield pays and how you exit.**

Seven read-only skills for looking past the headline rate. Claude works out what pays the yield, how much could leave today, what a queue or cooldown adds, and what a fixed-rate token returns if you hold it or sell early.

## What you can ask

> How much of my 50,000 USDC could leave [vault address] on Ethereum right now? Separate wallet shares, pending requests and what is ready to collect.

> Compare holding this Pendle PT to maturity with selling it today, after costs.

> What is the cooldown on sUSDe, and what would I receive at the end of it?

## Skills

| Skill | Use it to |
| --- | --- |
| `galleon-defi-yield` | Compare savings and strategy vaults over the time you actually have |
| `galleon-vault-exit` | Work out how much could leave a vault now, and what would stay behind |
| `galleon-pendle-maturity` | Compare holding a Pendle PT to maturity with selling early |
| `galleon-yearn-vault` | Review a Yearn V2 or V3 vault |
| `galleon-spark-savings` | Review sUSDS or Spark Savings shares and large exits |
| `galleon-euler-earn` | Review an EulerEarn vault, its allocations and withdrawal queue |
| `galleon-ethena-susde` | Review sUSDe share value, cooldown and pending exits |

## Where requests go

Claude reads Pendle's public market data (`api-v2.pendle.finance`), Yearn's vault data (`kong.yearn.fi`), Euler's vault data (`v3.euler.finance`), and public chain data and block explorers for the vaults and wallets you name. None of them needs an account. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach the web. They only read and explain. They hold no keys and never prepare, sign or send anything. Limits and rates change block by block, so every figure carries its time. Nothing here is financial advice.

## Credit, licence and support

Made by Andrew Wilkinson and Galleon Labs, who have no connection with the protocols named here. [MIT licensed](LICENSE): keep the licence notice when you reuse the text. The [full collection is on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/yield). Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
