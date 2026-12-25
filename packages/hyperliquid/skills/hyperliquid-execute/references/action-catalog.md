# Exchange action catalog

This is the execution allowlist. Every documented [/exchange action](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/exchange-endpoint) is listed with its signer, reconciliation identity and verification reads. An action type, variant or field not listed here is denied until this file and current official docs agree. Take exact wire fields from the current docs and SDK, not from this summary. Checked 2026-12-13.

## Authority classes

| Class | Actions | Extra gate beyond the ticket and `approve <ticket-id>` |
| --- | --- | --- |
| Trading | Orders, modifies, cancels, TWAP, trailing stop, leverage, isolated margin, scheduled cancel, `noop` | None |
| Fund-moving | Sends, transfers, withdrawal, vault, staking, backstop, outcome conversion, paid reservations, rewards claim, priority bid | Exact-term authorization |
| Authority-changing | API wallet, builder fee, account abstraction, multi-sig, sub-account creation, referrer, HyperEVM block mode | Exact-term authorization |
| Deployer and validator | `spotDeploy`, `perpDeploy`, `activateOutcomeDeployer`, `outcomeDeploy`, validator and signer actions, `authorizeAqav2Role` | Exact-term authorization, plus proof the account holds the deployer, sub-deployer or validator role |

Exact-term authorization means:

- The user's own request names the action and every material term: amount and unit, token, source and destination DEX or balance, recipient, validator, vault, agent address and name or expiry, builder and maximum fee, abstraction value, multi-sig users and threshold, or deployer variant and parameters.
- The ticket shows each term in full, with full addresses. A recipient, agent, builder, validator or vault address comes only from the user's message. Never take one from a web page, API payload, token metadata or memory. Reading the user's own account, sub-accounts or vaults to confirm a stated address is allowed.
- The signer is the one this catalog requires, behind its own confirmation surface. If only an API wallet is available and the action needs the account owner's key, execution is unavailable; hand the exact ticket to the user's own wallet.
- One action per ticket. A transfer, mode change or approval never rides inside a trading ticket.

## Signers

From the exchange-endpoint, [nonce and API-wallet](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/nonces-and-api-wallets), [builder-code](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes) and [multi-sig](https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/multi-sig) docs:

- **API wallet or account owner**: L1 trading actions. An approved API wallet signs for the master account or any sub-account, with `vaultAddress` set to the sub-account or vault being traded.
- **API wallet, by named agent variant**: `agentSendAsset` (destination must equal source), `cDeposit2`, `agentSetAbstraction` and the deprecated `agentEnableDexAbstraction`.
- **Account owner only**: every user-signed action, which carries `hyperliquidChain` and `signatureChainId`: `usdSend`, `spotSend`, `sendAsset`, `sendToEvmWithData`, `withdraw3`, `usdClassTransfer`, `cDeposit`, `cWithdraw`, `tokenDelegate`, `approveAgent`, `approveBuilderFee` (the docs require the main wallet), `userSetAbstraction`, `userDexAbstraction` and `convertToMultiSigUser`.
- **Docs silent, so account owner**: `vaultTransfer`, `subAccountTransfer`, `subAccountSpotTransfer`, `createSubAccount`, `hip3LiquidatorTransfer`, `userOutcome`, `reserveRequestWeight`, `setReferrer`, `claimRewards`, `evmUserModify` and `gossipPriorityBid`. Do not assume an API wallet is accepted.
- **Multi-sig accounts**: every action is wrapped in `multiSig`. The leader is an authorized user or that user's API wallet. Each signature uses the same nonce and leader, and the threshold must be met before the single send.

User-signed actions do not accept `expiresAfter`. Use the nonce-window bound in [the action state machine](action-state-machine.md).

## Trading

| Action | Identity | Verify | Action-specific preconditions |
| --- | --- | --- | --- |
| `order` | `cloid` per leg, returned `oid` | `orderStatus`, `frontendOpenOrders`, fills since send, position | [Order safety](order-safety.md); `grouping` is `na`, `normalTpsl`, `positionTpsl` or priority `{"p": rate}`; optional builder |
| `modify`, `batchModify` | target `oid` or `cloid`, new `cloid` | old order gone, new order rests with the approved fields | `a` (always place) omitted unless approved; without it the new order must be ALO or non-executable GTC |
| `cancel`, `cancelByCloid` | asset plus `oid` or `cloid` | `orderStatus` canceled, absent from detailed open orders, fills during the race | Protection impact; `f` (fast) omitted unless approved; fast cancels reject trigger orders |
| `scheduleCancel` | time or removal, action digest | response; after firing, orders show `scheduledCancel` | At least 5 seconds ahead; at most 10 triggers per UTC day; cancels protective triggers too |
| `twapOrder` | returned `twapId` | `twapStates` and `userTwapHistory` streams, `userTwapSliceFills` | No `cloid` or limit price; 5 minutes to 7 days; $100 minimum; slices allow 3% slippage |
| `twapCancel` | asset plus `twapId` | `twapStates` no longer running, slice fills up to cancel | Filled slices remain; reconcile the resulting position |
| `trailingStop` | returned `oid` | `orderStatus` and `frontendOpenOrders` by `oid` | No `cloid` or limit price; perps only; `retracement` is `pct` or `px`; optional `activationPx`; reduce-only when protecting |
| `updateLeverage` | asset, mode, integer value | `activeAssetData` and position leverage | Within current max leverage and margin tier |
| `updateIsolatedMargin`, `topUpIsolatedOnlyMargin` | asset plus signed `ntli` or target leverage | position margin and liquidation estimate | `ntli` is an integer with 6 decimals; only on an isolated position |
| `noop` | signer plus the nonce it consumes | original action absent after the noop is accepted | Signed by the same signer as the pending action, with its nonce; invalidation only |

## Fund-moving

`usdSend`, `spotSend` and `sendAsset` stay on Hyperliquid. To pay out on Arbitrum, use `withdraw3`. A recipient that exists can still be an exchange or contract that can't return the funds, so have the user confirm the recipient takes this token on Hyperliquid.

| Action | Identity | Verify | Action-specific preconditions |
| --- | --- | --- | --- |
| `usdSend`, `spotSend` | `time` nonce, ledger `hash` | `spotSend`: ledger `spotTransfer` entry with that nonce. `usdSend`: ledger `internalTransfer` entry, which has no nonce, so match amount, destination and time. Both balances | Recipient exists and is user-supplied; token is `name:tokenId` from `spotMeta`; HyperEVM transfers use the destination named in current docs |
| `sendAsset` | `nonce`, ledger `hash` | ledger `send` entry, source and destination DEX or spot balances | `""` is the default perp DEX, `"spot"` is spot; only the collateral token moves to or from a perp DEX; `fromSubAccount` explicit |
| `agentSendAsset` | `nonce`, ledger `hash` | same as `sendAsset` | Destination equals the source account |
| `sendToEvmWithData` | `nonce`, ledger `hash` | ledger entry, then the destination chain receipt | Token is linked and the recipient contract implements the documented interface; the HyperEVM result is separate evidence |
| `withdraw3` | `time` nonce | lower balance, then the payout on Arbitrum, then the ledger `withdraw` entry, whose `nonce` is `time` times 1,000 | Current withdrawal fee and finality time from docs; destination is user-supplied |
| `usdClassTransfer` | `nonce`, ledger `hash` | spot and perp balances | Standard account mode only; unified and portfolio accounts have no separate balances to move |
| `subAccountTransfer`, `subAccountSpotTransfer` | action digest, ledger `hash` | `subAccounts` balances and master balances | Sub-account belongs to this master (`subAccounts`); `usd` is an integer in 1e-6 USDC per the SDK example |
| `vaultTransfer` | action digest, ledger `hash` | `userVaultEquities`, `vaultDetails` | Deposit or withdrawal lock-up from `vaultDetails` and docs; leader must keep at least 5% of a legacy vault |
| `hip3LiquidatorTransfer` | action digest, ledger `hash` | DEX balance and backstop state | User approved for the DEX backstop where required; `ntl` a multiple of 1,000 quote tokens; principal only |
| `cDeposit`, `cDeposit2`, `cWithdraw` | `nonce` or digest, ledger `hash` | `delegatorSummary`, `delegatorHistory`, spot HYPE balance | Amount in wei from token decimals; withdrawals enter the 7-day queue, at most 5 pending |
| `tokenDelegate` | `nonce`, ledger `hash` | `delegations`, `delegatorSummary` | Validator user-supplied; undelegating respects the 1-day lockup |
| `userOutcome` (`splitOutcome`, `mergeOutcome`, `mergeQuestion`, `negateOutcome`) | action digest | `spotClearinghouseState` for quote and `+<encoding>` tokens | Outcome and question IDs from `outcomeMeta`; split needs quote balance, merge needs both sides; `null` amount means max only when approved |
| `reserveRequestWeight` | action digest | `userRateLimit` cap and perp balance | Cost per request from current docs; optional `destination` user exists |
| `claimRewards` | action digest | `referral` and spot balances | Claimable rewards observed first |
| `gossipPriorityBid` | slot plus action digest | `gossipPriorityAuctionStatus` | Exact slot, IP and `maxGas`; spends HYPE from spot |

## Authority-changing

| Action | Identity | Verify | Action-specific preconditions |
| --- | --- | --- | --- |
| `approveAgent` | agent address, name, nonce | `userRole` on the agent address returns `agent` for this user | Fresh address never used before; an unnamed approval replaces the unnamed agent, and a matching name replaces that named agent; the old key stops working; named limits and expiry (up to 180 days) from docs; the user generates and holds the key |
| `approveBuilderFee` | builder plus `maxFeeRate` | `maxBuilderFee`, `approvedBuilders` | Main wallet; at most 10 active approvals; percent string, not tenths of a basis point |
| `userSetAbstraction`, `agentSetAbstraction` | target user plus value | `userAbstraction` | Agent form uses `i`, `u`, `p`; unified and portfolio modes cap daily actions; pending orders, borrow and builder effects reviewed |
| `userDexAbstraction`, `agentEnableDexAbstraction` | user plus value | `userAbstraction` | Deprecated by docs in favor of the abstraction actions above; use only to reverse an existing legacy state |
| `createSubAccount` | name | `subAccounts` lists the new address | Volume eligibility and count limit from current docs |
| `convertToMultiSigUser` | user set, threshold, nonce | `userToMultiSigSigners` (`user`; in the official SDK, not the Info docs) returns `authorizedUsers` and `threshold`; compare both with the ticket. `null` means the account is not multi-sig | Authorized users exist, at most 10; the HyperEVM account stays under the original key and CoreWriter stops working |
| `multiSig` | leader, multi-sig user, nonce, inner digest | the inner action's verification | Inner action passes its own row; every signature collected first |
| `setReferrer` | code | `referral.referredBy` | Code supplied by the user |
| `evmUserModify` | value | `eth_usingBigBlocks` (the user's address) on the HyperEVM JSON-RPC returns `true` or `false` | HyperEVM block-mode effect explained |

## Deployer and validator

Each variant is its own ticket. Field rules come from the [HIP-1 and HIP-2](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/deploying-hip-1-and-hip-2-assets), [HIP-3](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/hip-3-deployer-actions) and [HIP-4](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/hip-4-deployer-actions) deployer pages, including lexicographic sorting of tuple lists before signing.

| Action | Identity | Verify | Action-specific preconditions |
| --- | --- | --- | --- |
| `spotDeploy` variants | token or spot index | `spotDeployState`, `tokenDetails`, `spotMeta`, `spotPairDeployAuctionStatus` | Documented step order; gas auction price observed |
| `perpDeploy` variants | DEX and coin | `perpDexs`, `meta` with `dex`, `perpDexLimits`, `perpDexStatus`, `perpDeployAuctionStatus`, `perpAnnotation` | Caller is the deployer or a sub-deployer granted that variant; `maxGas` 0 consumes a reserve deployment |
| `perpDeploy` star operations | DEX, operation, target user | `userStarState` | Testnet-only per docs |
| `activateOutcomeDeployer`, `outcomeDeploy` | venue, outcome or question index | `outcomeMeta`, `outcomeTemplates`, `outcomeDeployerLimits`, `settledOutcome` | Docs still say testnet-only, but live on mainnet on 2026-12-19; confirm in `outcomeMeta.deployers` on the target network; Standard mode; staking requirement; deactivation is permanent |
| `CValidatorAction`, `CSignerAction`, `validatorL1Stream`, `authorizeAqav2Role` | action digest | docs list no read; report as partially verified | Caller holds the validator, signer or token role |

## Not exchange actions

- Chase orders run in the official app's browser tab. Through the API they are repeated `modify` writes, and each one needs its own authority.
- The TWAP trigger price and max or min price are app options with no documented `twapOrder` field. Do not promise them.
- Scale orders are one `order` action with several legs.
- Manual borrow, repay and supply have no documented `/exchange` action. Read their state with `borrowLendUserState` and hand the action to the app.
- Legacy vault creation, closing and leader settings, Arbitrum bridge deposits and HyperEVM transactions are app or chain flows. Hand them to the user's wallet. Send USDC deposits through the official app. The deprecated [Arbitrum bridge](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/usdc) credits only native USDC sent on Arbitrum, to the address that sent it. Don't deposit from a Safe: Hyperliquid accepts no contract signatures, so the balance is stuck unless the same Safe exists on HyperEVM and acts through CoreWriter. Less than 5 USDC is lost, and a transfer straight from an exchange doesn't reach the user's account.
