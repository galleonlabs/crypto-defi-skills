# Action state machine

```text
draft -> reviewed -> approved -> persisted -> sent
sent -> rejected | applied | resting | partially-filled | filled | trigger-wait | unknown
resting/trigger-wait/partially-filled -> reconciled updates
unknown -> found | expired-unconfirmed | unresolved
```

## Before send

Persist ticket revision, action digest, action identity from [the action catalog](action-catalog.md) (client order IDs, nonce), signer, account, network, nonce owner, expiry or nonce deadline, and send intent. The durable record must exist before bytes leave the process.

## Send

Submit once with a finite client timeout. Do not wrap in transport retries. Capture local send time and the raw response or exception.

Interpret top-level action rejection separately from per-order statuses. A batch can contain mixed leg results depending on the client and action semantics; inspect every leg.

## Reconcile

Use the catalog's verification reads. For orders: client order ID or order ID, detailed open orders, fills from the send window, positions, balances, leverage, and margin. For sends, transfers, withdrawals, vaults and staking: the `userNonFundingLedgerUpdates` entry, plus both affected balances. `send` and `spotTransfer` entries carry the signed nonce. A `withdraw` entry appears only after the bridge has paid, with the signed nonce times 1,000 and the amount after the fee. Other entries, including `internalTransfer` from `usdSend`, have no nonce: match type, amount, destination and time. Delegating and undelegating write no entry: read `delegatorHistory`. Persist each observation and its time.

## Unknown result

A timeout, disconnect, 5xx, or exception after transmission means the action may have arrived.

1. Do not resend.
2. Query the action's identity (client order IDs; for a TWAP, its `twapId` in TWAP streams and slice fills; for a trailing stop, its `oid` in open orders; for other actions, the ledger entry described under Reconcile) and the resulting account state.
3. If found, continue from the observed state.
4. If absent, keep the result unknown. Negative reads do not prove non-arrival.
5. Once the signed expiry has passed, repeat reconciliation. The original action is then incapable of late acceptance under the documented expiry rule.
6. Without an expiry, the [nonce guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/nonces-and-api-wallets) accepts a nonce only inside `(T - 2 days, T + 1 day)` of block time `T`. After that window passes, repeat reconciliation. To end it sooner, a `noop` signed by the same signer with the same nonce marks the nonce used; it is a separate write that needs its own approval and proof.
7. Any replacement is a new ticket with fresh client IDs, nonce, expiry, risk sign-off, and approval.

## Done

An action is done only when the exchange record and account state agree on its terminal or resting result and the remaining exposure has verified protection. `expired-unconfirmed` is a terminal uncertainty, not success or rejection.
