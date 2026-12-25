# Changelog

## 0.4.8 - 2026-12-25

- Yearn: correct the worked example. With `max_loss = 100` a redeem worth 1,050 cannot return 990; the vault rejects anything below 1,039.50.
- Morpho's Actions API needs an API key.
- Euler Earn keeps a realized loss in the share price. Say how to read what is missing.
- Pendle: PT redeems for less than one unit while the exchange rate is below the recorded index. Selling YT before a discrete payout can forfeit accrued yield, and waiting after expiry forfeits yield.
- Yearn V3: plain `redeem` accepts any loss. Use the overload with a loss limit.
- Euler Earn: read share decimals from the vault.
- Ethena: the sUSDe cooldown and redeem calls exist only on Ethereum.
- Yearn: Katana Pre-Deposit shares are spent receipts, and Locked yvUSD needs a cooldown and an exit window.
- Morpho Vault V2: simulate a forced exit before reporting that nothing can leave.
- Vault exits: apyUSD and Concrete can report a full redemption while paying only a claim. Count it as available when the asset arrives.
- Vault exits: Maple's syrup tokens return 0 from every limit and preview although holders can request redemption.
- Pendle: YT yield and points pay a fee, 5% on most markets, that the API's yield leaves out.
- Vault exits: shares from a settled deposit request stay in the vault until claimed. Read them, or the position looks empty.
- Yearn: staked shares are missing from the wallet and the limits. Say where to read them and how to unstake.
- Pendle: yield from discrete-payout markets waits in a separate claim that the YT does not show. Say where to read it.

## 0.4.7 - 2026-12-20

- Vault exits: name the vaults whose `maxWithdraw` and `maxRedeem` cannot be trusted, and simulate those exits instead.
- Ethena: the sUSDe cooldown can be set to zero, when an exit is a direct redeem. Read the live setting first.
- Spark: Savings has closed on some networks, Avalanche has its own exit, and withdrawal intents have a minimum amount.
- Yearn: previews do not include loss on withdrawal, and the Kong API refuses schema introspection.

## 0.4.6 - 2026-12-13

- Tighten README and skill wording, and point redirected documentation links at their current URLs.

## 0.4.5 - 2026-12-13

- Point Morpho Earn integration at the merged `morpho-integration` skill and REST and Actions APIs, with the January 31, 2027 GraphQL shutdown.
- Mark Spark Savings on Optimism, Unichain and Avalanche spUSDC as deprecated and withdrawal-only.
- Remove links to the retired Boomkin project, and build with Bun 1.4.5 and TypeScript 7.

## 0.4.4 - 2026-11-17

- Drop the Pendle maturity compatibility claim about offline examples the skill does not ship.

## 0.4.3 - 2026-11-15

- Record that the yDaemon repository is archived and stop suggesting it as a compatibility fallback to Kong.

## 0.4.2 - 2026-11-11

- Point Ethena staking and mint-order docs at the current technical-design paths.

## 0.4.1 - 2026-10-25

- Inline the domain-specific worked comparison and recovery case; remove the repeated intake/preferences wrapper.
- Consolidate current protocol routing and package documentation while preserving standalone skill resources and public names.

## 0.4.0 - 2026-10-25

- Add standalone protocol procedures for Yearn vault deposit and exit review, Spark and Sky savings exits, EulerEarn vault allocation and exit, Ethena sUSDe staking and cooldown.
- Include concrete reads, worked decisions, failure handling, self-contained sources and routing/behavioral fixtures.

## 0.3.1 · 2026-10-19

- Use only the documented Pendle `POST /v3/sdk/{chainId}/convert` operation; the older GET v2 Convert path is no longer documented.

## 0.3.0 · 2026-10-12

- Add an offline, dependency-free vault exit assessment with exact raw-unit arithmetic and block-bound observations.
- Separate synchronous previews from ERC7540 controller limits, pending requests and claimable shares, including external ERC7575 share tokens.
- Bundle worked snapshots, read recipes, behavioral exercises and executable regression coverage; preserve independent installation and financial authority boundaries.

## 0.2.1 · 2026-10-08

- Clarify the pack's purpose, single-skill installation and a first prompt with expected evidence.
- Align current npm examples and discovery metadata with this release; preserve protocol procedures and standalone package interfaces.

## 0.2.0 - 2026-09-27

Add focused protocol procedures: galleon-pendle-maturity, galleon-vault-exit. Include exact read recipes, worked decisions, protocol failure recovery, dated primary sources and behavioral fixtures. Preserve the original portable comparison skill and add protocol routing.

## 0.1.2 - 2026-09-09

Add task-specific intake, configurable provider and user preferences, calculated successful examples and recovery paths. Preserve standalone installation and existing authorization boundaries.

## 0.1.1 - 2026-09-06

Replace the dead Ethena sUSDe rewards documentation URL with the current official page, and replace internal keywords with named protocol terms.

## 0.1.0 - 2026-09-05

Initial independent yield pack with official provider references, operational workflows, evidence requirements and portable Agent Skills metadata.
