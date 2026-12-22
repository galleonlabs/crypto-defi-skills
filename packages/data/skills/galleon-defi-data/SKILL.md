---
name: galleon-defi-data
description: Judge whether crypto prices, TVL, fees and yields are fresh, correctly identified and comparable, using public CoinGecko and DefiLlama data. Use when checking or reconciling DeFi figures, researching a vault or stablecoin, or explaining why two sources disagree.
license: MIT
compatibility: Needs a session that can read public HTTPS addresses. No account, key or wallet.
metadata:
  author: Galleon Labs
  version: "0.9.0"
---

# DeFi data

Make market and protocol evidence usable without confusing an aggregator's observation with a price someone could trade at, a wallet balance or permission to act.

## Start with a public source

For a first price check, follow [the price check](references/diagnostic.md) and its known Bitcoin example. It validates one timestamped public price and proves nothing wider.

For anything else, resolve the requested identity, then pick the narrowest read from [public sources](references/public-sources.md). If the user already has a data connection in this conversation, use it for the same question. Don't ask them to add a connection, a key or a paid plan, and report what public data can't answer.

## Build the evidence

- Resolve names to provider IDs and, for onchain questions, chain IDs and exact contract or pool addresses. A ticker alone is insufficient; wrapped and bridged assets can differ.
- Select the narrowest query and period that answers the question. Ask for several IDs in one read where the provider allows it. Do not fetch an entire history for a spot lookup.
- Preserve the source address, parameters, provider and chain identity, units, observation time, retrieval time, period or block when supplied, and missing fields.
- For vault, lending or stablecoin comparisons, use [product diligence](references/diligence.md) to identify yield payers, collateral, decision makers, oracle behavior and exit constraints.
- Apply the [methodology checks](references/methodology.md) before comparing TVL, prices, fees or APY. State what the metric includes, what it excludes, and whether sources share an upstream feed.
- Check consequential pool, token and balance facts against chain state at a recorded block when a chain reader is available. A price observation is not a guaranteed fill; a listed pool is not proof of eligibility or safety.

For lending, staking, vaults, derivatives, tokenized assets and portfolio reporting, apply [primitive evidence](references/primitive-evidence.md). Keep protocol versions, accounting units and pending claims explicit.

## Handle gaps without fabricating continuity

Treat null or absent data as unknown; empty search results can mean identity or coverage gaps. Distinguish a network failure, a refusal, rate limiting, a stale timestamp and a genuine zero. On HTTP 401, 402 or 403, stop and say that this figure isn't public. On 429, wait only as long as the reply asks and try once more at most. Retain the previous observation only with its original timestamp and an explicit stale label.

If data freshness, identity or methodology cannot support the requested decision, return the usable evidence and the unresolved requirement.

## Deliver

Return the answer with a compact source record and material limitations. Never call a source working until the requested read has returned valid data.

For conflicting, stale or incomplete observations, use [worked evidence examples](references/worked-examples.md) to check the decision and output before returning it. For a base-yield comparison and a changed-metric failure, see [worked task](references/task-examples.md).

## Related skills

For CoinGecko token research, use `galleon-coingecko-token-research`; for a DefiLlama yield screen, `galleon-defillama-yield-screen`; for a dated price brief or daily history, `galleon-defi-market-snapshot`. This skill also works alone.
