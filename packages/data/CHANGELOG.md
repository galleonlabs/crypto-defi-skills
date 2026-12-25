# Changelog

## 0.8.4 - 2026-12-25

- AIXBT: `trend` measures public attention, not a 0-100 forecast. Topic lists filtered by project, and a topic's linked projects, need no key.
- GoldRush: the general Streaming API docs are offline until January 2027.
- Say why a default market snapshot often reports `unaligned`, and that the yield screen runs on Node.js as well as Bun.
- Ask CoinGecko for full precision. It rounded prices above $1 to cents, so sUSDe came back as 1.27 instead of 1.2652.
- Yield screen: show each pool's symbol and note, because a pool that takes one asset can still run a strategy. Name the chains as the feed does.
- Yield screen: show each pool's 30-day average and flag a yield more than twice it.
- Yield screen: say that ETH pools sit under two token addresses. A search for WETH alone missed most of them.
- Count a gas coin that is also a token once.

## 0.8.3 - 2026-12-20

- The yield screen rejects an empty or non-plain minimum TVL. An unset shell variable used to remove the size floor without a word. Its output now shows the chain, token and minimum it used.
- Say that DefiLlama has deprecated its free yields endpoints, and where the paid ones are. Its paid key belongs in the `x-api-key` header.
- Say that CoinGecko without a key accepts one contract address per request and refuses its onchain endpoints.
- Omit unused source maps from the npm package.

## 0.8.2 - 2026-12-13

- Drop the duplicate corpus-validator shim; the CLI imports the shared validator directly.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.8.1 - 2026-12-13

- Point Yearn and GoldRush links at their canonical URLs, and record the 2026-12-13 provider recheck.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.8.0 - 2026-11-22

- Compare a fresh CoinGecko USD mark with a timestamped Coinbase Exchange trade for BTC, ETH or SOL. The existing snapshot CLI returns the USD product, trade ID, source hash and timestamp-aligned spread in one opt-in read.

## 0.7.0 - 2026-11-22

- Screen DefiLlama pools on Solana by an exact, case-sensitive mint. The same offline helper supports EVM contract addresses and preserves the base or total APY ranking and exclusions.

## 0.6.5 - 2026-11-17

- State that the yield screener returns at most five rows, and that the market snapshot error-code list is not exhaustive.
- Drop the CoinGecko token research compatibility claim about an offline helper the skill does not ship.

## 0.6.4 - 2026-11-16

- Remove the untested evals/evals.json from the shipped `galleon-coingecko-token-research` and `galleon-defillama-yield-screen` skill folders; the pack's tested routing and behavior evals cover both skills. `galleon-defi-data` keeps its tested offline cases.

## 0.6.3 - 2026-11-11

- Point Ethereum proof-of-stake and AIXBT docs at current pages. The old AIXBT MCP and research-workflow docs URLs are no longer in the docs index.

## 0.6.2 - 2026-10-25

- Remove generic task scaffolding and unrelated research cadence; bundle the maintained standalone corpus validator and pin archived source evidence.
- Reuse one maintained skill-file reader so show rejects symlinked skill roots, directories and files consistently.

## 0.6.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.6.0 - 2026-10-08

- Add official onchain data references with access, timestamp, quota and coverage boundaries.
- Repair CoinGecko changelog guidance for removed fields and current paid-plan limits.

## 0.5.0 - 2026-10-02

- Add a standalone market snapshot workflow with fixed public CoinGecko/DefiLlama reads, bounded IDs, provider timestamps, raw response hashes and explicit partial failures.
- Compare marks only within declared timestamp skew and preserve shared-upstream limitations; no consensus price is fabricated.
- Add a bounded public CoinGecko daily-history collector with UTC sampling, gap/range/freshness validation and an input format usable by the local strategy pack.
- Expose snapshot/history through the independently installed Node CLI and test transport, stale evidence, alignment, history and secret-safe failures offline.

## 0.4.0 - 2026-09-27

- Add `galleon-coingecko-token-research` with official provider recipes, evidence outputs and failure cases.
- Add `galleon-defillama-yield-screen` with official provider recipes, evidence outputs and failure cases.

## 0.3.3 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.3.2 - 2026-09-07

Add DEX search identity checks, chain TVL and adoption-claim caveats, a research queue with re-entry triggers and learning deltas, social and trader attribution rules, and AIXBT detection-versus-event timing.

## 0.3.1 - 2026-09-06

Add a clear first-price workflow, worked evidence examples, portable offline evaluation cases and credential-free diagnostic help. Preserve the existing observation JSON and one-request behavior.

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.3.0 - 2026-09-05

Add cross-primitive evidence, vault standards and portfolio accounting while preserving AIXBT research. Preserve standalone MIT and attribution notices in every package and skill archive.

## 0.2.0

- Add AIXBT native MCP and API v3 research guidance, separate authentication carriers, bounded discovery and event-time semantics.
- Extend provider-neutral diligence with yield payers, collateral and loss allocation, oracle governance, redemption constraints and chain finality evidence.
- Preserve the existing skill name and keyless diagnostic; no provider runtime, credentials or transaction authority are added.

## 0.1.0

- Add independent `galleon-defi-data` workflow for official CoinGecko and DefiLlama access and source-aware research.
- Document public versus account-backed MCP/API paths, Hermes configuration, methodology and freshness boundaries.
- Include a portable public price diagnostic with bounded I/O, redacted failures and deterministic malformed/stale/rate-limit tests.
