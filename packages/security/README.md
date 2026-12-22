# Galleon DeFi Security

**Inspect the token and the permissions you are taking on.**

Two read-only skills for looking before you decide. One investigates a token: who controls it, where the launch supply went, who holds the liquidity and whether a holder could really sell. The other reads a transaction, signature request or approval and compares what it would do with what you meant.

## What you can ask

> Investigate [token address] on Base. Show upgrade and transfer controls, holder concentration and how much could be sold before the price moves badly.

> Decode this approval. Who can spend what, and until when?

> Compare this token with the review from last month. What changed, and what evidence is missing now?

## Skills

| Skill | Use it to |
| --- | --- |
| `galleon-defi-security-token-diligence` | Investigate one exact token, or compare it with an earlier review |
| `galleon-defi-security` | Read a transaction, signature request, allowance or smart-account policy |

## Where requests go

Claude reads public chain data, block explorers and the GoPlus token check (`api.gopluslabs.io`), using the contracts and transactions you name. None of them needs an account. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach the web. They read and explain. They never prepare, sign, approve or send anything. A clean result is not a safety certificate: the report says what was checked, what wasn't and what stays unknown. Never paste a seed phrase or private key into a conversation.

## Credit, licence and support

Made by Andrew Wilkinson and Galleon Labs. [MIT licensed](LICENSE): keep the licence notice when you reuse the text. The [full collection on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/security) covers more review tools. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
