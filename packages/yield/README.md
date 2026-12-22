# Galleon DeFi Yield

**Understand what the yield pays and how you exit.**

Seven skills for looking past the headline rate. Claude works out what pays the yield, how much could leave today, what a queue or cooldown adds, and what a fixed-rate token returns if you hold it or sell early.

## What you can ask

> How much of my 50,000 USDC could leave [vault address] on Ethereum right now? Separate wallet shares, pending requests and what I can claim.

> Compare holding this Pendle PT to maturity with selling it today, after costs.

> What is the cooldown on sUSDe, and what would I receive at the end of it?

## Skills

| Skill | Use it to |
| --- | --- |
| `galleon-defi-yield` | Compare savings and strategy vaults, or plan a deposit or exit |
| `galleon-vault-exit` | Work out how much can leave a vault now, and what stays behind |
| `galleon-pendle-maturity` | Weigh a Pendle PT or YT trade, early exit or redemption |
| `galleon-yearn-vault` | Review a Yearn V2 or V3 vault |
| `galleon-spark-savings` | Review sUSDS or Spark Savings shares and large exits |
| `galleon-euler-earn` | Review an EulerEarn vault, its allocations and withdrawal queue |
| `galleon-ethena-susde` | Review sUSDe share value, cooldown and claims |

## Where requests go

Claude reads the Pendle API (`api-v2.pendle.finance`), Yearn's vault data (`kong.yearn.fi`) and public RPC endpoints for the vaults and wallets you name. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach those services. They can draft an unsigned deposit or exit for you to check, but they hold no keys, and research is never treated as permission to move money. Limits and rates change block by block, so refresh any figure before you act on it. Nothing here is financial advice.

## Licence and support

[MIT](LICENSE), copyright Galleon Labs. Keep the licence notice when you reuse the text; [ATTRIBUTION.md](ATTRIBUTION.md) has an optional credit line. The [full pack on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/yield) also has a local exit calculator. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
