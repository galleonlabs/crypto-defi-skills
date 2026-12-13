# Read recipes and sources

Reviewed 2026-10-25; Safe API access rechecked 2026-12-13. These recipes establish documented interfaces, not a live account or executed outcome.

Use current `@safe-global/protocol-kit` read methods such as `getOwners`, `getThreshold`, `getNonce` and version-matched module/guard inspection. API Kit can retrieve `getTransaction(safeTxHash)` and pending transactions from the selected chain service. Since API Kit v4, the default Safe-hosted service (`api.safe.global`) requires an `apiKey` from the Safe developer dashboard, sent as a Bearer token; without one, use an existing configured key, a custom `txServiceUrl` or onchain reads. Direct REST reads at `https://api.safe.global/tx-service/<chain-short-name>/api/v1/` are documented as keyless for exploration with lower rate limits; legacy per-chain `safe-transaction-<network>.safe.global` hosts redirect there.

Compute `getTransactionHash` over the exact Safe transaction, without signing. `proposeTransaction`, `confirmTransaction`, `signTransaction` and `executeTransaction` mutate service/account/wallet state and are excluded from research. Corroborate `ExecutionSuccess`/`ExecutionFailure` and nonce via deployed Safe ABI and reread the actual affected asset or contract state.

## Primary sources

- [Safe Protocol Kit](https://docs.safe.global/sdk/protocol-kit)
- [Safe execution and nonce flow](https://docs.safe.global/sdk/protocol-kit/guides/execute-transactions)
- [Safe service proposal versus confirmation](https://docs.safe.global/sdk/api-kit/guides/propose-and-confirm-transactions)
- [Safe API keys](https://docs.safe.global/core-api/how-to-use-api-keys): keyless exploration versus authenticated production access; API Kit `apiKey` from v4.0.0
