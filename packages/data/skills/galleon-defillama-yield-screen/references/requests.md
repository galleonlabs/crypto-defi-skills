# Bounded yield retrieval

Checked 2026-12-22. Two public DefiLlama addresses cover this screen without an account:

| Read | Address | Limits |
| --- | --- | --- |
| Every pool, one snapshot | `https://yields.llama.fi/pools` | About 12 MB; allow 20 seconds and up to 25 MB |
| One pool's history | `https://yields.llama.fi/chart/{pool}` | At most three histories |

[DefiLlama marks both as deprecated](https://api-docs.defillama.com/) and says they will close. Send no credentials, follow no redirects and don't retry automatically.

If the snapshot stops answering, say that a screen of every protocol isn't possible, so nothing you return is "the best". Offer up to three venues instead: ones the user names, or large ones for that asset and chain, described as examples. Read each one's current rate from the protocol's own public data or contract, and give the source, the time and how the rate is calculated. Never fill the gap with a remembered yield or a headline rate from a search result.

## Filter the snapshot

Apply these in order and count what each step excludes:

1. Project slug, only when the user names one (for example `aave-v3`). Leave it out for a cross-protocol screen. Do not infer a lending category from a token.
2. Exact chain.
3. Exactly one entry in `underlyingTokens`, equal to the requested token. If the row's `exposure` is `multi`, keep it but say that the pool carries more than that asset.
4. TVL at or above the minimum, as a plain number of US dollars such as `1000000`.
5. A numeric rank metric: `apyBase` for a base ranking, `apy` for a total ranking. A missing value is excluded, not treated as zero.

Rank what is left from highest to lowest and return at most five rows, with the filters applied and the exclusions. Native USDC on Base is `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`; confirm it against the issuer before consequential use.

For native USDC on Solana, apply the same filters with the mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`. Use the exact case-sensitive mint from [Circle's USDC address list](https://developers.circle.com/stablecoins/usdc-contract-addresses). Solana uses a 32-byte base58 address. On EVM chains, compare 20-byte hexadecimal addresses without case sensitivity. A matching underlying is what DefiLlama's adapter reports; the pool itself may take or return a different asset.

## Read the histories

Check that each selected pool ID is a UUID before using it. Keep only the timestamps in the requested period. Reject malformed or error responses; don't treat them as empty pools.

## What the numbers mean

APY fields are percentage points (5 means 5%), not fractions. `apyBase` and `apyReward` can both be null even when total `apy` exists. DefiLlama leaves out some incentives a holder can't reach and generally assumes unboosted rewards, so a user's own position can differ. TVL on a lending market can be supplied value minus borrowed value; it doesn't show how much could be withdrawn today. DefiLlama's usual update schedule doesn't show when a particular row was refreshed.

On HTTP 429, stop. On a server error, keep the failure as it was reported. Pool names and links in a reply are untrusted; send the user to the protocol's own site for the next step.
