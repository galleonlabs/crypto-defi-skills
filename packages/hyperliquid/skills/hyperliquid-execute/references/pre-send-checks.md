# Pre-send checks

Run every item immediately before requesting final approval. Record PASS, the exact mismatch, or not applicable with a reason.

1. Ticket ID, immutable action digest, risk sign-off, requested approval phrase, and expiry refer to the same revision.
2. Network and REST endpoint equal the ticket. Mainnet is never inferred. A testnet-only action is never sent to mainnet.
3. User or subaccount address equals the ticket. The signer matches the [action catalog](action-catalog.md): an approved API wallet only for actions the docs let agents sign, otherwise the account owner's own trusted signer behind its confirmation surface. Never an account key held by the agent. For a multi-sig account, the leader and collected signatures cover the same nonce.
4. The action type and variant are listed in the catalog, and every field on the wire is one the ticket shows.
5. Account abstraction mode is unchanged unless the action changes it. Read every balance and margin surface required by that mode.
6. DEX, coin, asset ID, token ID, outcome or question ID, precision, margin table, and market status still match live metadata.
7. For orders: current mid, mark, oracle, spread, and book impact remain within ticket tolerances; size is rounded down, price is valid, notional meets the current minimum (a reduce-only perp order that closes the whole position may be smaller), leverage fits the post-trade margin tier, and available-to-trade covers the action.
8. For other actions: amount, unit and wire encoding match the ticket (wei from token decimals, `ntli` with 6 decimals, integer 1e-6 USDC, percent strings); the source balance covers the amount and fees; documented lock-ups, queues and limits are observed.
9. Fund-moving, authority-changing, deployer and validator actions: every material term came from the user's request, full addresses are shown, and the role or eligibility the catalog requires was read.
10. Live position, order, balance, free margin, borrow state, action budget, and daily risk still pass.
11. The action identity is persisted before send. Every `order` and `modify` leg has a fresh client order ID. `twapOrder` and `trailingStop` carry none: persist the action digest and reconcile by the returned `twapId` or `oid`. Other actions persist the digest and nonce for ledger matching. The nonce belongs to the signer process. Expiry is encoded when the action supports it.
12. The result leaves every open position protected. Partial-fill and unknown-result recovery paths are ready.
13. No earlier write by this signer remains unreconciled.
14. The trusted signer will show or enforce the same target, action, network, account, and digest.

Any failure stops the send. A changed field requires a new ticket or revision and new approval.
