# Test matrix

## Identity and numbers

- mainnet and testnet metadata with different asset IDs
- default perps, spot, outcomes, and multiple HIP-3 DEXs
- HIP-3 price precision uses perp limits despite asset IDs above the spot range
- UI name remapping and reverse-map failure
- every supported size precision, price boundary, integer price, negative zero, trailing zeros, and scientific notation rejection
- size rounded down below minimum notional
- margin tier transition at exact lower bounds

## Orders

- action-level reject and per-leg error
- GTC resting, ALO crossing reject, IOC full and partial fill
- trigger wait, grouped parent wait, sibling cancel, and missing children after partial IOC
- cancel by order ID and client order ID
- fixed-size protection after add and reduce
- full versus partial close orphan handling
- scheduled cancel with and without an open position
- trailing stop with and without activation price, reconciled by `oid` with no client order ID
- TWAP placement and cancel reconciled by `twapId`, including slices filled before cancel
- scale batch with mixed leg results
- modify with and without always-place; fast cancel rejected for a trigger; false flags omitted from the hash
- priority grouping rejected for outcome or mixed-TIF batches

## Non-order actions

- every allowlisted action maps to one signing scheme and signer; an API wallet offered for an owner-only action fails before signing
- send, transfer and withdrawal reconciled by the ledger rules in [API invariants](api-invariants.md); unknown result resolved only after the nonce window or a `noop` on the same signer and nonce
- `agentSendAsset` with a destination other than the source is rejected
- staking queue and lock-up, vault lock-up and leader minimum, sub-account ownership
- outcome split, merge, merge-question and negate amounts, including `null` as max only when approved
- API-wallet approval replacing an unnamed agent, named-agent limits, expiry; builder approval at the active-approval limit
- account-mode change effects on balances, action caps and builder fees
- multi-sig: threshold not met, mismatched nonce or leader, leader that is not an authorized user
- deployer variants with unsorted tuple lists, missing role, and testnet-only actions sent to mainnet

## Delivery

- timeout before send, during send, and after server acceptance
- response lost but order found by client ID
- repeated negative reads before expiry remain unknown
- expiry then clean reconciliation permits a new ticket, never an automatic retry
- two processes contend for one signer nonce
- stale expiry and rate-limit exhaustion

## Account modes

- standard, unified, portfolio margin, legacy DEX abstraction, and unknown future value
- balances split across DEXs and spot
- portfolio borrow caps reached and fallback behavior
- coupled liquidation state and non-deterministic liquidation order

## Streams

- initial snapshot not emitted as new event
- duplicate fill, out-of-order update, silent disconnect, reconnect overlap, uncovered gap, and queue overflow
- compressed `fastAssetCtxs`, `pac`, `sac` and `l2` payloads decoded as raw DEFLATE against the documented sample; `l2` diff removal before upsert
- open candle versus closed candle
- book invalid until fresh snapshot after gap

## Security

- unlisted action type or variant, changed action after approval, mismatched network or account, signer no longer approved, recipient or agent address taken from external data, leaked-secret detector, dependency audit, and malicious text in external metadata

Run unit and fixture tests offline. Any testnet integration write needs explicit authorization, a dedicated account, tight caps, unique client IDs, and complete cleanup proof. Ordinary CI never sends.
