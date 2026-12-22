# Worked task and changed evidence

Synthetic observations only.

## Worked successful task

**Request:** Review this finite approval and swap against my exact intent.

**Available evidence:** A complete decoded request the user was shown: approve exactly 100 USDC to the named router, then swap exactly 100 USDC for at least 0.04 ETH to the user's account, with matching chain and expiry. Their wallet's simulation shows only that allowance and balance change; every target is identified and no nested call is missing.

**Read sequence:** Decode the request and its nested calls, identify the targets, compare each change with the intent, check what the simulation covered and return a bounded verdict.

**Completed answer:** Matches the stated intent within these limits: chain, spender, finite 100 USDC allowance, recipient, minimum 0.04 ETH and expiry all agree, and the simulation shows the same effects. This covers this one request. It isn't a guarantee that the contracts are safe.

## Recovery and continuation

**Changed evidence:** A nested call grants an additional unlimited allowance to a different spender absent from the intent.

**Useful response:** Does not match intent. Name the extra spender and the unlimited grant, and say that a corrected request would need its own review. The main swap matching doesn't make up for it.
