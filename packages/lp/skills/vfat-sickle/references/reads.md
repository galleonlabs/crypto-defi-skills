# Read recipes and sources

Reviewed 2026-10-25. These recipes establish documented interfaces, not a live account or executed outcome.

Read-only entry points: `https://vfat.io/yield` for farms and the user's public portfolio view. Official source docs describe Sickle strategy batching and fee bases.

Optional official MCP: `https://mcp.vfat.io/mcp` (Streamable HTTP, no key required). Register it only when the user selects it and discover live tools. On 2026-12-13 (server 0.2.0) it advertised yield and pool reads, `get_wallet_portfolio`, `get_position_activity`, `get_vfat_service_status`, and builders that neither sign nor broadcast. Its `quote_*` tools return unsigned calldata. `prepare_*` tools store an ERC-8410 plan and return a reference to it (URL, digest and size) for a wallet that supports that standard; use the matching `quote_*` tool when you need calldata to decode. Indexed results are not a chain reread; check service freshness and completeness fields.

Resolve current contracts through those sources, then use verified ABIs over the user's configured RPC. Record chain, Sickle, owner, LP/farm identities, strategy and registry-approved targets. Public page data and a verified ABI supply read evidence; MCP quote output is an unsigned proposal, not authority or settlement evidence.

For a route with principal P and rewards R, compute each fee against the documented base separately. Preserve raw token amounts and prices before comparing values. If the UI or MCP cannot expose the exact route or fee recipient, an unsigned action remains incomplete rather than assuming zero cost.

## Primary sources

- [VFAT Sickle ownership and strategies](https://github.com/vfat-io/vfat-docs/blob/main/sickle.md)
- [VFAT fee bases](https://github.com/vfat-io/vfat-docs/blob/main/fees.md)
- [VFAT APR definitions](https://github.com/vfat-io/vfat-docs/blob/main/aprs.md)
- [VFAT MCP server](https://docs.vfat.io/mcp/)
