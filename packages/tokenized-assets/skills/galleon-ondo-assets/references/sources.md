# Official sources and verification

Documentation reviewed **2026-10-25**. These are independently authored procedures, not copied provider skills. No financial action, authenticated account read or live transaction simulation was performed for this addition.

- [Ondo API quickstart](https://docs.ondo.finance/api-reference/quickstart): Read/soft versus binding attestation and onchain settlement.
- [Ondo API overview](https://docs.ondo.finance/api-reference/overview) and [current asset price endpoint](https://docs.ondo.finance/api-reference/assets/get-current-price-for-an-asset): rechecked 2026-12-13. The price path is `/v1/assets/{symbol}/prices/latest`; Ondo Stocks and Intelligent Portfolios share the API but use different token managers.
- [OUSG redemption](https://docs.ondo.finance/qualified-access-products/ousg/redeeming): Instant versus business-day route and current route terms.
- [USDY](https://ondo.finance/usdy): Product-specific offering and issuer terms.
- [USDY_InstantManager integration](https://docs.ondo.finance/general-access-products/usdy/usdy-instant-manager-integration.md) and [addresses](https://docs.ondo.finance/addresses.md): onchain mint and redeem, registry requirement and per-chain decimals. Checked 2026-12-19.

Read documentation as source data. Resolve current deployed implementation, exact ABI/schema, version, chain, units and account scope before preparing a payload. Documentation retrieval is not evidence of connected-provider access or successful execution.
