---
name: galleon-ethena-susde
description: "Use when reviewing sUSDe: its share value in USDe, whether a cooldown applies today, pending exits, or restrictions. Not for issuing USDe or locked campaigns. Read-only."
license: MIT
compatibility: "Needs a session that can read public web and chain data. No account, key or wallet."
metadata:
  version: "0.5.0"
  author: "Andrew Wilkinson and Galleon Labs"
---

# Ethena sUSDe review

This skill only reads and explains. It never prepares, signs or sends a transaction, and doesn't write transaction data for someone else to sign.

## Resolve the token

Identify the chain, the exact sUSDe token, the holder, and the amount and unit in question. Staking USDe, issuing or redeeming USDe with Ethena, and locked campaigns are different things. Holding USDe or sUSDe does not make someone eligible to redeem with the issuer, and neither redeems directly for dollars.

Read the verified contract that is live now. Older audit repositories contain earlier versions of the same functions.

## Read shares and cooldown

Read `asset()`, decimals, `balanceOf(owner)`, `convertToAssets`, the holder's limits, `cooldownDuration()`, `cooldowns(owner)` and `silo()`. Check whether a staking restriction applies to the holder. Keep three amounts apart: shares in the wallet, USDe already waiting in the silo, and USDe that has arrived.

1. **`cooldownDuration()` decides the exit, so read it first.** At 0, which has been the setting since 2026-11-26 (block 26498715), shares redeem directly and anything already in the silo can be released at once. When it isn't 0, a direct redemption fails even though `maxWithdraw` still shows the full balance, and an exit starts with a cooldown request instead. Ethena can switch it back, so give the block with the answer.
2. **`cooldowns(owner)` shows a pending exit:** when it ends and how much USDe is waiting. A new request adds to the amount and moves the end date for all of it.
3. **Selling on an exchange is a separate route** with its own price, fees and depth. A cooldown estimate is not a sale quote.

## Worked decision

Synthetic figures. 1,000 shares convert to 1,080 USDe. With a cooldown of 0, 600 shares are worth 648 USDe, paid directly. With a cooldown, asking for the same 600 shares would put about 648 USDe on hold and leave 400 shares worth 432 at the same rate; nothing is ready until the end date. Don't report 1,080 in the wallet plus 648 waiting. If another request moves the end date, use the new date for the whole amount.

Give the period behind any yield figure, and explain that rewards arrive gradually. Neither the rate nor the redemption value is promised. The risks of USDe itself and the contract's power to restrict holders still matter when its price is close to a dollar.

## Answer

Return the block, shares and assets, cooldown setting, any pending exit with its end and amount, restrictions, and what that means for the question. A request made is not USDe received. If the user says they have already left, check the receipt, the pending amount and the balance that arrived.

[Documentation behind this skill](references/sources.md). Checked 2026-12-19; the cooldown still read 0 on 2026-12-22. Read live values each time.
