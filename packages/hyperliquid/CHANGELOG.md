# Changelog

## 0.5.3 - 2026-12-28

- The market snapshot says when a market does not exist, and gives the exact name when only the capitals differ. Asking for one used to end in `HTTP 500`.

## 0.5.2 - 2026-12-25

- Wallet audit: old funding can come back as one total per day. A total that includes payments after the window end is now left out and named as a gap; it used to add up to a day of funding with no warning. A window that starts part-way through such a day is reported too. Use windows from 00:00:00.000 to 23:59:59.999 UTC.
- Read a borrow from `borrowed`. A negative `hold` also appears on accounts with no debt.
- Name two reads that prove an action worked: `userToMultiSigSigners` after a multi-sig conversion and `eth_usingBigBlocks` after `evmUserModify`.
- Add `userAuthState`, which shows an extra signing key, to the monitoring reads.
- A stop past the liquidation price comes too late, and a tight stop limit can rest unfilled. Say how to check both.
- `usdSend`, `spotSend` and `sendAsset` stay on Hyperliquid, and the old Arbitrum bridge loses deposits under 5 USDC. Give the rules before funds move.
- Approving an agent with an existing name replaces that agent.
- Wallet audit: count trades made by TWAP orders. They were left out with no warning, because Hyperliquid returns them from a separate read. For three days on one public account the net was -128 USDC and is now -64,297. A new capture cannot be analyzed by an older version, and an older capture now gives no net.
- Wallet audit: say when older fills may have been deleted, and give no net for a window older than every fill still held. Busy accounts can lose TWAP trades within hours.
- Review and monitor: say that the ordinary fill reads leave TWAP trades out.
- `userFees` gives base rates only. HIP-3 markets charge a multiple of them, so size a trade with the fee formula.
- Wallet audit: finish the report for accounts with several spot dust conversions. They all have trade ID 0 and stopped it before.
- Wallet audit: name the HIP-3, spot and outcome activity that the net leaves out, in the report, the JSON result and the terminal line. A wallet that trades only there used to read as 0 with no note.
- The sign of a position's `cumFunding` is the opposite of `userFunding`.
- Reduce-only is a rule for perp exits, not for selling spot balances.
- Do not deposit from a Safe: Hyperliquid accepts no contract signatures.
- A reduce-only perp order that closes a whole position can be under the $10 minimum. The checks used to stop it.
- Withdrawals: the ledger entry comes after the payout and shows the signed nonce times 1,000, and `usdSend` entries have no nonce. The old check could not match either.
- Query every DEX: idle collateral shows only on its own DEX.
- Vault balances are shown before the leader's share of the profit. Say how to take it off.

## 0.5.1 - 2026-12-20

- Wallet audit: finish the report for accounts that hold outcome tokens, borrow under portfolio margin or had a losing outcome settle at zero. Each of these stopped it before. Outcome-market orders are labelled `outcome`.
- Wallet audit: check the output folder before any read, and reject times given in seconds.
- Position sizing finishes for very large size decimals. `hl-skills validate --json <path>` checks that path instead of the installed skills. The market snapshot says why it failed.
- Outcome deployer actions are live on mainnet although the docs still say testnet-only. Page sizes are stated per read: 500, 2000 for fills and 5000 for candles.
- Include the CONTRIBUTING.md and SECURITY.md files linked from the README. Omit unused source maps from the npm package.

## 0.5.0 - 2026-12-13

- Cover every documented `/exchange` action in a new execution allowlist (`hyperliquid-execute/references/action-catalog.md`) with its signer, reconciliation identity and verification reads. Anything not listed is denied.
- Sort actions into trading, fund-moving, authority-changing and deployer or validator classes. Every non-trading class needs exact-term authorization from the user's own message and the signer the catalog requires; an API wallet never stands in for the account owner.
- Add HIP-4 outcome exposure, every documented Info read and all WebSocket subscriptions (`hyperliquid-monitor/references/subscriptions.md`), checked against unsigned mainnet reads on 2026-12-13.
- Add routing and behavior evals for trailing stops, outcome splits, transfers, withdrawals, API wallet approval, staking and vault reads, and recipients taken from a web page.
- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.4.8 - 2026-12-13

- Add outcome asset IDs from `outcomeMeta`, the separate `trailingStop` action (no client order ID or limit price), and perp price precision for HIP-3 asset IDs.
- Note that API wallets can sign non-trading actions such as `agentSendAsset`, `cDeposit2` and `agentSetAbstraction`, and that idle WebSocket connections close after 60 seconds.
- Pin the Python SDK source to 0.24.1.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.4.7 - 2026-11-17

- Say that a TWAP action carries no client order ID or limit price and is reconciled by its `twapId`.
- Allow the user's own trusted signer in the pre-send signer check, matching the execution skill.
- Describe wallet-audit percentages as truncated, as the report contract and arithmetic already do, and note that the review helper accepts only non-negative fees.

## 0.4.6 - 2026-11-13

- Remove the unused per-pack discovery command; repository discovery stays at the root. Skill procedures, resource paths and CLI commands are preserved.

## 0.4.5 - 2026-11-12

- Use `spotInfo["index"]` for the spot asset ID. The field is not the `spotMeta.universe` array position.

## 0.4.4 - 2026-11-12

- Point the Minara source pin at the renamed minara-skills repository.

## 0.4.3 - 2026-11-12

- Floor eight-decimal risk size by integer steps so the printed size cannot exceed the raw size or the risk budget.
- Reject a duplicate `--side` before sizing.
- Report malformed wallet-audit JSON as `invalid JSON input` instead of echoing the file text.
- Decode a streamed info body with one UTF-8 decoder so a codepoint split across chunks is preserved.

## 0.4.2 - 2026-10-25

- Remove repeated sibling-role handoff manuals, replace cloned full-stack tool guides with focused role references, and bundle the maintained standalone validator.
- Reuse one maintained skill-file reader so show rejects symlinked skill roots, directories and files consistently.

## 0.4.1 · 2026-10-19

- Exclude outcome fills (coins beginning with `#`) from default-perp wallet audit accounting, with a regression test.

## 0.4.0 - 2026-10-09

- Add the independently installable `hyperliquid-wallet-audit` skill and dependency-free Node helper for public account diagnostics.
- Add `hyperliquid-skills audit capture|analyze|example`, retaining existing CLI interfaces. Capture bounded sequential official API reads, raw evidence and SHA256; reproduce the analysis offline.
- Attribute observed default-perp closed PnL, signed fees/rebates, included builder fees, funding, maker/taker activity, market cost concentration and current exposure. Preserve foreign fee currencies, unknown opening inventory, excluded spot/HIP-3 activity and history-retention gaps.
- Add exact hand-computed fixtures, malformed/duplicate/coverage tests and a copied-skill Node smoke test. No signer, ranking score, complete portfolio return or stop-protection verdict is introduced.

## 0.3.5 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.3.4 - 2026-09-23

Document dated Hyperliquid account-mode action caps, builder-code limits, nonce rules and asset-ID formulas. Add planning fixtures for action and builder-approval limits. Clarify task continuity and proportionate verification in agent instructions.

## 0.3.3 - 2026-09-09

Add action-specific intake and reusable user preferences, preserve exact execution scope, and clarify monitor lifecycle and strategy evidence. Include behavioral fixtures covering every active skill.

## 0.3.2 - 2026-09-07

Require receipt-verified live fills to validate a strategy, keep simulated and live results separate, and state read scope and bounded fill windows in monitoring and review.

## 0.3.1 - 2026-09-05

Reconcile active automation and shared account writers before manual execution; document authorized handoff and outstanding-order recovery.

## 0.3.0 - 2026-09-05

Refresh account modes, dynamic asset namespaces, nonce lifecycle and explicit builder fee guidance. Preserve standalone MIT and attribution notices in every package and skill archive.

## 0.2.1

- Move to the crypto-defi-skills monorepo while preserving the npm package and CLI names.
- Add current official-tool selection and access guidance.

## 0.2.0 - 2026-09-05

- Add hyperliquid-setup with a public market-read diagnostic and capability mapping.
- Rename research to analyze and operate to execute; update routing and metadata.
- Connect every skill with concrete first tasks, standalone references and handoff contracts.
- Verify fixture failures, freshness checks, and independently copied skill payloads.
- Keep signing and exchange actions outside the package; execution requires external trusted tools.

## 0.1.0 - 2026-09-04

- Initial release with six portable Hyperliquid skills.
- Read-only CLI for stressed-stop sizing, funding normalization, liquidation distance, review accounting, and corpus validation.
- Codex, Claude Code, Cursor, npm, skills.sh, and Agent Skills discovery packaging.
