# Sources and verification

Research accessed 2026-09-05. The [provider reference](skills/galleon-defi-staking/references/providers.md) links primary documentation and distinguishes official SDKs, APIs, skills and MCP servers. Provider availability does not establish authenticated access, payment authority or successful transaction execution. Recheck versions, deployment identities, risk parameters, live balances and schemas at use time.

These are independently authored operational procedures. Upstream code and documentation are linked, not vendored. Names identify their providers and do not imply endorsement. No review below used a wallet, key, live simulation or real transaction.

## Protocol task expansion, checked 2026-09-27

- `galleon-lido-withdrawals`: source URLs, read recipes and synthetic evidence in `skills/galleon-lido-withdrawals/references/recipe.md`.

## Standalone protocol workflows, reviewed 2026-10-25

Each linked file records official interface sources and verification limits; documentation and synthetic decisions were checked.

- [Rocket Pool rETH entry and exit](skills/galleon-rocket-pool-reth/references/sources.md)
- [EigenLayer LST restaking and withdrawal](skills/galleon-eigenlayer-restaking/references/sources.md)
- [Symbiotic vault withdrawals](skills/galleon-symbiotic-withdrawals/references/sources.md)

## Upstream refresh, checked 2026-12-13

Registry, repository and documentation checks.

- [Symbiotic core v2.0.0](https://github.com/symbioticfi/core/releases/tag/v2.0.0): Core V2 ERC-4626 vaults use a withdrawal-queue contract with NFT requests instead of epochs; the V1 epoch interface remains for V1 vaults.
- [EigenLayer core contracts](https://github.com/Layr-Labs/eigenlayer-contracts): mainnet listed on v1.13.1, including `DurationVaultStrategy` from v1.12.0. Withdrawal and share-conversion functions cited by the skill were rechecked on `main`.
- [Rocket Pool v1.4 Saturn](https://github.com/rocket-pool/rocketpool/releases/tag/v1.4) (2026-02-11): the rETH conversion, collateral and `burn` functions cited by the skill are unchanged on `master`.
- [Lido WithdrawalQueueERC721](https://docs.lido.fi/contracts/withdrawal-queue-erc721/): status tuple, hint and claim signatures unchanged; npm `@lidofinance/lido-ethereum-sdk` 4.11.0.
