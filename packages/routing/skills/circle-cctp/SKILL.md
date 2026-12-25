---
name: circle-cctp
description: "Use when tracking a Circle CCTP USDC burn, attestation and destination mint, including domain IDs, finality and failed-mint recovery."
license: MIT
compatibility: "Read-only protocol APIs or RPC through existing configured tools. No signer included."
metadata:
  author: "Galleon Labs"
  version: "0.6.4"
---

# Circle CCTP

Produce a burn-to-mint ledger for one Circle CCTP transfer. This workflow covers native USDC CCTP; token swaps, Circle Gateway and CCTP for other configured assets require their own contracts and terms.

## Establish version and message identity

Collect source hash, source/destination chains and domains, USDC contracts, raw amount, depositor and encoded mint recipient. Domain IDs are CCTP identifiers, not EVM chain IDs. Resolve CCTP version, supported domains, contract addresses and finality from current Circle sources. Never combine a V1 burn with a V2 receive path. CCTP V1 (Legacy) `depositForBurn` has been disabled on every chain except Noble since 2026-12-01; plan new transfers on V2 and treat a V1 burn as an existing message to reconcile.

For planning, inspect burn allowance, max fee, requested finality, destination caller restriction and recipient encoding. The burn accepts any nonzero recipient, even an address nobody controls, and V2 has no call to replace it, so check it first. On Solana `mintRecipient` is the recipient's USDC token account, not the wallet address. That account must exist or the mint fails; Circle's forwarding creates it only if the fee request has `&includeRecipientSetup=true` and the hook data asks for it. For a Hyperliquid balance, set `mintRecipient` and `destinationCaller` both to that chain's `CctpForwarder`, build the hook data exactly as [Circle's HyperCore guide](https://developers.circle.com/cctp/howtos/transfer-usdc-from-ethereum-to-hypercore) shows (version 0, then the account, then `0` for perps or `4294967295` for spot), and add `&hyperCoreDeposit=true` to the forwarding fee request below, which is higher; Circle says a wrong address loses the funds for good. The account must be a wallet whose private key the user holds, not a Safe: Hyperliquid accepts no contract signatures. On Stellar `mintRecipient` and `destinationCaller` must both be Circle's `CctpForwarder`, with the real recipient in the hook data; Circle says funds sent any other way are permanently stuck. Circle takes Fast Transfer and forwarding fees out of the burned USDC, so the recipient gets the burn amount minus `feeExecuted`. Read the rates at `GET https://iris-api.circle.com/v2/burn/USDC/fees/{sourceDomain}/{destinationDomain}`, adding `?forward=true` for forwarding: `minimumFee` is in basis points and can be a fraction (1.3 is 0.013%); `forwardFee` is in millionths of a USDC. `maxFee` must cover both. A burn on Stellar takes its amount and `maxFee` in seven decimals, ten times the six-decimal figures in the fee API and the message. If it is too low for Fast Transfer, the burn still succeeds but waits for full finality. With forwarding, Circle charged the whole `maxFee` on all 121 burns checked on 2026-12-25, so padding it costs the recipient. Without forwarding, destination gas is a separate cost. Paying these fees upfront needs a signed quote, the separate `TokenMessengerWithFees` contract and a source chain on Circle's upfront-fee list, which excludes Solana. Return unsigned terms; do not burn, sign an authorization or enable forwarding to test readiness.

## Read burn and attestation

Confirm source receipt, actual burn event and emitted message. Save message bytes/hash and source domain before waiting. Query Circle's current message endpoint in [reads](references/reads.md), matching the correct message if a source transaction emitted several. An attestation can remain pending until the required source finality; a successful source receipt is not a destination balance.

Verify the returned source/destination domains, token, recipient, amount and finality against the saved intent. Circle's API returns null for Stellar addresses; read those from the raw `message`. Pending or rate-limited retrieval gets bounded backoff; do not poll indefinitely or switch to a new burn.

## Reconcile mint or recovery

For a completed transfer inspect destination `receiveMessage` receipt/events and actual USDC credit to the encoded recipient. For a Hyperliquid deposit, `destinationDomain` is 19 and `mintRecipient` is Circle's `CctpForwarder` (`0xb21D281DEdb17AE5B501F6AA8256fe38C4e45757`). The real account is bytes 32 to 51 of the hook data, counting from 0, shown as `forwardRecipient` in the mint transaction's `MintAndForward` event. It is credited on HyperCore, not HyperEVM, with the burn amount minus `feeExecuted`, less 1 USDC (`fee` in the ledger entry) on a new account's first spot deposit. Look in that account's Hyperliquid `userNonFundingLedgerUpdates` for a `send` from `0x6B9E773128f453f5c2C60935Ee2DE2CBc5390A24` (perps) or a `spotTransfer` from `0x2000000000000000000000000000000000000000` (spot). Check used-message/nonce state with the deployed version's ABI. A forwarding service's accepted status is weaker than that proof.

If mint submission failed, diagnose destination gas, caller restriction, attestation/finality and already-used state for the original message. Retry only the appropriate receive/recovery step within separately authorized scope after reconciling existing attempts. Never repeat the source burn as a remedy. On consumed-message state with missing local data, find the original mint rather than calling it lost funds.

## Worked result

Synthetic source burns 1,000 USDC and finality is sufficient; attestation exists, destination receive reverted for insufficient gas and no mint occurred. Report source burned/attested, destination unminted, and original-message gas recovery. A second burn would create a second transfer rather than repair the first.

## Sources and limits

Primary documentation and source reviewed 2026-12-13; no account authorization, signing or financial action was tested. [Read recipes and current primary sources](references/reads.md) ship with this skill. Recheck supported deployments and schemas before a consequential handoff. Research adds no permission to trade, transfer, vote or change account authority.
