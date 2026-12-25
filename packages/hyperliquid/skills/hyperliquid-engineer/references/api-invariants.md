# API invariants

Verify exact payloads against the current official docs and maintained SDK before implementation.

## Endpoints and identity

- `/info` requests are unsigned reads.
- `/exchange` actions are signed writes.
- Mainnet and testnet use different endpoints and identities.
- Perp, spot, HIP-3, and other asset classes use different ID spaces.
- UI names can differ from wire names.

The [official asset-ID guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids), checked 2026-12-13, gives:

- HIP-3 builder perps: `100000 + perp_dex_index * 10000 + index_in_meta`. Discover DEX order through [`perpDexs`](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/perpetuals) and the market index through that DEX's `meta`.
- Spot: `10000 + spotInfo["index"]` from `spotMeta`. A spot pair ID differs from a token ID and varies by network.
- Outcomes: `encoding = 10 * outcome + side` from `outcomeMeta`; coin `#<encoding>`, token `+<encoding>`, asset ID `100000000 + encoding`.

Resolve all identities from metadata and assert the reverse mapping before sending. Choose price precision by product class, not numeric asset-ID range: HIP-3 perps use perp decimal limits although their IDs exceed 10000. Python SDK 0.24.1 fixed its slippage helper for this case.

## Signing

Hyperliquid has two schemes: L1 actions (`sign_l1_action`, msgpack hash with nonce, optional vault address and `expiresAfter`) and user-signed EIP-712 actions (`sign_user_signed_action`, carrying `hyperliquidChain` and `signatureChainId`, no `expiresAfter`). Field order, msgpack encoding, address case, decimal formatting, vault address, nonce, network source, and expiry affect the signature. Prefer the official SDK. Manual signing requires parity fixtures for every action and network.

Action inventory from the [exchange endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/exchange-endpoint), deployer pages and Python SDK 0.24.1, checked 2026-12-13:

| Scheme | Signer | Actions |
| --- | --- | --- |
| L1 | API wallet or owner | `order`, `modify`, `batchModify`, `cancel`, `cancelByCloid`, `scheduleCancel`, `twapOrder`, `twapCancel`, `trailingStop`, `updateLeverage`, `updateIsolatedMargin`, `topUpIsolatedOnlyMargin`, `noop` |
| L1 | API wallet, by agent variant | `agentSendAsset` (destination equals source), `cDeposit2`, `agentSetAbstraction`, `agentEnableDexAbstraction` (deprecated) |
| L1 | Owner; docs silent on agents | `vaultTransfer`, `subAccountTransfer`, `subAccountSpotTransfer`, `createSubAccount`, `hip3LiquidatorTransfer`, `userOutcome`, `reserveRequestWeight`, `setReferrer`, `claimRewards`, `evmUserModify`, `gossipPriorityBid` |
| L1 | Deployer, sub-deployer or validator role | `spotDeploy`, `perpDeploy`, `activateOutcomeDeployer`, `outcomeDeploy`, `CValidatorAction`, `CSignerAction`, `validatorL1Stream`, `authorizeAqav2Role` |
| User-signed | Owner only | `usdSend`, `spotSend`, `sendAsset`, `sendToEvmWithData`, `withdraw3`, `usdClassTransfer`, `cDeposit`, `cWithdraw`, `tokenDelegate`, `approveAgent`, `approveBuilderFee`, `userSetAbstraction`, `userDexAbstraction`, `convertToMultiSigUser` |
| Envelope | Authorized user or its API wallet as leader | `multiSig` wrapping any action; every action of a multi-sig user goes through it |

The HIP-3 deployer page comments `hip3LiquidatorTransfer` as user-signed while the exchange page shows an L1 shape without `hyperliquidChain`; resolve it against the current SDK or docs before signing. SDK 0.24.1 has no helper for `twapOrder`, `twapCancel`, `trailingStop`, `userOutcome`, `cDeposit`, `cDeposit2`, `cWithdraw`, `agentSendAsset`, `sendToEvmWithData`, `hip3LiquidatorTransfer`, `reserveRequestWeight`, `topUpIsolatedOnlyMargin`, `claimRewards`, `activateOutcomeDeployer`, `outcomeDeploy`, `validatorL1Stream` or `authorizeAqav2Role`. The user-signed ones among them have no SDK EIP-712 type to test parity against; treat their typed-data definition as unverified until an official source supplies it. Deployer actions require lexicographically sorted tuple lists before signing.

API wallets sign for a user, subaccount, or vault. Account reads use the represented address; `userRole` on an address reports whether it is an agent and for whom. Nonces are tracked per signer, so concurrent processes sharing a signer need one atomic nonce allocator and durable ownership.

The [official nonce guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/nonces-and-api-wallets), checked 2026-12-13, requires a nonce inside `(T - 2 days, T + 1 day)`, with `T` the block's Unix millisecond timestamp, and stores the 100 highest nonces per signer; each new nonce must exceed the smallest stored nonce and must never have been used before. Validate clock skew and expiry before signing, and serialize allocation across all processes using that signer. A `noop` marks its nonce used and can retire a pending action signed with that nonce by the same signer.

Do not reuse a deregistered API-wallet address. Its stored nonce history may be pruned, enabling replay of old signed actions.

## Numbers

Wire prices and sizes are decimal strings. Apply current price significant-figure and decimal limits. Round size down to current `szDecimals`. Validate minimum notional (a reduce-only perp order that closes the whole position is exempt) and the applicable margin tier after rounding.

## Orders

Each `order` and `modify` leg has a unique 128-bit client order ID. Model action-level rejection, per-leg error, resting, full fill, partial fill, trigger wait, parent wait, cancellation, and unknown transport result.

A `trailingStop` is its own action with `retracement` (`pct` or `px`) and optional `activationPx`; it carries no client order ID or limit price and returns an `oid` to reconcile. `twapOrder` likewise has no client order ID and returns a `twapId`. Grouping may be `na`, `normalTpsl`, `positionTpsl` or a priority `{"p": rate}`. `modify` flag `a` and cancel flag `f` must be omitted when false, or the hash is rejected.

Non-order writes reconcile through state: in `userNonFundingLedgerUpdates`, `send` and `spotTransfer` entries carry the signed nonce, `withdraw` entries carry it times 1,000 and appear only after the bridge pays, and other entries, including `internalTransfer` from `usdSend`, have none; approvals, modes and roles through `maxBuilderFee`, `userAbstraction`, `userRole` and `subAccounts`.

## Reads and streams

The Info endpoint docs list 57 request types across the main, perpetuals and spot pages, plus `userStarState` and `gossipPriorityAuctionStatus` on the deployer and priority-fee pages. The WebSocket docs list 27 subscriptions; `allMids` and `allDexsAssetCtxs` are deprecated in favor of `fastAssetCtxs` and `pac`. All but `userAuthState` were exercised against mainnet on 2026-12-13; it was read on 2026-12-25. `userDexAbstraction` was rejected by the API despite being documented, and `recentTrades` and `exchangeStatus` work but appear only in the rate-limit page. Page size differs by read: 500 elements or distinct blocks in general, 2000 for fills by time (latest 10000 kept) and 5000 candles; ledger updates returned 2000 on 2026-12-19. Continue from the last timestamp until a page adds nothing new.

`expiresAfter` is part of signing for supported L1 actions. A stale expiry can consume extra rate-limit weight. User-signed actions do not all accept it.

## Account modes

Support standard, unified, and portfolio margin as different normalized state variants. Under unified or portfolio mode, individual perp DEX balance state may be incomplete; spot and borrow/lend state become load-bearing.

## Limits

Load current IP, address, open-order, daily action, WebSocket, and in-flight limits from official docs or current API state. Batches count differently for IP and address budgets. Cancellation capacity may differ from placement capacity. `reserveRequestWeight` buys address capacity, and stale `expiresAfter` cancellations consume extra weight.
