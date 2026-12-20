# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-payments/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

The [x402 v2 reference](skills/galleon-defi-payments/references/x402-v2.md) was checked against official protocol documentation on 2026-09-21. This is documentation and synthetic-case validation, not a payment execution test.

## Ethereum agent tool review, 2026-10-08

The [galleon-sablier-streams](skills/galleon-sablier-streams/references/modules.md) and [galleon-superfluid-streams](skills/galleon-superfluid-streams/references/operations.md) sources cover version-specific official procedures, exact amount scales, rights, prerequisites and recovery. Documentation was researched and synthetic cases were added; no financial operation or connected-provider simulation was performed.

## ERC-20 receipt reconciliation

Reviewed on 2026-11-22 using the [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20), [execution API schemas](https://github.com/ethereum/execution-apis) and [Circle’s deployment list](https://developers.circle.com/stablecoins/usdc-contract-addresses). On Base, a public receipt and matching canonical and finalized headers identified a native USDC transfer of 600000 raw units in [this transaction](https://basescan.org/tx/0xee9b0ca7d51ebf9d51c09a384665c3fe9cd38c717c47179e94136afae60589fd). The expected terms of that smoke check came from the public event. Invoice acceptance and an independent commercial obligation were outside that observation.

## Upstream recheck, 2026-12-13

- The [x402 v2 specification](https://github.com/x402-foundation/x402/blob/main/specs/x402-specification-v2.md) and [HTTP transport](https://github.com/x402-foundation/x402/blob/main/specs/transports-v2/http.md) still use protocol version 2, CAIP-2 networks and the `PAYMENT-REQUIRED`, `PAYMENT-SIGNATURE` and `PAYMENT-RESPONSE` headers. The [`auth-capture` scheme](https://github.com/x402-foundation/x402/blob/main/specs/schemes/auth-capture/scheme_auth_capture.md) was added in May 2026 and revised to v1.1 in August 2026; the x402 reference now separates its held, captured, voided, refunded and reclaimed states.
- [Base transaction finality](https://docs.base.org/specifications/transactions/transaction-finality) moved from its former network-information path and still describes staged L2 inclusion, L1 batch inclusion and L1 batch finality.
- Sablier skills, Flow/Lockup deployment guides and Superfluid `@sfpro/sdk` guidance were rechecked against their official repositories. No payment, stream or signature was executed.

## Upstream recheck, 2026-12-20

- The x402 specification lives in [x402-foundation/x402](https://github.com/x402-foundation/x402); `coinbase/x402` now describes itself as a development fork. Links here point at the specification's home.
- Coinbase is [retiring Agentic Wallet, Payments MCP and the `awal` CLI](https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/wallet-mcp#migrate-from-payments-mcp), with a 15 January 2027 deadline to withdraw funds.
