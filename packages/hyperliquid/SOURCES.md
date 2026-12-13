# Sources and provenance

This corpus reorganizes public Galleon Labs operating knowledge around portable user intents. It contains no private keys, addresses, accounts, strategies, production configuration, or transaction history.

## Standards

- [Agent Skills specification](https://agentskills.io/specification)
- [agentskill.sh](https://agentskill.sh/)
- [Cursor Agent Skills](https://docs.grok.com/build/agents-window/skills); the former `cursor.com/docs/skills` URL redirects there.
- [Vercel Labs Agent Skills](https://github.com/vercel-labs/agent-skills), MIT. The discovery publisher follows its public release pattern.

## Hyperliquid

- [Hyperliquid documentation](https://hyperliquid.gitbook.io/hyperliquid-docs), checked 2026-09-04. Current API, account abstraction, portfolio margin, funding, margin, liquidation, order, and WebSocket behavior.
- [Hyperliquid Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/tree/4e436273ab1bec32ca9cd78918f203daaf4fc0a5) 0.24.1, MIT, checked 2026-12-13. Used to verify request construction and signing boundaries. 0.24.1 changes only the slippage helper, which now applies perp price precision to HIP-3 asset IDs.
- [HyperGrok Trading Desk](https://github.com/galleonlabs/hypergrok-trading-desk/tree/c256af8d45fa6acf02e42268440391c7df448030) 1.4.2, MIT. Source for stressed-stop sizing, ticketing, client order IDs, unknown-result recovery, partial-fill protection, monitoring, and review controls.
- [DeFi Native](https://github.com/emlai/defi-native-skill), MIT. Used for funding, balance-sheet, liquidation, and market-structure decomposition.

## Prior skill research

- [Minara AI skills](https://github.com/Minara-AI/minara-skills/tree/b93aba1029827c37cf5ad82b19bfa8c289912091), MIT. Used for confirmation and tool-boundary patterns.
- [BankrBot skills](https://github.com/BankrBot/skills/tree/5fa72464c855c49ef3d6d85846424f61b0f50922). No repository license was present at the reviewed commit, so no Bankr text or code was copied.

## Implementation

The skill routing, references, evaluation cases, TypeScript tools, tests, and package are maintained here. Mutable constants are deliberately absent from executable code. Agents must query current metadata, account state, and official documentation before acting.

## Setup helper

Public read request bodies and network URLs were checked against the [official SDK Info methods](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/hyperliquid/info.py) and [network constants](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/hyperliquid/utils/constants.py) on 2026-09-05. The helper is limited to validator-operated perpetual markets and does not interpret metadata indices as execution asset IDs.

## Official tool reuse (2026-09-05)

The [official Python SDK README](https://github.com/hyperliquid-dex/hyperliquid-python-sdk) and [Info implementation](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/hyperliquid/info.py) ground the optional installation, public metadata example and account/signing identity distinction. Skill-local official-tool guides route compatible integrations to that SDK, and simple public reads to the [official Info endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint). They do not introduce a custom signer, CLI or MCP server. Private-key example configuration from upstream is deliberately not reproduced. SDK installation and public read verification do not authorize API-wallet registration or trading.

A fresh isolated SDK 0.24.0 installation successfully called `Info(..., skip_ws=True).meta()` on mainnet: 233 universe entries and an ETH entry were observed. This proves the public metadata path only; no account, signer, or order was used.

## Primitive expansion - 2026-09-05

Refresh account modes, dynamic asset namespaces, nonce lifecycle and explicit builder fee guidance. The [research ledger](https://github.com/galleonlabs/crypto-defi-skills/blob/0fb6faf/docs/research/report-source.md) records primary sources, public discovery and untested access paths. No authenticated financial actions were performed for this release.

## Minara workflow review

Reviewed [Minara skills at b93aba1](https://github.com/Minara-AI/minara-skills/tree/b93aba1029827c37cf5ad82b19bfa8c289912091) on 2026-09-05 as research input. Reconcile active automation and shared account writers before manual execution; document authorized handoff and outstanding-order recovery. These are independently authored procedures, with primary references inside each affected skill. No Minara CLI, hosted service, code or installer is bundled.

## Public wallet diagnostics - 2026-10-09

The independently authored wallet-audit helper uses the [official Info endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint), [perpetual account and funding schemas](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/perpetuals), [spot balance schemas](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/spot) and [official SDK network constants](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/hyperliquid/utils/constants.py), verified 2026-10-09. The helper preserves inclusive pagination, 2000-row fills responses, the 10000-most-recent-fill retention limit, signed fee/funding denominations and the documented builder-fee inclusion. Public-wallet analytics research prompted this reproducible diagnostic; no competitor code, instructions or signer was copied. The committed example is synthetic, with hand-computed accounting and explicit coverage limits.

## Content maintenance, 2026-10-25

Remove repeated sibling-role handoff manuals, replace cloned full-stack tool guides with focused role references, and bundle the maintained standalone validator. Existing dated discovery and release receipts remain historical evidence; no live provider/account access or financial outcome is inferred from this cleanup.

## Upstream recheck, 2026-12-13

Rechecked the [official documentation](https://hyperliquid.gitbook.io/hyperliquid-docs/llms.txt), [Python SDK 0.24.1](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/releases/tag/0.24.1) and public Info reads. A fresh isolated SDK 0.24.1 installation called `Info(..., skip_ws=True).meta()` on mainnet and observed 235 universe entries, including ETH. The bundled market snapshot and a zero-address wallet-audit capture also succeeded. No account, signer or order was used.

Added from current documentation: outcome asset IDs from `outcomeMeta` ([asset IDs](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids)), the separate `trailingStop` action with no client order ID or limit price ([exchange endpoint](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/exchange-endpoint)), agent-signable non-trading actions such as `agentSendAsset`, `cDeposit2` and `agentSetAbstraction`, and the 60-second idle WebSocket close ([timeouts and heartbeats](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/websocket/timeouts-and-heartbeats)). Account-mode values and the 50,000 daily user-action limit, the nonce window and 100-nonce set, HIP-3 and spot asset-ID formulas, Info pagination and fill limits, 20-level `l2Book`, and builder-fee units were unchanged.
