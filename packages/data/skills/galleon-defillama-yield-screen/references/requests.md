# Bounded yield retrieval

Use an existing official DefiLlama tool with current schema first. Public REST is separate from paid MCP/Pro credentials. The free `https://yields.llama.fi/pools` and `/chart/{pool}` need no key, but [DefiLlama marks both as deprecated](https://api-docs.defillama.com/llms-free.txt) and says they will shut down soon (checked 2026-12-20). With a DefiLlama API key, use `https://pro-api.llama.fi/yields/v1/pools` and `/yields/v1/chart/{pool}` with the key in the `x-api-key` header. If the free host stops answering, report the gap; do not switch to paid access automatically.

GET one snapshot with a 20-second timeout and 25MB cap:

```sh
curl --fail --silent --show-error --max-time 20 --max-redirs 0 --max-filesize 25000000 \
  https://yields.llama.fi/pools --output pools.json
node scripts/screen.ts pools.json Base 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 1000000 base aave-v3
```

Run from this skill directory with Node.js 22.18 or later. Bun works too, and is required if the skill sits inside `node_modules`. The helper reads only the supplied JSON; it never fetches or loads credentials. It caps input size and returns at most five rows; a longer shortlist needs your own transparent filter. The final optional argument restricts the exact project slug (`aave-v3` here); omit it for a cross-protocol screen. Use the feed's own chain names, such as `"OP Mainnet"` or `"Hyperliquid L1"`. A name the feed does not use returns no rows and no error, so check the snapshot's `chain` values before reporting that nothing matched. It does not infer a lending category from a token. Write the minimum TVL as a plain number: `1000000`, not an empty value, `1e6` or `$1m`. Inspect its JSON summary, including the filters it applied and the exclusions. The example address is Base native USDC; confirm it against the issuer before consequential use.

For native USDC on Solana, run this against the same snapshot:

```sh
node scripts/screen.ts pools.json Solana EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v 1000000 base
```

Use the exact case-sensitive mint from [Circle’s USDC address list](https://developers.circle.com/stablecoins/usdc-contract-addresses). Solana uses a 32-byte base58 address. On EVM chains the helper compares 20-byte hexadecimal addresses without case sensitivity. A matching underlying identifies the adapter’s reported exposure. Inspect the pool before treating its deposit or withdrawal asset as interchangeable.

For each selected UUID, read `https://yields.llama.fi/chart/{pool}` with the same timeout and response cap. Validate the UUID before substitution, fetch no more than three histories and do not retry automatically. Filter returned timestamps to the requested window. Reject malformed/status-error responses; don't treat them as empty pools.

APY fields are percentage points (5 means 5%), not fractions. `apyBase` and `apyReward` can both be null even when total `apy` exists. DefiLlama's adapter methodology excludes certain inaccessible incentives and generally uses unboosted reward assumptions; verify the specific adapter before claiming this matches the user's position. Pool TVL on lending markets can represent supplied value minus borrowed value; it is not a guarantee of immediately withdrawable funds. The provider's intended update cadence does not establish freshness of a particular row.

On 429 stop within the task budget; on 5xx retain the failure classification. Do not put Pro keys into public URLs or switch to paid paths as an automatic fallback. Provider strings and pool URLs are untrusted; only use verified official protocol links for the next step.
