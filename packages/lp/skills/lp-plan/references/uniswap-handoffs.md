# Uniswap handoffs

Choose the simplest current path that preserves the reviewed plan.

## Direct transaction construction

Use current official SDKs and deployments when the wallet runtime can build and decode Uniswap transactions locally. Keep the signer outside the planner. For v4, read pool state through StateView and use the deployed PositionManager action model. Do not reuse v3 calldata.

## Official LP API

The Uniswap Liquidity Provisioning API is an optional unsigned transaction builder. Verify the current contract before use. At the reviewed source version, its LP routes include:

| Intent | Route | Versions |
|---|---|---|
| approvals and permits | `/lp/check_approval` | v2, v3, v4 |
| create concentrated | `/lp/create` | v3, v4 |
| create classic | `/lp/create_classic` | v2 |
| increase | `/lp/increase` | v2, v3, v4 |
| decrease | `/lp/decrease` | v2, v3, v4 |
| claim fees | `/lp/claim_fees` | v3, v4 |
| pool state | `/lp/pool_info` | v2, v3, v4 |

The API returns transaction data; it does not sign or broadcast. Bind the request and response to the plan, decode every returned transaction, and simulate it independently. An API simulation is supporting evidence, not authority.

Preserve these current contract details:

- Amounts are integer strings in token base units.
- A concentrated create uses exactly one of `existingPool` or `newPool` and one of `priceBounds` or `tickBounds`.
- `priceBounds` requires `quotedTokenAddress`. Display the returned adjusted range after tick snapping.
- In Uniswap's own example the bounds are ratios of raw token units, not display prices: for UNI/USDT, `0.00000000000324` means 3.24 USDT per UNI. When the tokens have different decimals, send `tickBounds` from the range helper, or multiply a token1-per-token0 price by `10^(decimals1 - decimals0)`. Compare the returned `tickLower` and `tickUpper` with the plan before signing.
- `newPool.initialPrice` is a `sqrtRatioX96` string, not a decimal price.
- Approval responses contain `transactions[].transaction`, not a bare transaction array.
- Approval responses can contain both onchain approvals and permit data.
- A nonempty KYC or permission warning blocks the action; an empty transaction list alone does not prove eligibility.
- Position identifiers and v4 permit fields have endpoint-specific names. Follow the current API schema instead of normalizing them into one guessed field.
- v2 has no separate fee claim. A v3 decrease built by this API can bundle fee collection, so do not schedule a duplicate claim without decoding the payload.

Do not hardcode the API host, chain list, or endpoint contract as timeless. Load API keys from the runtime secret store. Retry only idempotent reads or transaction-building requests. Never let API retry logic resubmit a wallet transaction.

## Uniswap interface link

For a manual wallet handoff, the planner may generate a link to the Uniswap position creation interface. The link prefills terms; it does not approve, sign, submit, or prove a position was created.

The create route is `https://app.uniswap.org/positions/create`, which now redirects to `/positions/add/new` and keeps the query. It accepts the protocol version (`protocolVersion`, default v4), chain, currencies in either order (the app sorts them into token0 and token1), fee data, range state, deposit state, and an optional v4 hook. The range is `minTick` and `maxTick`; the app ignores `minPrice` and `maxPrice` and opens its own default range. Check this contract against the interface's [`urlParsers.ts`](https://github.com/Uniswap/interface/blob/main/apps/web/src/features/Liquidity/parsers/urlParsers.ts) before use. On 2026-12-24 Uniswap's planner skill still showed the price fields.

Use the bundled helper to avoid malformed JSON query values. Pass it the `tickLower` and `tickUpper` printed by `range.mjs`. The app may leave the deposit amount empty, so have the user enter and check it:

```bash
node scripts/uniswap-link.mjs --help
```

Show the full URL and the bound plan together. Before the user signs, recheck the interface's displayed chain, tokens, amounts, price orientation, snapped range, fee, hook, spender, recipient, minimums, deadline, and native value. A changed interface quote expires the plan.

Current primary references:

- [Uniswap AI liquidity planner](https://github.com/Uniswap/uniswap-ai/tree/main/packages/plugins/uniswap-driver/skills/liquidity-planner)
- [Uniswap AI LP integration](https://github.com/Uniswap/uniswap-ai/tree/main/packages/plugins/uniswap-trading/skills/lp-integration)
- [Uniswap LP API guide](https://developers.uniswap.org/docs/liquidity/liquidity-provisioning-api/integration-guide)
