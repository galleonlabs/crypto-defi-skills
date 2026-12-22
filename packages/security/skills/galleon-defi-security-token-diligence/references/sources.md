# Sources and what they can't show

Reviewed 2026-12-22. Use the narrowest read that answers the question. Everything in this table is readable without an account. If the user has already connected another data service, use it for the same question and name it; don't ask them to add one.

| Need | Where to read it | Evidence limit |
| --- | --- | --- |
| Chain, code, storage, calls, logs and receipts | A public reader for the exact chain | Tie related reads to one block. Missing old history and capped logs are coverage gaps |
| Verified source and launch history | The chain's own block explorer, or [Sourcify](https://docs.sourcify.dev/docs/api/) | Check that the source matches the deployed code; an explorer label is not authority |
| Pool identity, state and quotes | The exchange's own contracts and app | A quote holds for one size at one moment |
| Token risk flags | `https://api.gopluslabs.io/api/v1/token_security/{chain_id}?contract_addresses={address}` | Unsupported or missing fields remain unknown; a scanner result is not an audit |

Record the first reads in the [evidence format](evidence-format.md). That snapshot is a starting point; launch and pool discovery, control review and economic accounting need more evidence.

GoPlus's fields are described in its [field reference](https://docs.gopluslabs.io/reference/tokensecurityusingget_1).

## Research credit

A token-diligence prompt by Agent Chud, published 2026-09-05, motivated a dedicated workflow that ties economic claims to evidence. The original post was no longer available on 2026-12-13. Galleon Labs wrote these instructions independently, and no third-party prompt or code is included. The credit does not imply endorsement.
