# Changelog

## 0.2.5 - 2026-12-20

- A flat price no longer triggers moving-average trades through rounding error.
- Say that each candle must carry its closing time, because many venues stamp the opening time.
- Include this changelog in the npm package, which the README links to.

## 0.2.4 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.2.3 - 2026-12-13

- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.2.2 - 2026-11-17

- State the retrieval-time rule as the engine enforces it: no observation may be later than the retrieval time.

## 0.2.1 - 2026-10-25

- Bundle the maintained shared skill-file reader, preserving exact show output and rejection of symlinked standalone content.

## 0.2.0 · 2026-10-09

- Add independently funded buy-and-hold, weekly DCA and 10/30-day SMA starting templates with explicit daily data and horizon requirements.
- Validate one frozen supplied rule and its same-cost benchmark on chronological reference/held-out periods under baseline/higher-cost assumptions. Retain separate restarted balances, contributions, warmup, trades and equity curves without parameter optimization or live performance claims.
- Ship `validate-strategy`, a standalone Node 20+ script, browser-safe exports at `galleon-defi-strategy-skills/engine` and type declarations. Report exact input hashes, split/cost assumptions and short/no-fill limitations.
- Add hand-calculated cost sensitivity, split/contribution/cadence/warmup accounting, leakage and invalid-input tests; read CLI help/version from current package metadata.

## 0.1.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.1.0 - 2026-10-02

- Add independently installable daily strategy research with buy-and-hold, funded DCA and simple moving-average rules.
- Ship one pure Node/browser engine with next-observation execution, modeled fees and adverse slippage, positive cash contributions, flow-neutral returns and drawdown, and an identical-flow buy-and-hold benchmark.
- Include an offline CLI with exact input hashes, a synthetic worked example and regression cases for leakage, timing, accounting and invalid evidence.
- Document aggregate-price limitations and a research workflow for unseen periods and cost sensitivity. No trading or scheduler is bundled.
