# Contract reads

Each row is a view function: it reads a value and changes nothing. Take them all at one block, record the block's hash, and check it again afterwards to notice a reorganization.

## Interface and tokens

| Function | Ask | Tells you |
| --- | --- | --- |
| `asset()` | Vault | The underlying token |
| `supportsInterface(0x01ffc9a7)` | Vault | ERC-165 support; `0xffffffff` should answer false |
| `supportsInterface(0x620ee8e4)` | Vault | ERC-7540 queued redemption |
| `supportsInterface(0x2f0a18c5)` | Vault | ERC-7575 separate share token |
| `share()` | Vault, when ERC-7575 or ERC-7540 | The share token |
| `decimals()` | Share token and asset | Units, read separately for each |
| `balanceOf(owner)` | Share token | Shares still in the wallet |

An older ERC-4626 vault need not support ERC-165, so a failed answer proves neither kind. A symbol is not an identity.

## Instant exit

| Function | Account | Tells you |
| --- | --- | --- |
| `maxWithdraw(owner)` | Owner | Most assets that could leave now |
| `maxRedeem(owner)` | Owner | Most shares that could leave now |
| `previewWithdraw(assets)` | None | Shares that amount would use |
| `previewRedeem(shares)` | None | Assets those shares would return |

Some vaults don't work these limits out: Morpho Vault V2 always returns 0, while Symbiotic Core V2 and Ethena sUSDe return the full balance even when an exit would fail. Otherwise use the smaller supported part, in the unit the user asked about, and read exactly one matching preview for that part.

Previews can depend on who asks, for example when a caller has its own fee. If the user would leave through an app that routes the exit, a direct preview may not match what the app shows.

For example, a question about 1,000 shares with a 400-share limit leaves 600 outside. A full-size preview of 1,089 assets says nothing about the part that fits. A separate `previewRedeem(400)` returning 435.6 assets does, at that block.

## Queued exit

| Function | Account | Tells you |
| --- | --- | --- |
| `maxWithdraw(controller)` | Controller | Assets ready now |
| `maxRedeem(controller)` | Controller | Shares ready now |
| `pendingRedeemRequest(requestId, controller)` | Controller | Shares still waiting |
| `claimableRedeemRequest(requestId, controller)` | Controller | Shares ready to collect |

Record shares for both request reads. Read ID zero once where a vault aggregates. For nonzero IDs, go through the verified list and say whether it covers the controller's whole history. The standard has no function that lists requests, and scanning only recent events gives partial coverage.

Don't use redemption previews here. A controller's most assets is an observed bound, not a conversion of pending shares, and the wallet balance may be zero because the request already took the shares.

## Particular protocols

Centrifuge documents vaults that queue both ways and vaults that take deposits instantly but queue redemptions. Other queues, cooldowns and cancellation features have their own interfaces, so don't call every delayed exit ERC-7540.

## Sources checked 2026-12-19

- [ERC-4626](https://eips.ethereum.org/EIPS/eip-4626): limits, previews and rounding.
- [ERC-7540](https://eips.ethereum.org/EIPS/eip-7540): requests, controllers and queued claims.
- [ERC-7575](https://eips.ethereum.org/EIPS/eip-7575): separate share token and vault identity.
- [Morpho Vault V2](https://github.com/morpho-org/vault-v2/blob/main/src/VaultV2.sol): `max*` functions that return a constant 0.
- [Centrifuge vaults](https://docs.centrifuge.io/user/concepts/vaults/): deposit and redemption modes.
