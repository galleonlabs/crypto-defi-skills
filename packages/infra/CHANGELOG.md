# Changelog

## 0.4.12 - 2026-12-28

- Alchemy CLI: keep the key in `ALCHEMY_API_KEY`. The `--api-key` flag leaves it in shell history and the process list.

## 0.4.11 - 2026-12-25

- Wallet MCP: a request ID can belong to a write that was already sent, because only approval mode waits for the user. Say how to read the mode. Coinbase's approval page still describes one mode.
- Wallet MCP can read other wallets where that is enabled. Where it is not, a headless session returns its own wallet instead, so check the resolved address.
- AgentKit's network ID for Base is `base-mainnet`; `base` is the CDP SDK and Wallet MCP value.
- The Alchemy CLI still lists `evm simulate`, but it calls methods Alchemy retired on 30 September 2026.

## 0.4.10 - 2026-12-20

- Say that Coinbase is retiring Agentic Wallet, Payments MCP and the `awal` CLI, with a 15 January 2027 deadline to withdraw funds. Earlier guidance told agents to keep those wallets and not to move anything.
- Separate the three Wallet MCP modes. Only approval mode asks the user about each write; a headless or Local Agent Wallet session writes at once.
- `doctor` reports the chain it found when it does not match the one you asked for.
- `presence` no longer lists `ALCHEMY_NETWORK`, which the Alchemy CLI does not read.
- Correct the Hermes `mcp test` exit codes, its access to Coinbase's remote server, and Morpho's production route.
- Omit unused source maps from the npm package.

## 0.4.9 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.4.8 - 2026-12-13

- Verify Alchemy CLI 0.31.0 and Coinbase CLI 0.0.11. Drop the unsupported `ALCHEMY_NETWORK` variable from setup guidance, and note Alchemy telemetry opt-out and Coinbase's keychain requirement.
- Name current Alchemy MCP admin tools in the Hermes allowlist guidance, and point Hermes docs at hermesagent.com.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.4.7 - 2026-11-17

- Drop the Coinbase AgentKit readiness compatibility claim about an offline helper the skill does not ship.

## 0.4.6 - 2026-11-16

- Remove the untested `galleon-coinbase-agentkit-readiness` evals/evals.json from the shipped skill folder; the pack's tested routing and behavior evals cover that skill.
- Restore this changelog's version order.

## 0.4.5 - 2026-11-13

- Replace unavailable Agentic Wallet quickstarts with current Wallet MCP setup and approval references.
- Preserve legacy CLI inspection while distinguishing connection, scoped reads, pending approvals and completed writes.
- Correct the account MCP's stale Hermes exclusion and add synthetic wallet-readiness exercises.

## 0.4.4 - 2026-11-11

- Point Coinbase agent and API-key wallet links, and Hermes docs links, at their current URLs.

## 0.4.3 - 2026-10-25

- Remove generic task scaffolding and superseded Hermes/CLI tool-count snapshots while retaining account-isolation and readiness requirements.
- Reuse one maintained skill-file reader so show rejects symlinked skill roots, directories and files consistently.

## 0.4.2 · 2026-10-19

- Record that Coinbase for Agents now documents x402 payments from the retail USDC balance on Base.

## 0.4.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.4.0 - 2026-10-08

- Document the Coinbase Wallet MCP migration and native wallet/session authority boundaries.
- Flag WalletConnect implicit bridging and Alchemy state-changing contract calls.

## 0.3.0 - 2026-09-27

- Add `galleon-coinbase-agentkit-readiness` with official provider recipes, evidence outputs and failure cases.

## 0.2.3 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.2.2 - 2026-09-06

Add Codex discovery metadata, a more precise routing description and a concrete read-only readiness example.

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.2.1 - 2026-09-05

Add scoped CLI/session recovery, lazy authentication and explicit vendor-wallet isolation checks.

## 0.2.0 - 2026-09-05

Expand official DeFi tool selection, Hermes progressive disclosure and EVM/Solana transaction context. Preserve standalone MIT and attribution notices in every package and skill archive.

## 0.1.0

- Publish the independently installable `galleon-defi-infra` skill for RPC, Alchemy, Coinbase managed access, payments and Hermes wiring.
- Add a bounded read-only EVM chain/freshness diagnostic and credential-presence report with secret-safe output.
- Document verified upstream commands and limits, including Coinbase remote harness restrictions and separate account/wallet x402 availability.
