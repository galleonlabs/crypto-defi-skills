# Authoritative state

Use the account or subaccount address whose state matters. The API wallet is a signer, not the account. Querying its address can return an empty account that looks flat.

## Core reads

Every account-scoped read in the [Info endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint) docs, rechecked live on mainnet 2026-12-13:

| Question | Read |
|---|---|
| Account mode | `userAbstraction`. `userDexAbstraction` is still documented but the API rejected it on 2026-12-13 |
| Address role: user, agent and its master, vault, sub-account and its master | `userRole` |
| Extra signing key besides the address's own | `userAuthState`; `slhPubKey` is `null` when none is set |
| Sub-accounts and their balances | `subAccounts` |
| Perp positions and cross margin | `clearinghouseState`, with `dex` where needed |
| Spot balances and holds, including outcome tokens | `spotClearinghouseState` |
| Borrow, supply and health | `borrowLendUserState` plus reserve states |
| Detailed resting orders, triggers, trailing stops | `frontendOpenOrders`; `openOrders` lacks trigger detail |
| Order lifecycle | `orderStatus` by client order ID or order ID, `historicalOrders` |
| Fills | `userFills`, `userFillsByTime`, paginated and deduplicated by trade ID; both leave out TWAP trades |
| TWAP slice fills | `userTwapSliceFills` (2000 most recent) or `userTwapSliceFillsByTime`, keyed by `twapId` |
| Funding | `userFunding`, preserving account sign |
| Sends, transfers, withdrawals, deposits, liquidations | `userNonFundingLedgerUpdates`; send entries carry the signed nonce |
| Fee tier, base rates and volume | `userFees` |
| Action budget | `userRateLimit` |
| Per-market allowance and leverage | `activeAssetData` |
| Builder approvals | `approvedBuilders`, `maxBuilderFee` (`builder`) |
| Vault deposits and vault state | `userVaultEquities`, `vaultDetails` |
| Staking | `delegations`, `delegatorSummary`, `delegatorHistory`, `delegatorRewards` |
| Referral state and claimable rewards | `referral` |
| Sampled account value and PnL | `portfolio` |
| HIP-3\* venue approvals (testnet) | `userStarState` |
| Market mark and metadata | `metaAndAssetCtxs`, `meta`, `outcomeMeta` |

Time-ranged responses are bounded. Paginate from the last returned timestamp and deduplicate records that share the boundary.

Vault equity is shown before the leader's profit share. When the follower's current `pnl` in `vaultDetails` (send `user`) is positive, a full withdrawal pays the leader `leaderCommission` of it: 10% on the large user vaults checked on 2026-12-25, 0 on HLP.

## Account modes

Standard mode isolates spot and each perp DEX balance. Unified and portfolio modes use spot clearinghouse balances across products, so a single DEX state is incomplete. Portfolio mode also needs current borrow/lend state and its combined liquidation ratio.

Query every DEX, not only those with a position or order, because idle collateral shows only on its own DEX; the `allDexsClearinghouseState` feed returns them all at once. A default-DEX-only check can miss HIP-3 exposure. Report which scope each read covered: default-DEX perp equity is not unified-account value, and an account-value denominator observed today does not establish historical percentage returns.

## Reconciliation

For an order action, combine:

1. `orderStatus` for each client order ID or order ID.
2. Detailed open orders for resting, trigger, reduce-only, and grouping state.
3. Fills since the send time for executed size, price, fee, and trade ID.
4. Account positions and balances for net exposure.

No one source proves the whole outcome. If they disagree, report an incident state and keep every raw timestamp.

## Freshness

Each read carries network, request, server or payload time where available, local receive time, and maximum accepted age. Mixed-time snapshots disclose their skew. Do not compute a precise liquidation or open-risk verdict from states observed far apart.
