# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-routing/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Protocol workflow sources, checked 2026-09-27

- [uniswap-swap primary sources](skills/uniswap-swap/references/recipes.md)
- [lifi-cross-chain primary sources](skills/lifi-cross-chain/references/recipes.md)

## Ethereum agent tool review, 2026-10-08

[Agent route lifecycles](skills/galleon-defi-routing/references/agent-lifecycles.md) records Across amounts/embedded-action recovery, Socket deposit-address boundaries and Aave signed-order stages from current primary sources. No financial actions, paid quotes or signing were performed for this update.

## Protocol workflow review, 2026-10-25

Each protocol procedure bundles its exact read recipes and dated primary source list. This review checked official documentation and source; it did not authorize accounts or test signing, trading, voting or settlement.

- [0x swap](skills/zerox-swap/references/reads.md)
- [1inch swap](skills/oneinch-swap/references/reads.md)
- [CoW order](skills/cow-order/references/reads.md)
- [Jupiter swap](skills/jupiter-swap/references/reads.md)
- [Relay bridge](skills/relay-bridge/references/reads.md)
- [Across bridge](skills/across-bridge/references/reads.md)
- [Circle CCTP](skills/circle-cctp/references/reads.md)

## LCX Liberty DEX procedure, 2026-11-17

Contributed by LCX. Documentation was checked against the live API without a key and a non-production instance; router selectors were recomputed from their signatures. No account authorization, signing or financial action was tested.

- [LCX Liberty DEX swap](skills/lcx-liberty-swap/references/reads.md)
- [LCX Liberty DEX handoff check](skills/lcx-liberty-swap/references/handoff.md)

## Upstream currency review, 2026-12-13

Checked official docs, npm registry versions, GitHub releases and unauthenticated read-only probes. No key, signing or financial action was used.

- [Relay quote v3 migration](https://docs.relay.link/references/api/api_guides/migrating-to-quote-v3): `/quote/v3` requires `x-api-key` and returns flat steps; `/quote` and `/quote/v2` retire on 2027-02-23.
- [Across API](https://docs.across.to/llms.txt): keys come through a reviewed request form; the old `docs.across.to/ai-agents` pages redirect to the introduction. [`maxFee`](https://docs.across.to/api-reference/v1/quotes/post) falls back to 5000 bps when unset.
- [1inch x402](https://business.1inch.com/portal/documentation/payment-methods/x402): keyless API requests receive an HTTP 402 pay-per-call offer.
- [CCTP V1 (Legacy) deprecation](https://developers.circle.com/cctp/migration-from-v1-to-v2): V1 `depositForBurn` disabled outside Noble from 2026-12-01.
- [LI.FI rate limits](https://docs.li.fi/api-reference/rate-limits), [Uniswap quote schema](https://developers.uniswap.org/docs/api-reference/aggregator_quote) and [CoW SDK v10](https://github.com/cowprotocol/cow-sdk/releases/tag/cow-sdk-v10.0.0).

## SATSWAP procedure, 2026-12-25

Contributed by the operator of SATSWAP. Quotes and transaction bytes were checked against the live service, and swaps were simulated against Base state. No signing or financial action was tested.

- [SATSWAP swap](skills/satswap-swap/references/reads.md)
- [SATSWAP handoff check](skills/satswap-swap/references/handoff.md)
