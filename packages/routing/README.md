# Galleon DeFi Routing Skills

[![npm](https://img.shields.io/npm/v/galleon-defi-routing-skills?color=0f766e)](https://www.npmjs.com/package/galleon-defi-routing-skills)
[![MIT](https://img.shields.io/badge/license-MIT-0f766e)](LICENSE)

**Follow a route all the way to its result.**

Compare swap and bridge quotes, inspect approval requirements and reconcile destination delivery, partial fills and refunds.

[Install one skill](#install-one-skill) · [Try a first task](#try-a-first-task) · [Sources](SOURCES.md) · [All packs](https://github.com/galleonlabs/crypto-defi-skills#independent-packs)

## Install one skill

```bash
npx skills add galleonlabs/crypto-defi-skills --skill lifi-cross-chain
```

Choose the receiving agent in the installer. Keep the skill's references and scripts with its `SKILL.md`. Each pack works on its own.

## Try a first task

> Use lifi-cross-chain to check whether [source transaction] delivered USDC from Base to Arbitrum. Verify the recipient, destination asset, amount and any partial delivery or refund.

Expected result: the workflow's required evidence, explicit gaps and a concrete next step. Replace the bracketed placeholders with real inputs. Installation adds procedures and local resources; provider access, accounts and signing stay with your agent.

## Protocol tasks

| Skill | Use for |
| --- | --- |
| [uniswap-swap](skills/uniswap-swap/SKILL.md) | quoting Uniswap swaps, inspecting Permit2 and reconciling AMM or order execution |
| [lifi-cross-chain](skills/lifi-cross-chain/SKILL.md) | comparing LI.FI quotes and reconciling destination delivery, partial fills and refunds |
| [zerox-swap](skills/zerox-swap/SKILL.md) | quoting a 0x API v2 swap or inspecting AllowanceHolder, Permit2, issues and minimum-output evidence before an unsigned handoff |
| [oneinch-swap](skills/oneinch-swap/SKILL.md) | quoting a 1inch Classic Swap v6.1 or distinguishing direct calldata, Fusion intents and protected API access |
| [cow-order](skills/cow-order/SKILL.md) | comparing a CoW Protocol quote, reviewing a signed-intent boundary, or reconciling order UID, partial fills, expiry and cancellation |
| [jupiter-swap](skills/jupiter-swap/SKILL.md) | quoting Jupiter Swap v2 on Solana, inspecting immutable order transactions, or reconciling managed execution and token-account deltas |
| [lcx-liberty-swap](skills/lcx-liberty-swap/SKILL.md) | quoting an LCX Liberty DEX swap on an EVM chain, comparing its after-gas floor with other providers, or building and checking its unsigned same-chain or cross-chain transaction |
| [satswap-swap](skills/satswap-swap/SKILL.md) | quoting a SATSWAP token swap on Base, comparing its after-fee floor with other providers, or checking its unsigned Uniswap V3 transaction byte for byte before a wallet handoff |
| [relay-bridge](skills/relay-bridge/SKILL.md) | preparing a Relay quote or tracking a cross-chain request through source confirmation, destination execution, delay or refund |
| [across-bridge](skills/across-bridge/SKILL.md) | comparing Across API quotes, inspecting exact_input versus min_output, or reconciling transfer status, destination actions and refunds |
| [circle-cctp](skills/circle-cctp/SKILL.md) | tracking a Circle CCTP USDC burn, attestation and destination mint, including domain IDs, finality and failed-mint recovery |

`lcx-liberty-swap` reads the user's own LCX Liberty DEX API key from the `LCX_API_KEY` environment variable only; no key is stored in this repository or the skill. When the variable is unset it stops with a message naming it and pointing to https://dex.lcx.com/dashboard, where a key is created by signing in. The key is never sent in a query string.
