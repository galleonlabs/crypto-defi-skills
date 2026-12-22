# Accounting rules

These rules fix the timing and the arithmetic, so two people testing the same rule get the same answer.

## Prices

- One dollar price for each day, by UTC date, in order, with no gap or repeat and every price above zero.
- Date each price by when it became known. Many exchanges label a day by its opening time. Move those prices one day later and drop the unfinished day, or the rule will act on a close nobody had seen.
- No price may be later than the moment the data was fetched.
- An average across exchanges is a reference price. Nobody could necessarily have traded at it.

## The order of each day

1. Value the units already held at today's price. This captures the move since yesterday.
2. Add any deposit dated today to the cash.
3. Carry out yesterday's decision at today's price, with costs. Nothing trades on the first day.
4. Value cash and units again. This is the day's closing value.
5. Make the next decision, using prices up to and including today. A decision made on the last day is never carried out.

So no decision ever trades at the price that prompted it.

## Costs

The buying price is today's price plus slippage. The selling price is today's price minus slippage. Slippage is a share of today's price, and the fee is a share of the amount traded.

- **Spending a budget that includes the fee:** amount traded = budget ÷ (1 + fee rate). Units = amount traded ÷ buying price. Fee = amount traded × fee rate.
- **Selling everything:** amount traded = units × selling price. Cash received = amount traded less the fee.
- **Slippage cost:** units × the gap between the trade price and today's price.

Part units are allowed. Cash earns nothing. There is no borrowing or short selling.

## The three rules

- **Buy and hold.** Every day's decision is to invest all the cash. The first purchase is therefore on day 2, and a deposit is invested on the day it arrives.
- **Regular purchases every N days.** Decisions fall on day 1, day N + 1, day 2N + 1 and so on, each carried out the next day. Spend the fixed amount, or whatever cash is left if that is less.
- **Moving average over N days.** The first decision comes on day N. If today's price is above the average of the latest N prices, today's included, the decision is to invest all the cash. Otherwise it is to sell everything. A price equal to the average counts as not above it. Allow for rounding: treat a gap smaller than one part in a trillion as equal.

## Return and largest fall

A deposit is not a profit, so follow an index that starts at 1 and ignores deposits. Each day, multiply it by two steps:

- the value before the deposit and any trade ÷ yesterday's closing value;
- the closing value ÷ the value after the deposit but before any trade.

On the first day both steps equal 1.

**Time-weighted return** is the final index less 1, as a percentage. **Largest fall** is the biggest percentage drop from an earlier high of the index, counting the starting 1 as a high.

**Profit** is the final value less the starting cash and every deposit. Profit as a share of the money paid in is a simple ratio, not a yearly rate.

Whatever is still held at the end is valued, not sold, so the final value leaves out the cost of selling it. Don't add a yearly figure, a Sharpe ratio or a win rate without first agreeing its definition.

## Two periods

Each period starts again with the starting cash, no units, no decision waiting and a fresh average. A deposit counts only in the period that contains its date. The last decision of the earlier period is dropped.

Their final values are separate experiments. Never add them together or chain them.

Each period needs at least 3 days for buy and hold, and N + 2 days for the other two rules, or 3 if that is more. That lets the arithmetic work. It proves nothing about the rule.

**Higher costs:** use double the fee and double the slippage, or 0.10 of a percentage point more than each if that is larger, up to 10%. Apply them to buy and hold as well.

## Worked by hand

- **Timing.** $100, no costs, prices 100, 200, 300. Buy and hold decides at 100, buys half a unit at 200 and ends with $150. It makes 50%, not 200%.
- **Deposits.** $100, no costs, prices 100, 100, 50, with $1,000 deposited on the last day. The unit bought on day 2 loses $50 before the deposit arrives. The final value is $1,050 from $1,100 paid in. The time-weighted return is -50% and the largest fall is 50%.
- **Costs.** A $100 purchase at a flat price of 100, with a 1% fee and 1% slippage, leaves units worth about $98.03.
- **Two periods.** $100 in each, no costs, prices 100, 200, 300 and then 100, 50, 100. The first ends with $150. The second decides again at 100, buys at 50 and ends with $200.

These are research estimates. Don't use them to work out the amount of a real trade.
