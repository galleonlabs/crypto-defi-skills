# RPC and Alchemy

For EVM reads, choose the required chain and explicit endpoint before collecting balances or contract state. Pin comparable reads to the same block. A recent block does not prove finality, archive support, simulation support or provider independence. Verify these separately when the task needs them; public fallbacks must agree on chain ID and have their own rate limits.

Alchemy offers both a hosted MCP and an official CLI. The [MCP documentation](https://www.alchemy.com/docs/alchemy-mcp-server) specifies Streamable HTTP at `https://mcp.alchemy.com/mcp`, with OAuth 2.1 PKCE. Do not invent an API-key header for that connection. Use `select_app` before RPC/data tools. The server includes account administration such as app creation, allowlist, webhook and gas-policy changes, so connection alone must not expose every tool as an approved read.

The [CLI documentation](https://www.alchemy.com/docs/alchemy-cli) reads `ALCHEMY_API_KEY` from the environment for direct API access. Leave its `--api-key` flag alone: a key on the command line ends up in shell history and the process list. There is no default network: pass `-n, --network` to every chain command. These are distinct from MCP OAuth. For scripts, use `--json --no-interactive`; the installed CLI's `agent-prompt` and help describe its actual surface. Verified package: `@alchemy/cli@0.31.0`, Node 22 or later. It sends opt-out usage telemetry linked to the Alchemy account; set `ALCHEMY_TELEMETRY_DISABLED=1` when the operator opts out. `alchemy init` and `alchemy install` change agent client configuration, so they are not readiness checks.

```bash
alchemy --json --no-interactive evm network list --search base
alchemy --json --no-interactive evm block latest --network base-mainnet
alchemy --json --no-interactive agent-prompt
```

An operator can authorize browser login with `alchemy auth`, or remote login with `alchemy auth login --device-code`. Do not print an API key or use `--reveal` in agent diagnostics. `DEFI_RPC_URL` is this pack's endpoint variable, not an Alchemy-defined variable; store the selected full URL privately rather than passing it in command arguments.
