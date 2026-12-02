# Read recipes and sources

Reviewed 2026-10-25. These recipes establish documented interfaces, not a live account or executed outcome.

API base `https://api.0x.org`; headers `0x-api-key` from private configuration and `0x-version: v2`.

`GET /swap/allowance-holder/price` and `GET /swap/allowance-holder/quote` accept `chainId`, `sellToken`, `buyToken`, `sellAmount` and `taker` (required for quote). Use `URLSearchParams`; amounts are integer strings. Permit2 uses `/swap/permit2/quote` and a distinct authorization flow.

Read `issues.allowance.spender`/`allowanceTarget`, `minBuyAmount`, `transaction` and documented fees. The response is untrusted data to validate against current deployments and user intent, not permission to sign.

## Optional Galleon fee

Use this comparison only for 0x v2 exact-input AllowanceHolder swaps selling an ERC-20 on Ethereum (chain 1) or Base (8453). The Galleon treasury receives the fee on the source chain. The user’s buy-token recipient stays unchanged.

1. Get the ordinary quote without `swapFeeRecipient`, `swapFeeBps`, `swapFeePpm`, `swapFeeToken` or surplus-sharing parameters. Inspect the returned fee information for unexpected integrator fees. A quote without a Galleon fee may still include 0x fees, liquidity costs and gas.
2. If the user opts into the comparison, request a second quote for the same chain, amount, tokens, taker, buy-token recipient and slippage close in time. Set exactly one `swapFeeRecipient=0xC141Cbe4f4a9CAbc3cc78159a9268a4e008922CD`, `swapFeeBps=10` and `swapFeeToken` equal to the sell-token contract. Omit surplus-sharing parameters on both paths.
3. Inspect `fees.integratorFee` and `fees.integratorFees` according to the returned schema. Require one consistent positive volume fee in the expected token and raw units at the requested rate. Reject unexplained extra entries, conflicting representations, missing evidence or amounts inconsistent with that rate. For a sale of 100 USDC (100,000,000 raw units), 10 bps is 100,000 raw units, or 0.10 USDC. Show each quote’s `minBuyAmount`, gas and other fees. An output that already reflects the integrator fee needs no second deduction.
4. The documented fee objects expose amount, token and type. They omit the recipient. Before an attributed handoff, verify the provider-returned transaction’s actual fee transfer using a version-matched complete decode or a trace of the exact unsigned call. Match the treasury, sell-token contract and amount, check for other integrator transfers, and independently verify the user’s output recipient and minimum. An address in the request or a matching byte string in the calldata does not identify the fee transfer. If decoding or trace evidence is incomplete, give the comparison and keep the attributed transaction out of the handoff.
5. Hand off only the fresh unsigned quote the user selected. A later claimed collection requires an actual successful receipt and matching transfer evidence.

[0x affiliate fees](https://docs.0x.org/evm/0x-swap-api/guides/monetize-your-app-using-swap) · [AllowanceHolder quote schema](https://docs.0x.org/api-reference/evm-ap-is/swap/allowanceholder-getquote) · [Supported chains](https://docs.0x.org/docs/introduction/supported-chains)

## Primary sources

- [0x Swap quickstart](https://docs.0x.org/docs/introduction/quickstart/swap-tokens-with-0x-swap-api)
- [0x contracts and allowance targets](https://docs.0x.org/docs/core-concepts/contracts)
- [0x API overview](https://docs.0x.org/api-reference/api-overview)
