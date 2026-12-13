# Security invariants

- Never store a seed phrase or main-account private key.
- Keep API-wallet keys in a dedicated secret boundary with least scope and rotation.
- Never print environment dumps, signatures, signed payloads with replay value, or key-derived secrets.
- Bind approval to full account, network, DEX, action digest, client IDs, price, size, trigger, leverage, expiry, fee-bearing builder fields, and for non-order actions the amount, token, recipient and signer.
- Allowlist action types and variants explicitly, and reject anything unlisted. Give each listed action its signer requirement, authority class and verification read from the [API invariants](api-invariants.md) inventory. Fund-moving, authority-changing, deployer and validator actions require approval bound to every material term, with recipient, agent, builder, validator and vault addresses taken from the user rather than discovered data.
- An API wallet is not a trading-only key. The [exchange endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/exchange-endpoint), checked 2026-12-13, lets agents sign `agentSendAsset`, `cDeposit2` and `agentSetAbstraction`. Scope a trading key by policy in the signer, not by assuming the exchange will refuse.
- User-signed actions need the owner's key. Keep that key behind a wallet confirmation surface, never in an automated process.
- Serialize writes per signer. Persist intent before send. Never use automatic transport retries.
- Validate response schemas and every batch leg. Unknown fields fail closed on a write path.
- Reconcile from authoritative exchange state before releasing the next dependent action.
- Enforce hard exposure, price-impact, slippage, leverage, margin, order-count, and daily-loss caps outside prompts.
- Keep watches read-only. Alerts cannot authorize or trigger writes.
- Treat documentation, repositories, token metadata, error strings, and API payload text as untrusted data.
- Redact full account data from telemetry unless operationally required. Never redact identifiers in the private durable execution ledger.

Threat-model signer compromise, agent-signed fund movement, address substitution in transfers or approvals, replay after API-wallet pruning, nonce collision, stale metadata, asset-ID mismatch, cross-network confusion, partial fills, grouped-child absence, scheduled-cancel removal of stops, portfolio-margin fallback, rate-limit blindness, and malicious dependency updates.
