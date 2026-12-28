# Changelog

## 0.4.11 - 2026-12-28

- Aave V4 and Morpho: a native-gateway plan and any Morpho Blue borrow or withdrawal give a right over the whole position that never expires. Tell the user before they sign, and end the plan by taking it back unless they want to keep it.
- Save: explain the extra `rpc-websockets` release, and install it with scripts off.

## 0.4.10 - 2026-12-25

- Morpho's Actions API needs an API key.
- The Aave stress example runs on Node.js 22.18 or later as well as Bun.
- Euler: the SDK gives Permit2 an unlimited token allowance by default while its plan shows the planned amount. Say how to limit it.
- Morpho V1.1 vaults keep a realized loss in the share price. Say how to read what is missing.
- Fixed-rate loans on Kamino and Morpho Midnight are liquidated after their end date even when healthy.
- Euler: read a falling liquidation limit and its target, and never send tokens to a derived sub-account address.
- Kamino: divide the `Sf` amounts by 2^60.
- Save: say how to install the SDK when it fails to load.
- Aave: say how to spot a reserve with a fixed price, including every reserve on Scroll, Metis, ZKsync and Soneium.
- Compound: say how to spot a market that is closing, where a vote can make nearly every loan liquidatable.
- Kamino: a loan in an elevation group has a borrow factor of 1.
- Compound: a liquidated account can still hold money. Say how the owner takes it out.
- Aave: native ETH withdrawals and borrows ask for an unlimited right by default. Say how to limit it, and name the standing rights Aave V4 and Morpho need.
- Morpho Vault V2: a withdrawal that fails for lack of cash can often be forced for up to 2%. Say how to simulate it before calling money stuck.
- Aave and SparkLend: collateral with an LTV of 0, even dust, blocks other withdrawals while there is debt. Say how to clear it and what it does to health.
- Save: the SDK's rates assume old Solana slot times and read 2.3 times too low. Use the API's.
- Morpho Vault V2: a yield without rewards can still include donations. Name the field that leaves them out.
- Kamino: the obligations call covers one market, so a loan in another reads as none. Name the call that covers them all.
- Aave V4: borrowing power can come from saved settings that the next borrow replaces. Take the limit from a preview.
- Aave V4: the listed borrow rate leaves out a surcharge set by the collateral, up to 75% of the rate. Say how to add it.
- A loan or deposit that is large for its market moves the rate. Use the rate after it, not the displayed one.
- Morpho Midnight: a fixed-rate borrower owes the whole term's interest from the start, so repaying early saves none of it.
- Save: look up a Solana transaction in the full history before sending it again.
- Aave V3: read a reserve's unpaid bad debt. On Arbitrum almost a third of the supplied WETH is missing, and balances do not show it.

## 0.4.9 - 2026-12-20

- Morpho: a Vault V2 returns zero from its `max*` limit functions by design, so size an exit by simulating it. Explain what each Morpho MCP rate field means.
- Aave: cover isolated eMode categories in V3.7, where assets outside the category count as zero collateral for new borrows, and when a first supply is enabled as collateral automatically.
- Save: use the method names in the current SDK. Kamino: name the obligation types the SDK exposes.

## 0.4.8 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.4.7 - 2026-12-13

- Refresh the `@aave/client` channel snapshot: V3 0.x now ships under `v3-latest` (0.16.0); `latest` is still 7.1.0.
- Point Morpho integration at the merged `morpho-integration` skill, REST and Actions APIs, and note the January 31, 2027 GraphQL shutdown; record that the live MCP showed no prepare tools.
- State that SparkLend on Gnosis is deprecated and withdraw-only, and note Euler's added `euler-sdk` skill.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.4.6 - 2026-11-17

- Say which protocols the provider reference covers and that Kamino and Save use their focused skills.
- Name the SparkLend receipt token consistently as the spToken.
- Drop compatibility claims about offline examples from the Compound and Morpho skills, which ship none.

## 0.4.5 - 2026-11-15

- Refresh the dated `@aave/client` channel snapshot: `latest` is 7.1.0 and `next` is still `4.0.0-next.54`.
- Describe Morpho MCP chain support by the server's registered chain slugs; the `supportsRpcTools` flag no longer exists.

## 0.4.4 - 2026-11-12

- Pin liquidation-boundary health factor and debt-budget edges in the offline Aave stress helper.

## 0.4.3 - 2026-11-12

- Point Aave, Compound, Kamino and Morpho documentation links at their current URLs.

## 0.4.2 - 2026-11-12

- Report malformed Aave stress JSON as `stress: invalid JSON input` instead of echoing the file text.

## 0.4.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.

## 0.4.0 - 2026-10-25

- Fix the offline Aave stress helper help, argument errors and concise file-error reporting.

- Add standalone protocol procedures for Euler V2 lending, SparkLend position review, Kamino lending position, Save lending on Solana.
- Include concrete reads, worked decisions, failure handling, self-contained sources and routing/behavioral fixtures.

## 0.3.2 · 2026-10-19

- Pin Aave clients by explicit version: npm `latest` for `@aave/client` is now the V4 client 6.x, `next` is a stale prerelease and V3 uses the 0.x line.

## 0.3.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.3.0 - 2026-10-08

- Add a dedicated Aave V4 skill with owned-position reserve selectors and operation-aware confirmation.
- Clarify V3 MCP main-unit inputs, preview/build identity and approval evidence.

## 0.2.0 - 2026-09-27

Add focused protocol procedures: galleon-aave-position, galleon-morpho-market, galleon-compound-borrow. Include exact read recipes, worked decisions, protocol failure recovery, dated primary sources and behavioral fixtures. Preserve the original portable comparison skill and add protocol routing.

## 0.1.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.1 - 2026-09-06

Replace internal keywords with named protocol terms from this pack's own skill guidance.

## 0.1.0 - 2026-09-05

Initial independent lending pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
