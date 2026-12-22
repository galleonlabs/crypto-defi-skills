---
name: galleon-defi-yield
description: "Use when comparing savings and strategy vaults, working out what pays a yield, or checking how and when money could leave, across Pendle, Yearn, Spark, Morpho, Euler and Ethena. Read-only research."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# DeFi yield research

Compare vault shares, savings tokens and tokenized yield on one basis. This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

Read [protocol notes](references/protocol-notes.md) for the chosen product and version. Read [workflows](references/workflows.md) for vault mechanics, maturity and exit questions, and cases that are easy to get wrong.

Use what the user has already told you, and ask only for a missing detail that changes the result.

## Workflow

1. Resolve chain, contract and version, underlying asset, share token, accounting asset and holder. For Pendle resolve SY, PT, YT, market and exact maturity together. A familiar token symbol does not prove a vault's origin or how it can be redeemed.
2. Read current assets and shares, conversion and preview values, holder-specific limits, liquidity, fees, queue or cooldown status, strategy allocation, curator and admin powers, and where the rate comes from. Keep APY observation period, compounding, fees, rewards and points separate. Missing yield is unknown, not zero; historical rates are not guaranteed future returns.
3. Compare net outcomes over the user's actual horizon. Distinguish assets from shares, and accounting principal from raw receipt tokens. A vault's assets under management are not immediately withdrawable cash. Show early-exit price risk, maturity, exposure to underlying losses and each step before money arrives.
4. Explain the exit: which routes exist, what limits them today, how long they take, what they cost and what would have to change for them to work.
5. For something the user has already started, use public records to say which stage it reached: requested, ready to collect, collected or received. An indexer's lag is not failure.

## Output

Show asset identity, observation block or time, how the APY is measured, underlying and strategy exposure, who can change the rules, the net comparison over the horizon, liquidity and the exit route, and what was actually checked. Separate what the documentation says from what was read today.

Borrowing against a vault or PT adds lending risk and needs its own analysis. Boros margin positions are derivatives, not passive deposits.

## Worked comparison

Synthetic observations below illustrate the decision; they are not live quotes.

**Request:** Compare 10,000 USDC for 30 days, excluding incentives. I must withdraw on day 30.

**Available evidence:** Vault base APR 6%, simple ACT/365, 10 USDC total costs; withdrawal available at day 30. PT matures day 90 and advertises 8% implied yield; no day-30 sale price or depth supplied.

**Read sequence:** Read asset and share units, base return basis, withdrawal conditions and all costs; for PT read maturity and an early-sale price that matches the horizon.

**Completed answer:** Vault estimate: 10,000 × 0.06 × 30/365 - 10 = 39.32 USDC net interest. PT maturity yield cannot establish what a day-30 sale would bring. The vault is the only option here with evidence for day 30; its variable rate remains an assumption.

**Changed evidence:** Vault withdrawals become queued past day 30 and PT still has no early-sale price.

**Useful response:** Neither option now has evidence that the money would be back by the deadline. Keep the interest estimate, withdraw the liquidity conclusion and name each missing exit condition.

## Focused skills

For a named protocol, use its focused skill when it is available. This one also works alone.

- `galleon-pendle-maturity`: hold a Pendle PT to maturity or sell early, and what YT is worth.
- `galleon-vault-exit`: how much can leave an ERC-4626 vault, and pending or ready ERC-7540 requests.
- `galleon-yearn-vault`: Yearn V2 and V3 vaults, allocations, queues and loss limits.
- `galleon-spark-savings`: sUSDS and Spark Savings Vaults V2, idle liquidity and large exits.
- `galleon-euler-earn`: EulerEarn allocations, fees, share value and withdrawal queue.
- `galleon-ethena-susde`: sUSDe share value, cooldown and restrictions.
