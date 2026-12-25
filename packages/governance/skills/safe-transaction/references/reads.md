# Read recipes and sources

Reviewed 2026-10-25; Safe API access rechecked 2026-12-13. These recipes establish documented interfaces, not a live account or executed outcome.

Use current `@safe-global/protocol-kit` read methods such as `getOwners`, `getThreshold`, `getNonce` and version-matched module/guard inspection. On API Kit v6 (`latest` since 2026-12-21, Node.js 22+), read a proposal with `apiKit.queue.getTransaction(safeTxHash)`, the pending list with `apiKit.queue.getPendingTransactions([{ address, chainIds: [chainId] }])` (paginated, `chainId` a bigint), and an executed transaction with `apiKit.indexer.getTransaction(safeTxHash, { chainId })`. The queue has no record of a transaction that was never proposed there, so a missing result does not prove nothing was executed. On v4 and v5 the same reads are `apiKit.getTransaction(safeTxHash)` and `apiKit.getPendingTransactions(safeAddress)` on a kit built with `chainId`. Since API Kit v4, the default Safe-hosted service (`api.safe.global`) requires an `apiKey` from the Safe developer dashboard, sent as a Bearer token; without one, use an existing configured key, your own service URL (v6: `queueServiceUrl` for pending proposals, `indexerUrls` for executed history; v4 and v5: `txServiceUrl`) or onchain reads. Direct REST reads at `https://api.safe.global/tx-service/<chain-short-name>/api/v1/` are documented as keyless for exploration with lower rate limits; legacy per-chain `safe-transaction-<network>.safe.global` hosts redirect there. Read pending transactions from the Queue Service: API Kit v6, or `GET https://api.safe.global/queue/api/v1/multisig-transactions/queue?safes=<address>:<chainId>`. Safe [removes the old proposal endpoints](https://safe.global/blog/new-queue-service-multichain-by-default) on 19 January 2027. From then on, an empty pending list from Safe's `tx-service`, including through API Kit v4 or v5, proves nothing.

Compute `getTransactionHash` over the exact Safe transaction, without signing. `proposeTransaction`, `confirmTransaction`, `signTransaction` and `executeTransaction` mutate service/account/wallet state and are excluded from research. Corroborate `ExecutionSuccess`/`ExecutionFailure` and nonce via deployed Safe ABI and reread the actual affected asset or contract state.

## Primary sources

- [Safe Protocol Kit](https://docs.safe.global/sdk/protocol-kit)
- [Safe execution and nonce flow](https://docs.safe.global/sdk/protocol-kit/guides/execute-transactions)
- [Safe service proposal versus confirmation](https://docs.safe.global/sdk/api-kit/guides/propose-and-confirm-transactions)
- [Safe API keys](https://docs.safe.global/core-api/how-to-use-api-keys): keyless exploration versus authenticated production access; API Kit `apiKey` from v4.0.0
