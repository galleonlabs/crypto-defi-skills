# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-security/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities and live schemas before use.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement.

## Minara workflow review

Reviewed [Minara skills at b93aba1](https://github.com/Minara-AI/minara-skills/tree/b93aba1029827c37cf5ad82b19bfa8c289912091) on 2026-09-05 as research input. Verify full recipient provenance and nested beneficiaries against address poisoning; extend offline review cases. These are independently authored procedures, with primary references inside each affected skill. No Minara CLI, hosted service, code or installer is bundled.

## Token diligence

[Primary sources and research credit](skills/galleon-defi-security-token-diligence/references/tools.md) document Agent Chud's prompt and the official Ethereum, OpenZeppelin, Uniswap, Pons, Robinhood Chain and provider guidance reviewed on 2026-09-06. Instructions and deterministic helpers are independently authored. Synthetic fixtures establish local behavior, not token safety or live financial execution.

## Content maintenance, 2026-10-25

Remove repeated task-routing/persona scaffolding while retaining focused approval and token-control examples and their failure cases. Existing dated discovery and release receipts remain historical evidence; no live provider/account access or financial outcome is inferred from this cleanup.

## Upstream refresh, 2026-12-13

- Safe API Kit source (`packages/api-kit/src/SafeApiKit.ts`, npm 5.0.4) throws unless `apiKey` is set for `api.safe.global`; the transaction review reference now says so and links [Safe API keys](https://docs.safe.global/core-api/how-to-use-api-keys).
- Hermes docs links moved to `hermesagent.com`, which the former `hermes-agent.nousresearch.com` pages redirect to; the MetaMask address-poisoning article moved from `support.metamask.io` to `support.metamask.com`.
- Tenderly tool names (`set_active_project`, `simulate_transaction`, `get_simulation_exposure_changes`, `get_simulation_balance_changes`) and the keyless GoPlus token-security route were rechecked and are unchanged. No authenticated call was made.
