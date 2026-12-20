# Hermes wiring

Use [upstream Hermes](https://github.com/NousResearch/hermes-agent) as the agent runtime. Install this skill folder in the active Hermes profile's skills directory; keep its references and scripts together. Isolate the DeFi profile with its own home, credentials and `SOUL.md` rather than changing another assistant's identity. Follow the runtime's current install and model/provider setup before declaring the profile usable.

Hermes supports `HERMES_HOME`, native skills and `mcp_servers` configuration. Select the intended profile explicitly and inspect the installed version's commands before applying an example. Discover the installed release's commands with `hermes mcp --help`. For an explicitly selected OAuth provider, native `hermes mcp add <name> --url <url> --auth oauth` handles transport discovery and the interactive authorization flow. Alchemy's documented endpoint is `https://mcp.alchemy.com/mcp`. A client configuration example from another harness is not directly interchangeable with Hermes YAML.

A restricted server entry has this shape after native setup:

```yaml
mcp_servers:
  alchemy:
    url: https://mcp.alchemy.com/mcp
    enabled: true
    trust: untrusted
    tools:
      include: [ping, ethChainId, ethGetBlockByNumber]
      resources: false
      prompts: false
```

Use native tool names returned by the server's discovery response. This example is a minimal probe selection, not a complete operating configuration: Alchemy RPC/data also requires selecting the appropriate app. Allow `list_apps` and `select_app` explicitly when needed, review their returned fields locally and avoid displaying cached keys. Do not grant `create_app`, `update_app`, `update_allowlist`, webhook or gas-policy changes, or any wallet tool the server exposes merely to enable research. An empty include list disables all tools; it is not unrestricted access.

Restart/reload the intended profile after changes. Inspect discovered tools and complete a harmless chain/read check. Since [18 September 2026](https://github.com/NousResearch/hermes-agent/commit/a34cd92a89c6e0a1fd9978b374aa819298f67ca7), Hermes `mcp test` exits 0 when connected, 1 when the connection fails and 3 when the server is not configured; older versions exit 0 in every case. A connection is still not a data read: the returned data determines readiness. A CLI available to Hermes' terminal tool is distinct from an MCP server and inherits that process's environment. Keep provider credentials scoped to the selected runtime and never persist them inside skill files.

## Coinbase through the official local MCP

Hermes is on [Coinbase's supported list](https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp) (checked 2026-12-20), so it can connect to `https://agents.coinbase.com/mcp` with OAuth. The local server is the alternative: the reviewed CLI 0.0.11 exposes `coinbase mcp` over stdio without a `--stdio` flag; `coinbase --env <name> mcp` binds one environment. Treat that as a version-specific compatibility observation; confirm the installed CLI's help and discover its actual tools. Tool listing does not prove authenticated account access.

A Hermes entry may use `command: coinbase`, `args: [mcp]` after installing the pinned official CLI. In its `env` set `COINBASE_CONFIG_DIR` to the intended private profile directory and `COINBASE_ENV` to a unique name starting with `live-`, such as `live-defi-demo`. Configure that same environment using `coinbase env live-defi-demo --key-file <private-file>`. Use a unique environment name per profile: CLI 0.0.11's OS keyring keys are scoped by environment name, not by configuration directory. A separate directory alone does not isolate credentials. Without an OS keychain the CLI refuses to save secrets unless `--allow-plaintext-secrets` is passed; Coinbase instead recommends passing `COINBASE_ENV`, `COINBASE_KEY_ID` and `COINBASE_KEY_SECRET` to the MCP process from a secrets manager. Do not write them into Hermes YAML.

Start with the discovered public product-read tools. Add balance/portfolio reads only for an explicitly requested private-account task, using the intended account and scope. Keep the allowlist specific to current tool names and input schemas; old discovery counts are not an installation contract. Exclude account/environment changes, orders, transfers and payment tools from research configuration. Agentic Wallet is a separate runtime that Coinbase is [retiring](wallets.md); do not wire it into a new profile, and do not claim Hermes profile isolation isolates its OS-level wallet session.
