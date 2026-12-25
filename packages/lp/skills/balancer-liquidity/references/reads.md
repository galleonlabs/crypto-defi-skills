# Read recipes and sources

Reviewed 2026-12-19. These recipes establish documented interfaces, not a live account or executed outcome.

Resolve `VAULT`, `ROUTER` and `QUERIES` for the selected chain and generation from the registry in Balancer's exit guide. Set `POOL`, `OWNER`, `BPT_IN` and `RPC_URL` from the position.

## V3 state and recovery quote

```sh
cast call "$VAULT" 'isVaultPaused()(bool)' --rpc-url "$RPC_URL"
cast call "$VAULT" 'isPoolPaused(address)(bool)' "$POOL" --rpc-url "$RPC_URL"
cast call "$VAULT" 'isPoolInRecoveryMode(address)(bool)' "$POOL" --rpc-url "$RPC_URL"
cast call "$VAULT" 'getPoolTokens(address)(address[])' "$POOL" --rpc-url "$RPC_URL"
cast call "$ROUTER" 'queryRemoveLiquidityRecovery(address,uint256)(uint256[])' "$POOL" "$BPT_IN" \
  --from 0x0000000000000000000000000000000000000000 --rpc-url "$RPC_URL"
```

V3 queries only answer when called from the zero address. If no pool state can be read, stop; do not assume the recovery route.

## V2 state and quote

```sh
POOL_ID=$(cast call "$POOL" 'getPoolId()(bytes32)' --rpc-url "$RPC_URL")
cast call "$POOL" 'inRecoveryMode()(bool)' --rpc-url "$RPC_URL"
cast call "$POOL" 'getPausedState()(bool,uint256,uint256)' --rpc-url "$RPC_URL"
cast call "$VAULT" 'getPoolTokens(bytes32)(address[],uint256[],uint256)' "$POOL_ID" --rpc-url "$RPC_URL"
```

A revert on `inRecoveryMode()` means the pool has no recovery mode, only its standard exits. `QUERIES.queryExit` returns what most pools will pay, but FX and Element pools do not support it, and they do not answer `getPausedState()` either. Exit encodings differ by pool type, including the proportional one: composable stable uses kind 2, not 1, and FX and Element pools take no exit kind. Follow that pool type's section in the guide.

## Gauge

```sh
cast call "$GAUGE" 'lp_token()(address)' --rpc-url "$RPC_URL"
cast call "$GAUGE" 'balanceOf(address)(uint256)' "$OWNER" --rpc-url "$RPC_URL"
cast call "$GAUGE" 'bal_pseudo_minter()(address)' --rpc-url "$RPC_URL"
```

## Provider state on 2026-12-19

`https://api-v3.balancer.fi/` did not answer, so read pool state from the contracts. `@balancer/sdk` is deprecated on npm (final release 6.2.1) and its repository has been archived since 2026-11-30. It still encodes recovery exits; if you use it, pin that version and compare its output with the contract quote.

## Primary sources

- [Manual exit guide](https://github.com/balancer/exit-ui/blob/main/MANUAL_EXIT.md) and [contract registry](https://github.com/balancer/exit-ui/blob/main/src/config/registry.json): exit calls by pool type, pause and recovery rules, gauges.
- [Balancer wind-down notice](https://balancer.fi/) and the official [withdrawal app](https://legacy.balancer.fi/)
- [BIP-928](https://forum.balancer.fi/t/7107) and its [onchain steps](https://forum.balancer.fi/t/7144)
- [Deprecated SDK](https://github.com/balancer/b-sdk)
