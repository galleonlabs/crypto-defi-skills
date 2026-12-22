# Galleon DeFi Security

**Inspect the token and the permissions you are taking on.**

Two skills for looking before you sign. One investigates a token: who controls it, where the launch supply went, who holds the liquidity and whether a holder could really sell. The other decodes a transaction, signature or approval and compares what it would do with what you meant.

## What you can ask

> Investigate [token address] on Base. Show upgrade and transfer controls, holder concentration and how much could be sold before the price moves badly.

> Decode this approval. Who can spend what, and until when?

> Compare this token with the review from last month. What changed, and what evidence is missing now?

## Skills

| Skill | Use it to |
| --- | --- |
| `galleon-defi-security-token-diligence` | Investigate one exact token, or compare it with an earlier review |
| `galleon-defi-security` | Review a transaction, typed signature, allowance or smart-account policy |

## Where requests go

Claude can query the GoPlus Security API (`api.gopluslabs.io`), Tenderly simulation (`mcp.tenderly.co`), block explorers and public RPC endpoints, using the contracts and transactions you name. Nothing goes to Galleon Labs. See the [privacy policy](https://github.com/galleonlabs/crypto-defi-skills/blob/main/PRIVACY.md).

## Limits

The skills need a Claude session that can reach those services. They review; they don't sign, approve or send anything. A clean result is not a safety certificate: the report says what was checked, what wasn't and what stays unknown. Never paste a seed phrase or private key into a conversation.

## Licence and support

[MIT](LICENSE), copyright Galleon Labs. Keep the licence notice when you reuse the text; [ATTRIBUTION.md](ATTRIBUTION.md) has an optional credit line. The [full pack on GitHub](https://github.com/galleonlabs/crypto-defi-skills/tree/main/packages/security) also has an optional local evidence checker. Report a mistake in [GitHub issues](https://github.com/galleonlabs/crypto-defi-skills/issues) or email gm@galleonlabs.io.
