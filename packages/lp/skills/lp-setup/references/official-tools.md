# Official tools for lp-setup

Provider access is optional. Reuse a suitable tool already configured by the user; installing this skill neither connects a service nor grants wallet authority. Resolve current tool schemas and deployments before use. The linked provider surfaces were reviewed on 2026-09-05, and Revert and Balancer again on 2026-12-19; dated versions are evidence, not claims about the latest release.

## Connect only what the first task needs

| Requested result | Optional maintained surface | First useful evidence |
| --- | --- | --- |
| Uniswap interface handoff | Official `liquidity-planner` | Correct pool and review link |
| Uniswap unsigned construction | `lp-integration` and LP API, or protocol SDK | Supported chain/action and decoded unsigned response |
| Aerodrome pools or positions | Sugar CLI/SDK | Bounded read with clean diagnostics |
| Indexed LP analytics or approval requests | Revert MCP (OAuth 2.1) | Granted scopes, capabilities, chain freshness and one read |
| Curve liquidity | Official SDK and existing RPC | Exact factory family, pool and amount units |
| Balancer withdrawal | Official exit guide and existing RPC | Vault generation, pool state and any gauge balance |
| Public farm screening or VFAT positions | VFAT website or VFAT MCP | Dated filtered view or service status and one read, without wallet connection |

If the user chooses upstream Uniswap skills, select only the needed one through the harness or `npx skills add Uniswap/uniswap-ai --skill liquidity-planner`. Installing it does not supply a wallet or execution service. Hosted LP construction uses `https://liquidity.api.uniswap.org` with `UNISWAP_API_KEY` as a backend `x-api-key` header. An absent key blocks that API, not RPC reads or an interface handoff. Keep keys out of URLs, bundles and evidence; check account terms, quotas and fees.

For user-selected Sugar access, the reviewed invocation is:

```sh
uvx --from git+https://github.com/velodrome-finance/sugar-sdk.git@v0.4.2 sugar pools --help
uvx --from git+https://github.com/velodrome-finance/sugar-sdk.git@v0.4.2 sugar pools --chain=8453 --limit=3
```

Configure `SUGAR_RPC_URI_8453` privately when needed. v0.4.2 is the latest tag and predates the Aero launch, so treat it as a legacy Aerodrome/Velodrome reader. On 2026-12-13 both commands ran cleanly on the default RPC, while a v0.4.1 run printed path-chunk RPC errors (including HTTP 429) on stdout ahead of the JSON and still exited zero: partial output fails complete discovery. Keep stdout and stderr and rerun with a suitable RPC. No signer is needed for help or pool reads.

If Revert is selected, register its URL using the harness's supported remote-MCP settings and let the user complete the OAuth 2.1 consent. Ask for `account:read`; approval requests need the separate `tx:prepare` scope, which the user must choose. An unauthenticated call returned 401 on 2026-12-19. Read `get_protocol_capabilities` and `get_chain_status` before a relevant query. Reads, approval requests and wallet submission are separate capabilities. Never enable every tool as read-only: each `request_*` call queues an approval with the provider.

VFAT public screening requires no wallet. If VFAT is selected, its documented MCP at `https://mcp.vfat.io/mcp` was keyless on 2026-12-13 (server 0.2.0); read `get_vfat_service_status` and one bounded read first. Its `quote_*` tools return unsigned calldata. `prepare_*` tools store an ERC-8410 plan and return a reference to it (URL, digest and size) for a wallet that supports that standard; use the matching `quote_*` tool when you need calldata to decode. Neither is wallet authority. No wrapper-SDK distribution was verified. Record each connection as documented, discovered, read-tested or unavailable, with costs, supported custody and fallback; installing another stack is not required to complete supported reads.

## Official sources

- [Uniswap AI](https://developers.uniswap.org/docs/uniswap-ai/overview) and [LP API integration](https://developers.uniswap.org/docs/liquidity/liquidity-provisioning-api/integration-guide).
- [Aerodrome/Sugar integration](https://github.com/velodrome-finance/docs/blob/main/content/sdk.mdx), [Sugar SDK](https://github.com/velodrome-finance/sugar-sdk) and [Slipstream deployments](https://github.com/aerodrome-finance/slipstream#deployments).
- [Revert agent interface](https://mcp.revert.finance/skill); optional remote MCP at `https://mcp.revert.finance/mcp`, which requires OAuth 2.1.
- [Curve SDK](https://github.com/curvefi/curve-js) and [Balancer manual exit guide](https://github.com/balancer/exit-ui/blob/main/MANUAL_EXIT.md), for withdrawals only.
- [VFAT documentation](https://github.com/vfat-io/vfat-docs); role-specific [VFAT guidance](vfat.md) covers Sickle permissions and fees.
