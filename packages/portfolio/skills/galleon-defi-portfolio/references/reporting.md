# Reporting and target allocations

## Report contract

Lead with what materially changed and what needs attention. Include valuation currency and time, selected accounts and chains, freshness range and known coverage gaps. Then show gross assets, liabilities, priced net equity, unpriced positions, exposure concentration and access constraints. Each consequential number should be traceable to a source, account and block, or to a stated calculation.

State the denominator for allocations. Net-equity weights can exceed 100% under leverage; negative equity can make those weights misleading. Show gross asset and gross exposure views when needed. Separate token exposure from shared points of failure such as a bridge, staking operator, vault manager, lending market, stablecoin issuer or collateral oracle. Two differently branded tokens can share the same underlying exposure.

A useful attention list is concrete: collateral or debt changed, stale position data, concentration beyond the user's own limit, withdrawal queue delay, unsupported chain, missing cost basis or mismatched source totals. Do not invent urgency or recommend a trade from an arbitrary score.

## Comparing with a target allocation

Start from the user's target, horizon and limits. If a missing limit changes the answer, ask for it while completing the rest of the report.

Show each asset's current weight, its target weight and the gap in the reporting currency. Then explain what stands between the two:

- **Order.** Debt may have to be repaid before collateral can be released. Unstaking or leaving a vault can involve a queue. Assets crossing a bridge are unavailable for a time.
- **Cost.** Estimate fees, price impact and any realized gain, and label them as estimates. Mention that tax can apply without working out the user's position.
- **What isn't known.** List the prices, limits and queue times that would need checking on the day.
- **Leaving things as they are.** Compare the likely benefit with the cost and risk of doing nothing.

The result is a comparison for the user to think about. It contains no recipients, approvals or minimum amounts, and nothing to sign.

## Repeat reports

When the user wants to compare over time, keep the report's scope and method with each dated version so that the comparison stays meaningful. Separate a missed refresh from a zero balance, and mention coverage changes before giving a period result. This skill doesn't schedule or send anything, so never say a recurring report exists unless one was actually created.
