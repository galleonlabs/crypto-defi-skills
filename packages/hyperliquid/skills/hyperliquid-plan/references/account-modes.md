# Account modes

Query `userAbstraction` for the exact user or subaccount before planning. Current API values include `default`, `disabled`, `unifiedAccount`, `portfolioMargin`, and the discontinued `dexAbstraction`. Verify current meanings in official docs.

## Standard or manual

Spot and each perp DEX keep separate balances. Cross margin applies inside each DEX. Plans must identify the balance that funds the target action. A needed `usdClassTransfer` or `sendAsset` is its own ticket, never part of a trading ticket.

The [official account-mode guide](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/account-abstraction-modes), checked 2026-12-13, recommends Standard for market makers, high-volume automated users, and deployers/builders, documents no daily user-action cap for it, and limits Unified and Portfolio Margin accounts to 50,000 user actions per day. Builder addresses must be Standard to accrue fees. Recheck these before choosing a mode.

## Unified account

Balances for a collateral asset are unified across spot and the relevant perp DEXs. API users read balances and holds from spot clearinghouse state; individual DEX user-state balances may not represent usable equity. Compute the current unified account ratio from the documented formula and all applicable DEX states.

## Portfolio margin

Eligible spot assets, perp positions, borrowable assets, and supplied balances share one portfolio. The plan must read:

- current eligibility and mode
- `spotClearinghouseState`
- every relevant DEX state
- `borrowLendUserState`
- current reserve parameters, caps, LTVs, rates, and oracle inputs
- portfolio margin ratio and fallback conditions

Borrow and supply parameters are mutable. Caps can make behavior fall back to non-portfolio margin. Liquidation order across spot borrow and perp positions may be non-deterministic. Do not reduce this to a single per-position liquidation price.

## DEX abstraction

Treat discontinued DEX abstraction as a legacy state to migrate deliberately through its own ticket. Do not assume its balance movement is intuitive. The `userDexAbstraction` Info read is still documented but the mainnet API rejected it on 2026-12-13; read `userAbstraction`.

## Planning consequence

Every ticket records the observed account mode and expires if it changes. A mode change is its own authority-changing ticket: `userSetAbstraction` signed by the account owner, or `agentSetAbstraction` (`i`, `u`, `p`) signed by an API wallet. Verify the result with `userAbstraction`. Transfers, API-wallet approval and builder approval are likewise separate tickets.

Manual borrowing (Standard and Unified only; Portfolio Margin borrows automatically) has no documented exchange action, so a borrow or repay step goes to the app. If the expected action rate approaches the daily cap, flag the mode and remaining action budget in the ticket; do not silently proceed or switch modes.
