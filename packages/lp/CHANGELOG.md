# Changelog

## 0.8.5 - 2026-12-28

- Curve: approve only the planned amount before `deposit` or `stake`. The skill described that as an option and let the SDK's unlimited approval go out first.
- Balancer: say who runs the Gnosis claim page and why Merkl hides rescue claims.
- Aero: say where the link to the Slipstream contracts comes from.

## 0.8.4 - 2026-12-25

- The Uniswap link helper takes `--tick-lower` and `--tick-upper`, the ticks the range helper prints. The Uniswap app ignores price bounds, so links built with `--min-price` and `--max-price` opened with the app's own default range. Those two flags now stop with an error.
- A new pool's `--initial-price` reaches the app. It used to be replaced with the app's own price.
- Balancer V2: FX and Element pools do not support `queryExit`, FX quotes can list the tokens in a different order from the Vault, and composable stable pools use a different exit kind.
- Balancer V2: some paused Gyroscope pools still allow a proportional exit. The skill used to say they had none.
- VFAT: only the `quote_*` tools return calldata. `prepare_*` returns a reference to a stored plan.
- Aerodrome and Velodrome: the staked-liquidity helpers exist only on early Optimism gauges, not on newer ones.
- Curve: the SDK's `deposit` and `stake` send an unlimited approval first when the allowance is short. Say how to limit it.
- Balancer: some holders are owed money rescued from the November 2025 attack, which Merkl's normal lookup hides. Say how to find it and claim before 29 January 2027.
- Aerodrome and Velodrome classic pools keep trading fees outside the reserves. Count them, and claim them: removing liquidity does not pay them.
- Uniswap: name the stand-in recipient addresses and when each is safe.
- Balancer: pool tokens locked in veBAL read as 0 once the lock ends. Say how to find and withdraw them, and when BAL can be exchanged for treasury assets.
- Report the loan when a lending vault holds the position. The net value formula leaves it out.

## 0.8.3 - 2026-12-20

- The Uniswap link helper now opens the protocol version you asked for. Uniswap ignores the old parameter and opened v4 for a v3 or v2 position.
- The position helper rejects a `null` or misspelled amount instead of counting it as zero, and lists the amounts it assumed were zero. An unknown cost could turn a loss into a gain.
- The range helper and `lp-skills range` need both token decimals. Leaving them out used to assume 18 and give a wrong range for a USDC pair without a warning.
- `lp-skills validate --json <path>` checks that path; it used to check its own files and pass.
- The connection check names the chain it found when it does not match the one you asked for.
- Omit unused source maps from the npm package.

## 0.8.2 - 2026-12-20

- Balancer is winding down, so its skill now covers withdrawals only: gauge balances, paused pools and recovery exits. It no longer prepares deposits.
- Revert now needs OAuth, and its tools queue an approval on revert.finance instead of returning a transaction. The skills ask for read access first and follow the request to its receipt.
- Uniswap: send `tickBounds` from the range helper, because the API reads `priceBounds` as a ratio of raw token units.
- Run the Uniswap v3 tick helper when its skill folder is a symlink, as `npx skills add` installs it for Claude Code. It printed nothing before.

## 0.8.1 - 2026-12-13

- Drop the unused `yaml` dev dependency.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.8.0 - 2026-12-13

- Document VFAT's official keyless MCP server (`https://mcp.vfat.io/mcp`) as an optional source for reads and unsigned quotes, and update VFAT fee, APR, Auto-Exit and Gas Account guidance to the December 2026 docs.
- Describe the Aero launch as completed: legacy Aerodrome and Velodrome gauges are deactivated, Aero Slipstream is a separate deployment, and Revert executes Aero actions only through its website.
- Pin Sugar SDK v0.4.2 and record that the Balancer SDK repository is archived at its final release, 6.2.1.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.7.7 - 2026-11-17

- Report the exact current tick at any distance from zero. Beyond 20,000 ticks, where 18/6-decimal pairs sit, `lp-skills range` kept the float result and could report a boundary price one tick too high; the package and `scripts/range.mjs` now share one bounded exact check.
- State that an approval and the action it enables are confirmed separately, and that an `approval-required` result is finite unless an unlimited approval was separately confirmed.
- Drop the Aerodrome Slipstream compatibility claim about offline helpers the skill does not ship.

## 0.7.6 - 2026-11-15

- Mark `@balancer/sdk` as deprecated by Balancer (2026-10-28): pin and review any version used and treat onchain router queries as authoritative.

## 0.7.5 - 2026-11-13

- Remove the unused per-pack discovery command; repository discovery stays at the root. Skill procedures, resource paths and CLI commands are preserved.

## 0.7.4 - 2026-11-12

- Report the current tick as the floor of ln(price) / ln(1.0001) for ticks within ±20,000, where a float log could miss that floor by one tick. Larger ticks keep the float result, because the exact check would exhaust BigInt memory.

## 0.7.3 - 2026-11-12

- Point Permit2, Revert and Minara links at their current documentation URLs.

## 0.7.2 - 2026-11-12

- Report malformed position JSON as `invalid JSON input` instead of echoing the file text.

## 0.7.1 - 2026-10-25

- Replace six identical all-provider manuals with role-specific standalone tool guidance.
- Use the maintained shared corpus validator in the bundled CLI; reject broken nested references, escaping links and symlinks.
- Share the safe skill reader in CLI show, retaining renamed aliases while rejecting symlinked skill roots, folders and files.
- Remove duplicate package community documents and point contributors to the canonical repository guide.

## 0.7.0

- Add standalone Curve liquidity, Balancer liquidity, Revert position, VFAT Sickle procedures with concrete reads, worked outcomes and failure handling.
- Bundle source records, portable resources and routing/behavior exercises for independent installs.

## 0.6.2 · 2026-10-19

- Record that `@vfat-io/sickle-sdk` 0.1.0 is now on npm without a repository field while `@vfat-io/sickle-wrapper-sdk` is still unpublished.
- Add the 2026-10-22 Aero upgrade, which deactivates all Aerodrome and Velodrome gauges, to the Slipstream, planning, execution and official-tools references.

## 0.6.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.6.0 - 2026-09-27

- Add `uniswap-v3-liquidity`: Manage v3 NFT inventory, usable ticks, fee collection and range changes.
- Add `aerodrome-slipstream`: Resolve Slipstream gauge custody, emissions, staking and exits.
- Add standalone read recipes, offline helper tests, worked outputs and protocol behavioral fixtures.


## 0.5.2 - 2026-09-09

Add action-specific intake and reusable user preferences, preserve exact execution scope, and clarify monitor lifecycle and strategy evidence. Include behavioral fixtures covering every active skill.

## 0.5.1 - 2026-09-07

Assess executable depth at the current tick rather than a scanner's share of total LP, and treat fee tiers and quote assets as measured costs with size-specific quotes over viable routes.

## 0.5.0 - 2026-09-05

Expand official Curve and Balancer guidance, VFAT custody and fees, and Revert planner/confirmation boundaries. Preserve standalone MIT and attribution notices in every package and skill archive.

## 0.4.2

- Add optional VFAT yield discovery and role-specific Sickle guidance to all six canonical LP workflows.
- Explain APR/TVL comparison limits, fee bases, automation permissions, reminted-position accounting and the distinction between rebalance stop-loss and exit.
- Document official-source provenance and public SDK/API availability gaps without adding a runtime dependency.

## 0.4.1

- Move to the crypto-defi-skills monorepo while preserving the npm package and CLI names.
- Add current official-tool selection and access guidance.

## Unreleased

- Restore install-compatible `lp-research` and `lp-operate` names so marketplace and saved `--skill` installs resolve after the 0.4.0 rename.

## 0.4.0 - 2026-09-05

- Rename `lp-research` to `lp-analyze` and `lp-operate` to `lp-execute`; update saved prompts and reinstall current names.
- Add `lp-setup` with a standalone read-only RPC diagnostic, capability map and first-task workflow.
- Add explicit handoff contracts, standalone fallbacks and first useful tasks to all six skills.
- Preserve external wallet, exact confirmation, one-send, receipt and reconciliation boundaries.
- Audit agent and skill instructions against [OpenAI's GPT-6 Astra guidance](https://developers.openai.com/api/docs/guides/latest-model): clarify task continuity, material questions, blocker explanations, and proportionate verification while preserving financial authorization and evidence gates.

## 0.3.0 - 2026-09-04

- Add automation, custody, atomic funding, range-move, and approval-phase controls.
- Add backtesting standards for fee dilution, sparse data, candle uncertainty, costs, and bias.
- Add share-based Uniswap v4 hook analysis for StableSwap-style reserves and fungible LP shares.
- Add provider-neutral capability, freshness, prepared-action, digest, and receipt contracts.
- Add pinned Revert Finance research provenance with explicit license boundaries and no service dependency.

## 0.2.0 - 2026-09-04

- Add the official Uniswap LP API, direct SDK, and interface-link integration paths.
- Add a deterministic Uniswap create-position link command.
- Add v4 StateView, PositionManager, Permit2, permissioned-pool, and hook-risk controls.
- Add source-pinned Uniswap AI provenance and routing coverage.

## 0.1.0 - 2026-09-04

- Add five portable LP skills for research, planning, monitoring, operation, and integration engineering.
- Add read-only range, position, economics, and corpus validation commands.
- Add Codex and Claude Code plugin manifests.
- Add immutable Agent Skills discovery artifacts.
