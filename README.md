<p align="center">
  <a href="#start-with-one-skill">
    <picture>
      <source media="(max-width: 600px)" srcset="docs/assets/skills-hero-mobile.svg">
      <img src="docs/assets/skills-hero.svg" width="1200" alt="Crypto DeFi Skills from Galleon Labs. 17 independent packs, 83 active skills: give your agent a concrete DeFi job. An illustrative agent run of galleon-aave-position reads reserves, oracle prices and debt, decides with a health factor and a 20% price-fall scenario, plans an unsigned repay, waits for you to sign, then verifies that the receipt and a state reread agree.">
    </picture>
  </a>
</p>

# Crypto DeFi Skills

[![CI](https://github.com/galleonlabs/crypto-defi-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/galleonlabs/crypto-defi-skills/actions/workflows/ci.yml)
[![83 active skills](https://img.shields.io/badge/active_skills-83-0f766e)](docs/AGENT-INDEX.md)
[![MIT](https://img.shields.io/badge/license-MIT-0f766e)](LICENSE)

**Installable DeFi procedures for the agent you already use.** Give Claude Code, Codex, Cursor, Gemini CLI, Hermes or OpenClaw a concrete task: inspect lending risk, review a swap, check a vault exit or trace a bridge delivery. **83 active skills across 17 independent packs.** Named protocol skills contain the reads, calculations, decision branches and evidence needed to complete the task; official documentation supports those procedures.

## Start with one skill

Install one workflow into your existing agent:

```bash
npx skills add galleonlabs/crypto-defi-skills --skill galleon-aave-position
```

[Product homepage](https://andrewwilkinson.io/tools/crypto-defi-skills/) · [Find your task](#choose-a-protocol-task) · [Install and run your first prompt](docs/GETTING-STARTED.md) · [Agent index](docs/AGENT-INDEX.md)

## Choose a protocol task

Choose the skill that names the job. Each procedure includes the inputs to read, the decisions to make, failure handling and what counts as completion.

| Task family | Open the protocol skill |
| --- | --- |
| Lending | [Aave V3](packages/lending/skills/galleon-aave-position/SKILL.md) · [Aave V4](packages/lending/skills/galleon-aave-v4/SKILL.md) · [Morpho](packages/lending/skills/galleon-morpho-market/SKILL.md) · [Compound III](packages/lending/skills/galleon-compound-borrow/SKILL.md) · [Euler lending](packages/lending/skills/galleon-euler-lending/SKILL.md) · [SparkLend](packages/lending/skills/galleon-sparklend-position/SKILL.md) · [Kamino](packages/lending/skills/galleon-kamino-lending/SKILL.md) · [Save](packages/lending/skills/galleon-save-lending/SKILL.md) |
| Liquidity | [Uniswap V3](packages/lp/skills/uniswap-v3-liquidity/SKILL.md) · [Aerodrome](packages/lp/skills/aerodrome-slipstream/SKILL.md) · [Curve](packages/lp/skills/curve-liquidity/SKILL.md) · [Balancer](packages/lp/skills/balancer-liquidity/SKILL.md) · [Revert](packages/lp/skills/revert-position/SKILL.md) · [VFAT](packages/lp/skills/vfat-sickle/SKILL.md) |
| Staking and restaking | [Lido](packages/staking/skills/galleon-lido-withdrawals/SKILL.md) · [Rocket Pool](packages/staking/skills/galleon-rocket-pool-reth/SKILL.md) · [EigenLayer](packages/staking/skills/galleon-eigenlayer-restaking/SKILL.md) · [Symbiotic](packages/staking/skills/galleon-symbiotic-withdrawals/SKILL.md) |
| Vaults and savings | [Pendle V2](packages/yield/skills/galleon-pendle-maturity/SKILL.md) · [ERC-4626 exits](packages/yield/skills/galleon-vault-exit/SKILL.md) · [Yearn](packages/yield/skills/galleon-yearn-vault/SKILL.md) · [Spark/Sky savings](packages/yield/skills/galleon-spark-savings/SKILL.md) · [EulerEarn](packages/yield/skills/galleon-euler-earn/SKILL.md) · [Ethena sUSDe](packages/yield/skills/galleon-ethena-susde/SKILL.md) |
| Swaps and bridges | [Uniswap](packages/routing/skills/uniswap-swap/SKILL.md) · [LI.FI](packages/routing/skills/lifi-cross-chain/SKILL.md) · [0x](packages/routing/skills/zerox-swap/SKILL.md) · [1inch](packages/routing/skills/oneinch-swap/SKILL.md) · [CoW](packages/routing/skills/cow-order/SKILL.md) · [Jupiter Swap](packages/routing/skills/jupiter-swap/SKILL.md) · [LCX Liberty DEX](packages/routing/skills/lcx-liberty-swap/SKILL.md) · [Relay](packages/routing/skills/relay-bridge/SKILL.md) · [Across](packages/routing/skills/across-bridge/SKILL.md) · [Circle CCTP](packages/routing/skills/circle-cctp/SKILL.md) |
| Derivatives | [Hyperliquid](packages/hyperliquid/skills/hyperliquid-analyze/SKILL.md) · [GMX](packages/derivatives/skills/gmx-position/SKILL.md) · [Derive](packages/derivatives/skills/derive-options/SKILL.md) · [Velocity](packages/derivatives/skills/velocity-position/SKILL.md) · [Pendle Boros](packages/derivatives/skills/pendle-boros/SKILL.md) · [Jupiter Perps](packages/derivatives/skills/jupiter-perps/SKILL.md) |
| Payments | [Verify an ERC-20 receipt](packages/payments/skills/galleon-erc20-payment-receipt/SKILL.md) · [Sablier](packages/payments/skills/galleon-sablier-streams/SKILL.md) · [Superfluid](packages/payments/skills/galleon-superfluid-streams/SKILL.md) |
| Prediction markets | [Polymarket research](packages/prediction/skills/galleon-prediction-market-research/SKILL.md) · [Resolution](packages/prediction/skills/galleon-prediction-market-resolution/SKILL.md) |
| Governance | [Snapshot](packages/governance/skills/snapshot-proposal/SKILL.md) · [Governor](packages/governance/skills/governor-proposal/SKILL.md) · [Safe](packages/governance/skills/safe-transaction/SKILL.md) |
| Tokenized assets | [Ondo](packages/tokenized-assets/skills/galleon-ondo-assets/SKILL.md) · [OpenEden](packages/tokenized-assets/skills/galleon-openeden-tbill/SKILL.md) |

Each link opens an actual `SKILL.md` with bundled resources. Install its name with `npx skills add galleonlabs/crypto-defi-skills --skill <name>`. The [task guide](docs/GETTING-STARTED.md#find-your-next-task) also covers market data, unsigned plans, security, payments and portfolio work. The [agent index](docs/AGENT-INDEX.md#skill-routing) lists every active skill and its routing boundary. Two retired LP install names remain as compatibility notices.

## Try a workflow

Replace the placeholders with your actual task inputs, then ask your agent:

> Use galleon-aave-position to inspect [Ethereum wallet address]. Show the current health factor and a scenario with a 20% collateral-price fall and 30 days of debt interest. Keep the plan unsigned.

> Use lifi-cross-chain to reconcile [source transaction hash] from Base to Arbitrum. Check [recipient address], the destination token and the amount actually received.

> Use galleon-prediction-market-research to examine [Polymarket market URL]. Explain the exact resolution rules, outcome identities and available order-book depth. Keep this research-only.

For more examples, open a pack's README from the directory below and use its first prompt. Provider credentials stay in your agent's private environment or secret settings.

## Independent packs

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/assets/pack-map-mobile.svg">
    <img src="docs/assets/pack-map.svg" width="800" alt="17 independent packs and 83 active skills: Lending, LP, Routing, Hyperliquid, Derivatives, Yield, Staking, Data, Payments, Governance, Security, Tokenized Assets, Prediction, Portfolio, Strategy, Agent and Infra, each with its skill count and the protocols it covers.">
  </picture>
</p>

Install only the packs you need. Each has its own npm version, CLI, plugin manifests and self-contained skill resources; no pack requires another Galleon pack at runtime.

| Pack | npm release | Coverage |
| --- | --- | --- |
| [Agent](packages/agent) | [`galleon-defi-agent-skills@0.1.6`](https://www.npmjs.com/package/galleon-defi-agent-skills/v/0.1.6) | Official unsigned builders, playbooks and stateful simulation evidence |
| [Prediction](packages/prediction) | [`galleon-defi-prediction-skills@0.1.3`](https://www.npmjs.com/package/galleon-defi-prediction-skills/v/0.1.3) | Polymarket rules, order-book depth, versioned ledgers and resolution evidence |
| [Infra](packages/infra) | [`galleon-defi-infra-skills@0.4.8`](https://www.npmjs.com/package/galleon-defi-infra-skills/v/0.4.8) | RPC, wallet access, Alchemy, Coinbase and Hermes tool configuration |
| [Data](packages/data) | [`galleon-defi-data-skills@0.8.1`](https://www.npmjs.com/package/galleon-defi-data-skills/v/0.8.1) | CoinGecko, DeFiLlama, Coinbase Exchange, AIXBT and source-aware cross-protocol evidence |
| [LP](packages/lp) | [`galleon-lp-skills@0.8.0`](https://www.npmjs.com/package/galleon-lp-skills/v/0.8.0) | Uniswap, Aerodrome, Curve, Balancer, Revert and VFAT liquidity workflows |
| [Hyperliquid](packages/hyperliquid) | [`galleon-hyperliquid-skills@0.4.8`](https://www.npmjs.com/package/galleon-hyperliquid-skills/v/0.4.8) | Public wallet cost audits, spot, perps, HIP-3, account modes and review |
| [Lending](packages/lending) | [`galleon-defi-lending-skills@0.4.7`](https://www.npmjs.com/package/galleon-defi-lending-skills/v/0.4.7) | Aave, Morpho, Compound, Euler, Spark and Solana lending |
| [Staking](packages/staking) | [`galleon-defi-staking-skills@0.4.0`](https://www.npmjs.com/package/galleon-defi-staking-skills/v/0.4.0) | Lido, Rocket Pool, EigenLayer and Symbiotic staking and exits |
| [Yield](packages/yield) | [`galleon-defi-yield-skills@0.4.5`](https://www.npmjs.com/package/galleon-defi-yield-skills/v/0.4.5) | Yearn, Spark/Sky savings, EulerEarn, sUSDe, vault exits and Pendle PT/YT |
| [Tokenized Assets](packages/tokenized-assets) | [`galleon-defi-tokenized-assets-skills@0.2.2`](https://www.npmjs.com/package/galleon-defi-tokenized-assets-skills/v/0.2.2) | Ondo and OpenEden eligibility, issuer risk and settlement |
| [Routing](packages/routing) | [`galleon-defi-routing-skills@0.6.0`](https://www.npmjs.com/package/galleon-defi-routing-skills/v/0.6.0) | 0x, 1inch, CoW, Jupiter, LCX Liberty DEX, LI.FI, Relay, Uniswap, Across and CCTP |
| [Derivatives](packages/derivatives) | [`galleon-defi-derivatives-skills@0.2.5`](https://www.npmjs.com/package/galleon-defi-derivatives-skills/v/0.2.5) | GMX, Derive, Velocity (formerly Drift), Jupiter Perps and Pendle Boros trading lifecycles |
| [Strategy](packages/strategy) | [`galleon-defi-strategy-skills@0.2.3`](https://www.npmjs.com/package/galleon-defi-strategy-skills/v/0.2.3) | Frozen-rule templates, held-out validation, higher-cost tests and reproducible benchmarks |
| [Portfolio](packages/portfolio) | [`galleon-defi-portfolio-skills@0.2.4`](https://www.npmjs.com/package/galleon-defi-portfolio-skills/v/0.2.4) | Positions, liabilities, net exposure, cash flows and performance |
| [Security](packages/security) | [`galleon-defi-security-skills@0.2.9`](https://www.npmjs.com/package/galleon-defi-security-skills/v/0.2.9) | Token diligence, transaction decoding, permissions and simulation review |
| [Payments](packages/payments) | [`galleon-defi-payments-skills@0.3.1`](https://www.npmjs.com/package/galleon-defi-payments-skills/v/0.3.1) | Stablecoin transfers, x402, Sablier and Superfluid |
| [Governance](packages/governance) | [`galleon-defi-governance-skills@0.2.2`](https://www.npmjs.com/package/galleon-defi-governance-skills/v/0.2.2) | Snapshot, Cactus, Governor, voting and Safe execution |

## Install only what you need

The [Agent Skills installer](https://github.com/vercel-labs/skills) lets you select the receiving agent. List available skills or install a complete pack:

```bash
npx skills add galleonlabs/crypto-defi-skills --list
npx skills add https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/lending
```

Source commands follow `main`. For reproducible use, select a reviewed source revision or use an exact npm release. Published packages include a local corpus CLI and an ESM `SKILL_CATALOG` export:

```bash
npx --package galleon-defi-lending-skills@0.4.7 defi-lending-skills catalog --json
```

Node 20+ runs the published corpus CLIs. The CLI reads the bundled skills; the installer places them in your agent's discovery directory. Provider tools and optional helpers have their own runtime and access requirements.

Claude Code can install packs through `/plugin marketplace add galleonlabs/crypto-defi-skills`, then `/plugin install galleon-defi-lending-skills@galleon-defi`. Gemini CLI installs a pack natively with `gemini skills install https://github.com/galleonlabs/crypto-defi-skills.git --path packages/lending/skills`. Codex can [install a complete pack from the same marketplace](docs/GETTING-STARTED.md#codex). The separate [research plugin](plugins/defi-research/README.md) has its own ZIP installation path.

See [the getting-started guide](docs/GETTING-STARTED.md#installation-options) for pack selection, plugins, pinned versions and first-use checks. Installation adds procedures; it does not authenticate a provider or grant wallet authority.

## What the skills give you

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/assets/lifecycle-mobile.svg">
    <img src="docs/assets/lifecycle.svg" width="800" alt="Every skill, the same discipline. 1 read: live reads with sources, units and timestamps. 2 decide: calculations and decision branches, failures named. 3 plan: official builders prepare an unsigned payload. 4 you sign: only you or your wallet policy authorize. 5 verify: receipt and state reread agree before done. Package CLIs never sign or submit; a skill is a procedure, not permission.">
  </picture>
</p>

- **A usable procedure.** Concrete reads, amount units, calculations, decision branches and worked examples for the task.
- **Official tools in context.** Maintained SDK, API, CLI and MCP recipes with access, cost and deployment limits. Broad primitive workflows complement the named protocol procedures.
- **Evidence you can inspect.** Freshness and coverage limits, payload and permission review, transaction or order identity, and the balance or position evidence needed to finish.

Local helpers perform calculations or bounded diagnostics. The package CLIs do not sign or submit transactions. Research, unsigned planning, wallet execution and settlement stay distinct; preserve the user's authorization and resolve missing terms before consequential actions.

## Sources and verification

Each skill bundles the primary sources and resources needed for its procedure. [Skill quality](docs/SKILL-QUALITY.md) explains authoring, structural checks, clean installs and output evaluations. [Historical evidence](docs/HISTORY.md) preserves dated reviews and benchmarks at exact Git revisions.

A passing format check, simulation or historical benchmark does not establish current provider access, security or a financial outcome.

## Develop and release

```bash
bun install --frozen-lockfile
bun run check
bun run evals
bun run smoke
bun run pack
```

Use Bun 1.4.5 for development. Run clean consumer smoke tests when package contents or installation change. Start with [CONTRIBUTING.md](CONTRIBUTING.md); agents editing the repository should read [AGENTS.md](AGENTS.md).

The root workspace is private. Packs publish independently under `<npm-name>@<version>` tags using [RELEASING.md](RELEASING.md). Discovery releases supply individual skill archives from an exact committed tree. [Migration notes](MIGRATION.md) preserve older LP names and repository paths.

## Contribute and reuse

Clearer examples, source-backed corrections and reproducible integration failures are welcome. Read the [contributor guide](CONTRIBUTING.md), or use [private vulnerability reporting](https://github.com/galleonlabs/crypto-defi-skills/security/advisories/new) for a security issue.

I’m [Andrew Wilkinson](https://github.com/ADWilkinson), the maintainer behind these [Galleon Labs](https://github.com/galleonlabs) skills. You can [find me on X](https://x.com/andrewwilkinson) or [sponsor my work on GitHub](https://github.com/sponsors/ADWilkinson).

The skills use the [MIT license](LICENSE). Keep the copyright and permission notice with copies or substantial portions. See [attribution and third-party notices](ATTRIBUTION.md).
