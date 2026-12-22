# Testing steps

## Before looking at results

Write down the idea, the exact rule, its settings, the starting cash, the costs, the asset, the dates, and what result would count against the idea. A rule adjusted to get the best result from the whole history has already used up that history.

## Finding prices

CoinGecko's free public history, checked on 2026-12-22, covers the last 365 days. For ranges over 90 days it gives one price a day at midnight UTC, plus one unfinished price for today, which you should drop. It is an average across exchanges. Match the exact asset, not just its ticker, and don't pass off hourly prices as daily ones.

For one exchange's prices, record the exchange, the pair, the time zone, and whether each day is labelled by its opening or closing time. A price in USDT or USDC is not exactly a dollar price. A token migration, split or delisting can break a price series, so check for one before comparing dates.

## An earlier and a later period

Fix the rule first. Unless the user has a date in mind, split the days in half. Run the rule and buy and hold on each half, starting each afresh.

The later period only means something if it played no part in choosing the rule. You can't tell whether the user has already looked at it, so say that.

If the user needs the position and average to carry across the split, that is a different test. Say so instead of pretending a fresh start continued the old one.

## Making costs visible

Run both periods again with [higher costs](accounting-rules.md#two-periods) and report the change in final value, return and largest fall. A rule that trades often can lose its whole advantage here.

Fixed percentages are assumptions, not measured trading costs. Before anyone acts, the exchange's real fees, the depth of its market and any network costs need checking separately.

## What often misleads

- **Many attempts, one winner.** Say how many settings were tried and show them all.
- **Survivors only.** Testing an asset because it did well tilts the result before the test begins.
- **A short or one-directional period.** A few months of rising prices says little about a fall.
- **Few trades.** One lucky entry can make up the whole result.
- **Fills nobody could get.** The next day's average price avoids peeking ahead. It doesn't prove anyone could have bought at it.

## The verdict

Choose one: worth studying further, not settled because of the data, sample or costs, or contradicted under these assumptions. Name what would settle an open question.

Replaying old prices is not paper trading, which needs live prices and decisions recorded as they happen.
