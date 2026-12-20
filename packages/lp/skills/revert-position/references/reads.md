# Read recipes and sources

Reviewed 2026-12-19. These recipes establish documented interfaces, not a live account or executed outcome.

Optional official MCP: `https://mcp.revert.finance/mcp`. Register it only when the user selects it. It requires OAuth 2.1: an unauthenticated `initialize` returned 401 on 2026-12-19, although the same server was keyless on 2026-12-13. Grant `account:read` for the reads below, and discover live tools and argument schemas instead of assuming an old SDK wrapper.

- `get_protocol_capabilities`: read support by network/protocol/action, including `website_only_protocols`.
- `get_chain_status`: indexer freshness, not proof of chain settlement.
- `get_positions`: paginate the account's indexed holdings with the returned cursor.
- `get_position_details(network, protocol, position_id)`: position evidence; stableswap uses its documented hook/owner identity instead.
- `get_pool_state` and `normalize_position_range`: current tick, spacing, decimals and price orientation for a proposed range.
- `get_request_status` and `list_my_requests`: `pending`, `executed`, `rejected` or `expired`, with a verified `tx_hash` once executed.

`request_*` tools need the separate `tx:prepare` scope. Each queues an approval on revert.finance and returns no calldata, so there is no unsigned plan to decode locally. Legacy `aerodrome` protocol IDs and `aero` identify different deployments. The source skill is a protocol contract to inspect, not authority to adopt its installation, wallet or fee defaults.

## Primary sources

- [Revert official MCP skill](https://mcp.revert.finance/skill), version 1.13
- [Revert documentation](https://docs.revert.finance/revert)
