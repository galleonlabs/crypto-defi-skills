---
name: galleon-defi-strategy-backtest
description: Test a daily buy-and-hold, regular-purchase or moving-average rule on past crypto prices, with fees, deposits, drawdown and a buy-and-hold comparison. Use when checking whether a trading rule held up on a later period, how much costs change the result, or whether an existing backtest has timing or accounting mistakes. Never trades.
license: MIT
compatibility: Needs a session that can do calculations. No account, key or wallet.
metadata:
  author: Galleon Labs
  version: "0.3.0"
---

# Daily strategy research

Turn a trading rule into an experiment whose result can be checked. This skill works on past prices only. It never places, prepares or schedules a trade. How a rule fitted the past, how it did on a later period and how it would do with real money are three separate questions.

## Pin down the rule

Settle these before looking at any result, in the user's own terms: the exact asset, first and last date, starting cash, any dated deposits, fee, slippage, and the condition for buying and for selling. State an assumption for anything missing.

Three rules have [known answers](references/known-answers.md):

- **Buy and hold.** Invest all the cash as early as possible, and each later deposit on the day it arrives.
- **Regular purchases.** Spend a fixed amount every so many days until the cash runs out.
- **Moving average.** Hold the asset while its price is above its recent average, and hold cash otherwise.

Another rule that holds one asset or cash, decided once a day, can be tested with the same accounting. Say plainly that it has no known answer of its own.

Borrowing, short selling, funding payments, stop orders within the day and switching between several assets don't fit daily prices of one asset. Say what data and method they would need instead of bending them into this one.

## Check the prices

Use the prices the user supplies, or public daily history from a source the session can already read. The [price rules](references/accounting-rules.md#prices) need one dollar price a day, in date order, with no gaps or repeats. Record the source, the exact asset, when the prices were fetched, and whether they are one exchange's closing prices or an average across exchanges.

Never fill in a missing day, carry a stale price forward or treat an unfinished day as closed. If days are missing, say which, and either ask for better data or test the longest unbroken stretch and say so.

## Prove the calculation first

Work the figures out with a calculation tool, following the [accounting rules](references/accounting-rules.md). Before touching the user's prices, do the [sample prices](examples/sample-prices.json) and compare with the [known answers](references/known-answers.md). Every figure should agree to two decimal places. If one doesn't, find the mistake first. If the figures can't be made to agree, say so and give no result.

Most mistakes are one of these: buying at the price that prompted the decision, counting a deposit as profit, or giving buy and hold different costs from the rule.

If the session has no way to calculate, say that. Work through a few days by hand to show how the rule behaves, and don't estimate a long test.

## Test it fairly

Always run buy and hold beside the rule, with the same cash, deposits, dates and costs. Then follow the [testing steps](references/testing-steps.md): fix the rule, split the dates into an earlier and a later period, start each one afresh, and repeat both with higher costs.

Report every variation that was tried, including the ones that lost. Don't tune a rule on the whole history and then call the same history a test.

When the user brings a finished backtest instead, check it against the same rules. Look at the first few trades for a decision and a trade on the same day, and rebuild the final value from its trades.

## Answer

Lead with whether the rule beat buy and hold after costs in the later period, and by how much. Then give:

- the rule in one sentence, the asset, the dates and the price source;
- final value, profit, time-weighted return, largest fall, costs and number of trades, for the rule and for buy and hold;
- both periods and both cost levels, kept apart;
- that the sample check matched, and what the test can't show.

Offer the full list of trades rather than printing it. Say when prices were invented, an average or an exchange's own. A past result doesn't show what a rule will earn, and it isn't permission to trade.
