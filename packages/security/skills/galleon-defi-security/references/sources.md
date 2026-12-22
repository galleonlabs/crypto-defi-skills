# Evidence sources

Reviewed 2026-12-22. Everything here can be read without an account. Send only the public addresses, transaction hashes or call data the question needs, never a signature, seed phrase or private key.

| Fact | Where to read it | Limits |
| --- | --- | --- |
| Code, storage, balances, allowances, logs and receipts | A public reader for the exact chain | Record the block. Old history can be missing and long log lists can be cut short |
| Verified source code, labels and past activity | The chain's own block explorer | A label isn't proof of ownership, and verified source isn't proof of safety |
| Known risks of a token | `https://api.gopluslabs.io/api/v1/token_security/{chain_id}?contract_addresses={address}` | Flags are observations. A missing field or an unsupported chain is unknown |
| Owners, threshold, nonce, modules and guard of a Safe account | The Safe contract itself, through the chain reader | A pending proposal in Safe's app isn't an executed transaction |

If the user has already connected another review service, use it for the same question and say which one supplied the result. Don't ask them to add one. If a source can't be reached, say which fact is missing.

## Reading a GoPlus reply

Resolve the exact chain and contract first. `is_honeypot`, `buy_tax`, `sell_tax`, `is_proxy`, `owner_address` and similar fields are GoPlus's own classifications. Use them to decide what to check, not as findings. Blank fields stay unknown. [Field reference](https://docs.gopluslabs.io/reference/tokensecurityusingget_1).

## Reading a Safe account

Read the chain, Safe version, owners, threshold, nonce, modules and guard. Look at pending transactions with the same nonce, because only one can go through. Collected signatures, a met threshold and an executed transaction are three different states. [How Safe accounts work](https://docs.safe.global/).

## Reading a simulation the user shares

Check the block it ran at, the sender, and whether balances, approvals or time were changed to make it work. Separate approvals and permits from net asset changes. A successful simulation shows what would have happened under those conditions; it doesn't show what will happen later.
