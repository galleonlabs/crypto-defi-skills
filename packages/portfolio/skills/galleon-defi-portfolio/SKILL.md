---
name: galleon-defi-portfolio
description: Reconcile cross-chain DeFi holdings, protocol positions, debt and cash flows into a sourced portfolio report. Use when assessing exposure, net asset value, performance or distance from a target allocation, while avoiding receipt-token double counts and mistaking price changes for profit. Read-only.
license: MIT
compatibility: Needs a session that can read public web and chain data. No key or wallet connection.
metadata:
  author: Galleon Labs
  version: "0.3.0"
---

# DeFi portfolio and treasury

Answer what the selected accounts own, owe and can access, what changed, and what evidence is missing. This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

## Define the scope

Establish included accounts and chains, ownership boundaries, reporting currency, valuation time, comparison period and purpose. Distinguish a watchlist from the user's own holdings. Preserve smart accounts, multisigs, exchange subaccounts and vault positions as separate identities; a private exchange balance can't be inferred from an onchain address.

[Sources and coverage](references/sources.md) says where to read each kind of position and what each source misses. Mark unsupported chains, partial pages, delayed indexers and missing accounts as coverage gaps, not zero balances. For a wallet with hundreds of tokens, follow its [short route](references/sources.md#wallets-with-a-long-token-list) instead of reading every page. Record retrieval time and position observation time separately.

## Reconcile before aggregating

- Identify each position by chain, account, exact token or native asset, protocol deployment, position ID and valuation block or time. A ticker or a logo shared across chains is not an identity.
- Represent quantities as base-unit integers plus decimals, or exact decimal strings. Keep conversion rates, units and sources. Avoid rounding while reconciling raw balances or debt.
- Classify wallet holdings, supplied collateral, borrowed liabilities, LP and vault shares, staking and restaking receipts, locked positions, pending withdrawals and bridges, and unclaimed rewards separately.
- Choose one representation for value: receipt shares or their attributable underlying exposure. Never add both to equity. Break an LP position into underlying exposures for allocation without also counting its total value again. Reconcile overlap between sources and transfers between included accounts.
- Show gross assets, debt and net equity. Keep leverage and notional exposure separate from equity; a derivative's notional is not cash value. Price stablecoins from evidence rather than assuming a dollar peg.

For receipt tokens, debt, pending states and performance calculations, apply [accounting rules](references/accounting.md). Check material quantities and time-sensitive risk against chain or protocol state at a recorded block. Price data gives marks; it does not establish custody or what an exit would pay today.

## Explain changes

Separate deposits and withdrawals, internal transfers, price movement, fees and rewards, debt interest and trading effects. When cost basis or flow history is incomplete, report the change in value with that limitation rather than inventing realized profit or returns. Treat missing prices as unpriced exposure; do not quietly drop an asset from the denominator.

Use [reporting and target allocations](references/reporting.md) to identify concentration, liquidity constraints, debt risk, exit queues and discrepancies. When the user asks about a target split, compare it with leaving things as they are and say what would have to happen first.

## Deliver

Return net equity with its valuation time and coverage, gross assets and debt, allocation and exposure, changes with known flows, material risks and what remains unknown. Name the evidence behind each consequential figure and disclose stale or missing data. Wallet addresses and balances are private to the user: don't put them in anything public.

The [worked portfolio](references/task-examples.md) shows receipt-token deduplication and a missing-price case.
