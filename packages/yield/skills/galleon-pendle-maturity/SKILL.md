---
name: galleon-pendle-maturity
description: "Use when weighing a Pendle PT or YT: what it returns if held to maturity, what selling early would give up, or what a matured position pays. Read-only."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# Pendle maturity

Answer for one exact **chain, market, SY, PT and YT**. A token ticker plus a date is not enough. PT is a claim measured in the market's accounting asset; it is not always a dollar or one unit of the receipt token. This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

## Establish the instruments

Find the market in the [public data](references/worksheet.md), then confirm it on the contract: `readTokens()` returns SY, PT and YT in that order, and `expiry()` gives the maturity. Judge expiry by the chain's block time. Identify the SY accounting asset, the token a redemption pays in, its exchange rate, and any withdrawal limit or cooldown in the underlying protocol. An advertised PT rate is not a dollar guarantee.

Keep PT principal, YT's yield before expiry and LP inventory apart. An LP token is not a PT balance, so work out what removing it would return first. If tokens are posted as collateral elsewhere, leaving also depends on the health of that loan.

## Compare the three paths

- **Hold PT:** work out the return in the accounting asset from the price actually paid and the time left. Take off gas, fees and redemption costs. Annualizing close to expiry can make a tiny gain look attractive. Mention depeg, underlying protocol and redemption risk.
- **Sell before expiry:** market data gives a rate for the pool, not a sale price for a particular size. Read the [exact-size figure](references/worksheet.md#what-a-sale-of-one-size-returns) from Pendle's read-only contract. Pendle's web quote services also build a transaction, so don't call them. If the contract can't be read, ask for the amount Pendle's own app shows, or give the pool's figure and label it as indicative. A thin pool can make the real sale materially worse than the displayed price.
- **Redeem:** before expiry, redemption takes equal amounts of PT and YT; PT alone is not enough. After expiry, PT redeems without YT. Include any cooldown in the underlying protocol. YT stops earning at expiry; yield and rewards it had already accrued are counted separately.

Show every path in the same accounting asset. Points and rewards go on their own line, not in the guaranteed return. Rolling over is an exit plus a new purchase with a new maturity and new risk, so treat it as a separate question.

## Answer

Return the comparison, the exact market and chain, the block or time, the figures used with their source, the assumptions, and what is still missing. Say which figures are a displayed rate, which were read from the chain and which came from the user.

The [worksheet](references/worksheet.md) has the data addresses and a worked comparison.
