# Sources and verification

Reviewed 2026-09-05. Guidance is independently authored; provider runtimes and signer code are not copied into this package. Provider feature availability, tool catalogs, endpoints and versions can change. Live credentials, wallet setup and paid requests were not exercised.

## Official documentation

- [Alchemy AI agents](https://www.alchemy.com/ai-agents): provider product scope and official tool links.
- [Alchemy DeFi agent overview](https://www.alchemy.com/overviews/defi-ai-agents): architecture context, separate data/custody/policy/payment layers.
- [Alchemy MCP](https://www.alchemy.com/docs/alchemy-mcp-server): OAuth Streamable HTTP endpoint, app selection, read/admin/wallet tool distinctions.
- [Alchemy CLI](https://www.alchemy.com/docs/alchemy-cli): supported configuration variables and machine-readable command surface.
- [Alchemy Agent Wallets](https://www.alchemy.com/docs/agent-wallets): session custody, expiry, capabilities and smart-wallet execution limits.
- [Alchemy x402](https://www.alchemy.com/docs/x402-payments): quote inspection and bounded provider-managed payments.
- [Coinbase for Agents](https://docs.cdp.coinbase.com/x402/agentic-accounts/coinbase-for-agents): isolated account portfolio and x402 payments from the retail USDC balance on Base (checked 2026-10-19).
- [Coinbase Wallet MCP](https://docs.cdp.coinbase.com/coinbase-for-agents/wallet-mcp/skill.md): current wallet tool discovery and x402 scope (checked 2026-11-13).
- [Coinbase CLI and remote MCP](https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp): remote harness allowlist, portfolio/key onboarding and supported operations.
- [Wallet MCP installation](https://docs.cdp.coinbase.com/coinbase-for-agents/wallet-mcp/references/install.md): hosted endpoint, client setup and OAuth connection (checked 2026-12-20).
- [Wallet MCP approval mode](https://docs.cdp.coinbase.com/coinbase-for-agents/wallet-mcp/references/approval-mode.md): approval link and status readback in approval mode only (checked 2026-11-13).
- [Wallet MCP modes and the Payments MCP migration](https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/wallet-mcp): approval, headless and Local Agent Wallet sessions, and the 15 January 2027 withdrawal deadline (checked 2026-12-20).
- [Hermes upstream](https://github.com/NousResearch/hermes-agent/tree/2e24e06e): native home/skills and MCP configuration. The consuming project owns runtime installation and integration validation; this package does not fork Hermes.

## Reviewed public distributions

| Package | Version | Evidence |
| --- | --- | --- |
| `@alchemy/cli` | 0.31.0 | npm metadata; Node >=22; scratch install `agent-prompt` and help matched the documented commands and flags (checked 2026-12-13) |
| `@coinbase/coinbase-cli` | 0.0.11 | npm tarball, MIT, Node >=22; inspected bundled configuration and stdio server; `mcp --help`, initialize and tools/list executed without credentials or account calls (checked 2026-12-13) |
| `awal` | 2.12.1 | historical npm tarball inspection; Coinbase is retiring this CLI, withdrawal deadline 15 January 2027; OS-based storage inspected, no portable profile override established |
| `@coinbase/payments-mcp` | 1.0.5 | npm tarball; installer generates Node plus installed `bundle.js` stdio config and downloads a separately versioned runtime; installer not executed; being retired with the same deadline |

Coinbase CLI 0.0.11 discovery returned 37 tools (0.0.7 returned 32). Only initialize, notification and tool-list messages were sent, from an empty scratch configuration directory. Its configuration supports `COINBASE_CONFIG_DIR` and `COINBASE_ENV`; OS keyring service is `coinbase-cli` with secrets keyed by environment name, so profile integration requires unique environment names. No existing credential files or account state were read. The `live-` environment prefix resolves to official production endpoints; this is configuration behavior, not authority to trade.

Tarball integrity (npm metadata):

- `@alchemy/cli@0.31.0`: `sha512-r/RPyx/Ll+snoe+cD+8/cXn9z+NjjWyenIcap2v1xJ01QL+mKjrayr/cmJjY1wMUhcNJ/7h/FgRdusAE14YfEg==`
- `@coinbase/coinbase-cli@0.0.11`: `sha512-S5CQdXkRnETjNMby9ynSncZ2vbrV7hjrdaOCOIhyCdDGYZOsqgTGDaeudDanFnU03AegAYUBCXYtdpZcDbgNJQ==`
- `awal@2.12.1`: `sha512-z4whchSMbUhDuhwoI/+7vZ1ArwG9e8C9yIX9Y3W+JXJkR3E95iIZ1vIBZ6nPWSzakCw21YuZhFvOpGKEXtN6kQ==`
- `@coinbase/payments-mcp@1.0.5`: `sha512-SqUAAyn8VLNaSIoGj20dhnqXB1mNSr08fMSlxuk5Ztep/E2iqgKJC6qMm31deqjWZfpBtI6qMdzyUxbIfs/Cjg==`

## Validation boundary

The local diagnostic uses standard EVM JSON-RPC reads and is tested against deterministic provider fixtures, including HTTP 402, rate limits, wrong chain, malformed state, oversized responses and secret-bearing exceptions. Those checks do not certify a production provider or wallet. Package validation covers frontmatter, version agreement and self-contained local links; it is not a measured skill-routing benchmark.

## Primitive expansion - 2026-09-05

Expand official DeFi tool selection, Hermes progressive disclosure and EVM/Solana transaction context. The [research ledger](https://github.com/galleonlabs/crypto-defi-skills/blob/0fb6faf/docs/research/report-source.md) records primary sources, public discovery and untested access paths. No authenticated financial actions were performed for this release.

## Minara workflow review

Reviewed [Minara skills at b93aba1](https://github.com/Minara-AI/minara-skills/tree/b93aba1029827c37cf5ad82b19bfa8c289912091) on 2026-09-05 as research input. Add scoped CLI/session recovery, lazy authentication and explicit vendor-wallet isolation checks. These are independently authored procedures, with primary references inside each affected skill. No Minara CLI, hosted service, code or installer is bundled.

## galleon-coinbase-agentkit-readiness

Reviewed 2026-09-27. Recipes target CDP SDK v2 account APIs and the current AgentKit EVM provider interface. Record the installed exact versions at use time; no unpinned dependency is installed by this skill.

- [Coinbase AgentKit repository](https://github.com/coinbase/agentkit): framework integration and wallet/action provider separation; Node.js 22+ for current TypeScript quickstart.
- [EVM provider implementation](https://github.com/coinbase/agentkit/blob/main/typescript/agentkit/src/wallet-providers/cdpEvmWalletProvider.ts): environment names and initialization lifecycle. Inspect the installed revision before calling it.
- [CDP SDK](https://github.com/coinbase/cdp-sdk): installed types and existing-account retrieval.
- [API Key Wallet quickstart](https://docs.cdp.coinbase.com/wallets/quickstart/api-key-auth): separate creation, funding and transaction operations; none is a readiness test.
- [Wallet MCP installation](https://docs.cdp.coinbase.com/coinbase-for-agents/wallet-mcp/references/install.md): current wallet connection procedure, separate from CDP/AgentKit account lookup (checked 2026-11-13).

## Release verification 2026-09-27

AgentKit upstream EVM provider source was inspected: `configureWithWallet` retrieves an account when an address is supplied and creates one otherwise. The readiness procedure avoids calling it as a generic probe. Package checks, CLI catalog/show tests and canonical skill validation passed. No authenticated CDP account, wallet creation, signing, funding or paid capability was exercised.

## Wallet and simulation surface review, 2026-10-08

Current [wallet models](skills/galleon-defi-infra/references/wallets.md) and [primitive tool wiring](skills/galleon-defi-infra/references/primitive-tools.md) record migrated Coinbase Wallet MCP, WalletConnect implicit funding/session behavior, Alchemy write-method boundaries and Tenderly context/coverage limits. Official documentation/source was reviewed; no wallet or paid provider was connected for this update.

## Coinbase wallet documentation refresh, 2026-11-13

On this date the former Agentic Wallet CLI/MCP quickstarts and x402 wallet page returned 404 and no retirement notice was published. Coinbase has since announced one; the [2026-12-20 recheck](#upstream-recheck-2026-12-20) replaces this entry's guidance. The Coinbase account MCP's current allowlist now includes Hermes; do not apply its historical exclusion to Wallet MCP or supported account clients. No account, session or financial action was exercised.

## Upstream refresh, 2026-12-13

- `@alchemy/cli` 0.24.0 to 0.31.0. The documented commands and flags used here (`evm network list --search`, `evm block`, `agent-prompt`, `auth login --device-code`, `wallet connect --mode session`, `wallet status --verify`, `x402 request --estimate`) are unchanged. The [CLI documentation](https://www.alchemy.com/docs/alchemy-cli) states there is no default network; neither 0.24.0 nor 0.31.0 reads `ALCHEMY_NETWORK`, so that claim was removed. 0.31.0 adds opt-out telemetry (`ALCHEMY_TELEMETRY_DISABLED`).
- The [Alchemy MCP tool list](https://www.alchemy.com/docs/alchemy-mcp-server) now documents admin, RPC and data groups; the previously cited wallet submission and session tools are not listed. Hermes guidance names current admin tools and still excludes any wallet tool a server exposes.
- `@coinbase/coinbase-cli` 0.0.7 to 0.0.11. `coinbase mcp`, `coinbase env <name> --key-file`, `COINBASE_CONFIG_DIR`, `COINBASE_ENV`, the `coinbase-cli` keyring service and `live-` prefix resolution are unchanged. 0.0.11 refuses to persist secrets without an OS keychain unless `--allow-plaintext-secrets` is passed; the [Coinbase MCP headless guide](https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp) recommends runtime `COINBASE_KEY_ID`/`COINBASE_KEY_SECRET` instead.
- npm latest for `awal` is 2.12.3 and `@coinbase/payments-mcp` is 1.0.5, with no npm deprecation flag on either. Neither was reinstalled or re-inspected.
- Hermes documentation moved to [hermesagent.com](https://hermesagent.com/docs/user-guide/features/mcp); the former `hermes-agent.nousresearch.com` pages redirect there. The documented `hermes mcp add --url --auth oauth`, `trust: untrusted` and `tools.include`/`resources`/`prompts` keys are unchanged.

## Upstream recheck, 2026-12-20

- Coinbase's [Wallet MCP page](https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/wallet-mcp#migrate-from-payments-mcp) announces that Agentic Wallet (also called Payments MCP) and the `awal` CLI are being retired, with a 15 January 2027 deadline to withdraw funds. Wallet MCP is a different wallet; connecting it moves nothing. The old quickstart URLs now redirect there instead of returning 404.
- The same page compares three modes. Only approval mode sends a link for each write. A headless agent wallet writes at once within a saved limit, and a Local Agent Wallet signs with a local key and has no user spending limit.
- Hermes [`a34cd92`](https://github.com/NousResearch/hermes-agent/commit/a34cd92a89c6e0a1fd9978b374aa819298f67ca7) made `hermes mcp test` exit 1 on a failed connection and 3 for an unknown server.
- [Morpho's MCP page](https://docs.morpho.org/developers/agents/mcp/) sends production agents to its Read API.
- No account, session, wallet or financial action was exercised.
