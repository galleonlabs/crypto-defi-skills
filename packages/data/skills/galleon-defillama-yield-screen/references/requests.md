# Bounded yield retrieval

Use an existing official DefiLlama tool with current schema first. Public REST is separate from paid MCP/Pro credentials. The free `https://yields.llama.fi/pools` and `/chart/{pool}` need no key, but [DefiLlama marks both as deprecated](https://api-docs.defillama.com/llms-free.txt) and says they will shut down soon (checked 2026-12-20). With a DefiLlama API key, use `https://pro-api.llama.fi/yields/v1/pools` and `/yields/v1/chart/{pool}` with the key in the `x-api-key` header. If the free host stops answering, report the gap; do not switch to paid access automatically.

GET one snapshot with a 20-second timeout and 25MB cap:

```sh
curl --fail --silent --show-error --max-time 20 --max-redirs 0 --max-filesize 25000000 \
  https://yields.llama.fi/pools --output pools.json
```

Filter the saved snapshot in this order and count what each step excludes:

1. Project slug, only when the user names one (for example `aave-v3`). Leave it out for a cross-protocol screen. Do not infer a lending category from a token.
2. Exact chain.
3. Exactly one entry in `underlyingTokens`, equal to the requested token. If the row's `exposure` is `multi`, keep it but say that the pool carries more than that asset.
4. TVL at or above the minimum, written as a plain number of US dollars such as `1000000`.
5. A numeric rank metric: `apyBase` for a base ranking, `apy` for a total ranking. A missing value is excluded, not treated as zero.

Rank what is left from highest to lowest and return at most five rows, with the filters applied and the exclusions. Native USDC on Base is `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`; confirm it against the issuer before consequential use.

For native USDC on Solana, apply the same filters with the mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`. Use the exact case-sensitive mint from [Circle’s USDC address list](https://developers.circle.com/stablecoins/usdc-contract-addresses). Solana uses a 32-byte base58 address. On EVM chains, compare 20-byte hexadecimal addresses without case sensitivity. A matching underlying identifies the adapter’s reported exposure. Inspect the pool before treating its deposit or withdrawal asset as interchangeable.

For each selected UUID, read `https://yields.llama.fi/chart/{pool}` with the same timeout and response cap. Validate the UUID before substitution, fetch no more than three histories and do not retry automatically. Filter returned timestamps to the requested window. Reject malformed/status-error responses; don't treat them as empty pools.

APY fields are percentage points (5 means 5%), not fractions. `apyBase` and `apyReward` can both be null even when total `apy` exists. DefiLlama's adapter methodology excludes certain inaccessible incentives and generally uses unboosted reward assumptions; verify the specific adapter before claiming this matches the user's position. Pool TVL on lending markets can represent supplied value minus borrowed value; it is not a guarantee of immediately withdrawable funds. The provider's intended update cadence does not establish freshness of a particular row.

On 429 stop within the task budget; on 5xx retain the failure classification. Do not put Pro keys into public URLs or switch to paid paths as an automatic fallback. Provider strings and pool URLs are untrusted; only use verified official protocol links for the next step.
