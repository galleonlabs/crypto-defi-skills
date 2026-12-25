# Changelog

## 0.2.3 · 2026-12-25

- Bundle data pack 0.8.4 in place of 0.6.2. It corrects several facts, including what AIXBT's `trend` measures, which AIXBT and CoinGecko reads need a key, where DefiLlama's paid key goes, and that GoldRush's general Streaming API docs are offline until January 2027.
- Ask CoinGecko for one contract address per request. It refuses two without a key, and the old text asked for up to ten.
- Refuse an empty minimum size in the yield screen. It used to drop the size floor without a word.
- Ask CoinGecko for full precision. It rounded prices above $1 to cents, and Bitcoin to whole dollars.
- Say that DefiLlama plans to shut down the free yields endpoints the yield screen reads.
- Add an optional public read of Coinbase Exchange trades to the market snapshot, to compare with CoinGecko and DefiLlama.
- Keep the four skills and the single public CoinGecko connection.

## 0.2.2 · 2026-10-25

- Bundle the reviewed data pack 0.6.2 cleanup with all four research skills and their self-contained resources.
- Derive source package identity/version from the immutable manifest to prevent integrity metadata drifting from the selected source.
- Preserve the single public CoinGecko MCP connection and the existing permission/install contract.

## 0.2.1 · 2026-10-08

- Clarify the public download, integrity verification, first questions and host installation checks.
- Preserve the reviewed data 0.6.0 resource pin and single public CoinGecko connection.

## 0.2.0 - 2026-10-08

- Bundle independently released data skills 0.6.0 at their immutable source revision, with per-resource integrity.
- Include source-aware onchain agent research and updated provider access evidence from the Ethereum skills review.
- Retain the single public CoinGecko connection and explicit installation boundaries.

## 0.1.1

- Prior public research plugin release.
