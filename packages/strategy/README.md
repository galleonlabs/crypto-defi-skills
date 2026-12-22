# Galleon DeFi Strategy

**Put a trading rule through its paces before you trust it.**

One skill for testing a daily crypto trading rule on past prices. Claude pins the rule down, works out the result with fees and slippage included, and sets it beside simply buying and holding. It then repeats the test on a later period and with higher costs, where a lucky rule tends to give itself away.

Claude has to earn your trust first. Before using your prices, it reproduces a set of known answers on sample data. If its figures don't match, it says so and gives no result.

## What you can ask

> Compare a 20-day moving average with buy and hold on the daily prices in this file. Use a 0.1% fee and 0.2% slippage.

> If I'd put $100 a week into ETH over the past year, starting from $5,200 in cash, how would that compare with buying it all on day one?

> Check this backtest for mistakes. Does it ever buy at a price it couldn't have known yet?

## Where requests go

Claude uses the prices you give it. If you ask for public history instead, it reads that from a source such as CoinGecko. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skill needs a Claude session that can do calculations. It handles one asset at daily prices, held or sold: no borrowing, short selling, or stop orders within the day. It never places, prepares or schedules a trade. A past result doesn't show what a rule will earn, and nothing here is financial advice.

## Sources

Returns follow the approach in the [CFA Institute's GIPS handbook](https://www.gipsstandards.org/standards/gips-standards-for-firms/gips-standards-handbook-for-firms/): value the account around each deposit, then link the steps. That isn't a claim of GIPS compliance. The sample prices are invented.

## Credit, licence and support

Made by Andrew Wilkinson and Galleon Labs. [MIT licensed](LICENSE): keep the licence notice when you reuse the text. The [full collection is on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/strategy), including the calculation engine behind the known answers. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
