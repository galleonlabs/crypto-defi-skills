# Read a Velocity position

## Identify the deployment and quote unit

Velocity's developer docs do not mention that the exchange is closing. Read the [closure notice](https://velocity.exchange/blog/velocity-perpetuals-exchange-orderly-wind-down) and [FAQ](https://velocity.exchange/blog/velocity-wind-down-faq) first.

The public migration guide covers SDK 0.20.0. The published `@velocity-exchange/sdk@0.27.0` package also contains the following deployment configuration and read methods, checked 2026-12-02. Record the version used for the actual read. [Migration guide](https://docs.velocity.exchange/developers/migrate-from-drift) · [SDK setup](https://docs.velocity.exchange/developers/velocity-sdk/setup)

1. Record the RPC cluster and the owner program of the observed position account. Compare that owner with the Velocity program in the SDK configuration for the cluster. Derive the expected user PDA from the public authority and subaccount on that deployment.
2. Select the SDK configuration for the same cluster. Read its `QUOTE_MINT_ADDRESS` and compare it with the mint on the observed spot market 0 account. Velocity mainnet-beta uses USDT and devnet uses dUSDT. Legacy Drift mainnet used USDC. Six decimals or a familiar symbol cannot identify a mint.
3. If either program or mint differs, return the expected and observed identities and stop before reporting quote-denominated collateral, margin or settlement. If the current accounts are unavailable, state which read is missing.

## Read at a known slot

Use an existing read-only client or decode account data with the deployed program’s matching IDL. Capture the slot and check that `await client.subscribe()` returns true before using cached state. Read the target market with `getPerpMarketAccountOrThrow(marketIndex)` and its oracle with `getMMOracleDataForPerpMarket(marketIndex, slot)`. Use the matching SDK’s `User` risk methods and BN precision constants. Close the subscription when the read finishes. [Velocity SDK](https://docs.velocity.exchange/developers/velocity-sdk)

Velocity documents its program source repository as private. If raw layout evidence required for a particular decode is unavailable, report the missing evidence. The migration guide and the published SDK are public. [Developer guide](https://docs.velocity.exchange/developers)
