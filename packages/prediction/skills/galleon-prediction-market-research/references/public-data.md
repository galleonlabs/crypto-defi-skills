# Polymarket's public data

Checked 2026-12-22. These addresses answer a plain GET without an account. Send no credentials and follow no redirects.

| Question | Address | Read |
| --- | --- | --- |
| Which market is this? | `https://gamma-api.polymarket.com/markets?slug={slug}` | `id`, `conditionId`, `version`, `outcomes`, `endDate`, `description`, `resolutionSource` |
| Which markets match a phrase? | `https://gamma-api.polymarket.com/public-search?q={words}` | Events and their markets |
| What is one outcome's order book? | `https://clob.polymarket.com/book?token_id={id}` | `bids`, `asks`, `timestamp`, `tick_size`, `min_order_size`, `neg_risk` |

The slug is the last part of the market's web address. `outcomes`, `clobTokenIds` and `positionIds` arrive as text containing a list; parse them, check that the lengths match and keep the order. For a `v1` market the outcome identifier is in `clobTokenIds`, and for `v2` it is in `positionIds`. A market can carry both, so let `version` decide.

The book's `timestamp` is in milliseconds. Its lists are not sorted best first.

## Fees

Read `feesEnabled` and `feeSchedule` from the market. The rate is not a flat percentage: the taker fee is shares × rate × price × (1 − price), so 100 shares at $0.50 with a rate of 0.05 cost $1.25 in fees. [Polymarket's fee page](https://docs.polymarket.com/trading/fees) has the current schedule.

## Saved books

Check a saved book before calculating from it:

- **Identity:** its `asset_id` equals the selected outcome, compared as text.
- **Age:** its `timestamp`, set against an explicit comparison time, is within the age the user accepts. Missing time remains unknown, and the retrieval time does not replace it.
- **Levels:** each price is above 0 and below 1, each size is above 0, and no price appears twice on one side.
- **Order:** the best bid is below the best ask. A crossed book is not a current price.

To price a number of shares, take asks from the lowest price upward until the count is met. The cost is the sum of price × shares taken, and the average price is that cost divided by the shares filled. If the asks run out first, report the filled and unfilled shares. This is approximate: it leaves out fees and anything that changes in the book afterwards. Label a book cut down to a sample as partial coverage.

Public data doesn't show whether someone is allowed to use Polymarket, or that a displayed result is final.
