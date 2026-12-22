# Checking a proposal and its outcome

## Evidence record

Keep a short record: proposal identifier or hash, chain, account, target, value and data, decoded operations, the limits it sets, source block and time, and the result. Note a missing ABI, an unknown proxy implementation, nested calls that couldn't be read, a cut-off trace or missing token details as limitations.

Tell apart a revert caused by a missing allowance, an expired quote or an account policy from a tool that failed or doesn't support the feature.

## Recipient checks and address poisoning

Compare the complete destination with the user's intended recipient from a source they trust, such as an address they verified before or the recipient's own signed-in deposit page. A recent transfer, a tiny incoming payment, a familiar start and end, or an explorer label doesn't show who controls an address. Keep the chain and account type with the address; the same address can exist on several networks.

Apply the chain's checksum rules, then compare the full decoded address with the destination inside the actual request. A valid format does not establish ownership. If a name resolves to an address, record the resolved value and network, and treat a changed resolution as a new recipient. Show the full address. Never fill in the middle of a shortened one.

Check every beneficiary, including nested transfer recipients, refund destinations and the far side of a bridge. A simulation that accepts a lookalike address says nothing about who receives the money. If the evidence conflicts, leave the question open until the recipient is established; checking the first and last characters again cannot resolve a mismatch.

Guidance: [MetaMask on address poisoning](https://support.metamask.com/stay-safe/protect-yourself/wallet-and-hardware/address-poisoning-scams/). Minara's published work prompted this check; the wording here is our own.

## When a review goes out of date

A review holds for one exact request at one block. A changed nonce, balance, allowance, implementation, route or quote needs a fresh look, and an expired deadline needs a new quote from the app. If the result depends on another transaction, say so and check whether that one has gone through.

## Reading a finished transaction

A hash means submitted or identified, not successful. Check the chain and transaction, whether it was included, its receipt status, and the balance or allowance change it should have caused. For Safe, a successful outer receipt can contain a failed inner operation; read the Safe event and the recipient's balance. A replaced transaction or nonce conflict needs a lookup before anyone tries again.

For a cross-chain route, the source side settling does not prove arrival. Look for the route identifier, the destination receipt and the amount the intended recipient got; keep pending, refunded and failed separate. For an approval, check the new allowance rather than a transfer log. If the evidence is unavailable, leave the result open and name the next thing to read.
