# Review continuing authority

## Token allowances and typed data

An ERC-20 approval permits later spending by its spender; it need not transfer funds immediately. Read current allowance from the exact token/owner/spender tuple. Explain an unlimited approval even when current balance is small. Point out when a smaller amount or a shorter time would cover what the user meant. Changing or removing an approval is itself a wallet action for the user.

For ERC-2612, decode the domain and message together: chain ID, verifying contract, owner, spender, value, nonce and deadline. Check live nonce and expiry. A typed signature can authorize spending without the user sending an approval transaction; “gasless” is not “no authority.” Tokens can implement variants, so do not assume the standard message type from a label. [ERC-2612 specification](https://eips.ethereum.org/EIPS/eip-2612), reviewed 2026-09-05.

Permit2 separates time-bounded allowance transfers from signature-based transfers. Inspect both the token's allowance to Permit2 and the permission granted through Permit2 to the ultimate spender; revoking one layer need not erase the other. Bind the exact token, amount, spender, expiry and relevant nonce/witness to the intended route. Treat typed data that can't be decoded as unknown, and don't accept an address supplied by the app as the official deployment. [Official Permit2 overview](https://developers.uniswap.org/docs/protocols/permit2/overview), reviewed 2026-09-05.

## Smart accounts, sessions and delegation

Identify the actual account type and how it authorizes actions. Inspect permitted targets/selectors, token/native spend caps, cumulative budget, chain scope, validity window, replay/nonce protection, recipient constraints, revocation mechanism and who can alter the policy. A session described as limited may still reach a generic executor or delegatecall path that broadens its effects.

For Safe, inspect every operation in the proposed transaction, its Safe transaction hash and nonce, and current owners/threshold/modules/guard. Treat owner changes, threshold reductions, a new module or guard, and delegatecall as authority changes. The existing modules can matter even when owner signatures look correct. Configuration can change, so give the block it was read at.

A published proposal, collected signatures, a met threshold and an executed transaction are different states. When the user supplies a Safe transaction hash, recompute it from the transaction being reviewed; a mismatch means they are looking at something else.
