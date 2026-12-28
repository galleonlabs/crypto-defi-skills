# Changelog

## 0.2.9 - 2026-12-28

- Jupiter Perps: say that GUM is Jupiter's own order book and that its address read is public and needs no key. Send only the address the user asked about.

## 0.2.8 - 2026-12-25

- GMX: `relay_unknown` is a possible order status that the SDK types leave out, and a reverted relay leaves a signature that can still be used until its deadline. Say what to check before replacing an order.
- GMX: limit, trigger, edit and cancel requests can stay at `created`, so stop polling there and read the open orders.
- Velocity closes at 00:00 UTC on 31 December 2026. The skill now covers exits only, and what happens to a balance left behind.
- Drift: old positions were settled on 1 April 2026 and are no longer reported as exposure. Name the two claims and their deadlines.
- Jupiter: Beta markets are separate from the JLP accounts, so read both before calling a wallet flat. JLP liquidation takes all remaining collateral.
- Derive: options settle to an average or a future's settlement price, not the last price.
- GMX: give the unit and sign of funding and borrowing rates, which differ between its APIs.
- Say in the broad skill too that Jupiter's Beta markets are separate from the ones its CLI reads.
- GMX: read the price limit from the payload being signed. TWAP and stop-loss orders have none, and a stop entry can be built so that it cannot fill.
- Boros: slippage is in APR points, not a share of the rate.
- GMX: gold, oil and stock markets charge more outside US market hours, and gold, silver and oil also liquidate sooner. Give both liquidation prices for a position held past the close.
- Jupiter shorts: read the borrow fee counter from the collateral's account. The other account gives a wildly wrong fee.
- GMX: money in the GMX Account is missing from positions, orders and the wallet, and some closes pay into it. Say how to read it.

## 0.2.7 - 2026-12-20

- Derive: `public/order_quote` takes a fully signed order, so it is no longer listed as an unsigned read. Withdrawals pay the owner wallet unless a `recipient` is signed.
- Keep GMX order status checks on the host that prepared the order. A different host can return `404` for a live request.
- Jupiter: name the official CLI's keyless position read, and correct the MCP note (77 tools, none for Perps).

## 0.2.6 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.2.5 - 2026-12-13

- Track GMX v2 orders with `fetchOrderStatus` and treat `prepared` and `relay_pending` as intermediate statuses. Note that the `@gmx-io/sdk` package version (3.x) is separate from the SDK v1 and v2 client generations.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.2.4 - 2026-12-02

- Use Velocity’s public SDK and migration guides after the source repository became private. Verify the cluster and spot market 0 mint before reporting collateral or settlement in USDT.

## 0.2.3 - 2026-11-15

- Drop the stale Jupiter Trading MCP domain count; the docs still list no Perps domain.

## 0.2.2 - 2026-11-11

- Remove the dead link to the legacy Drift account-management guide; the Velocity SDK README in the same entry covers the current program.
- Point the Velocity docs link at the current `/protocol` page.

## 0.2.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.

## 0.2.0

- Add standalone GMX position, Derive options, Velocity position, Pendle Boros, Jupiter perps procedures with concrete reads, worked outcomes and failure handling.
- Bundle source records, portable resources and routing/behavior exercises for independent installs.

## 0.1.6 · 2026-10-19

- Record that the Drift program is paused and its successor is Velocity, a new program deployment with new PDAs and the renamed `@velocity-exchange/sdk`; treat Drift SDK and accounts as legacy context.
- Note that GMX SDK v1 is being sunset in favor of SDK v2.

## 0.1.5 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.1.4 - 2026-09-10

- Repair Derive references after the official v3 documentation moved to docs.derive.xyz.

## 0.1.3 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.2 - 2026-09-06

Replace the dead Drift SDK documentation host with the current official JSDoc, and replace internal keywords with named protocol terms.

## 0.1.1 - 2026-09-05

Add controller ownership, authorized bot handoff and manual-order conflict guidance with offline acceptance cases.

## 0.1.0 - 2026-09-05

Initial independent derivatives pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
