import { realpathSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const finite = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x);
const base58Alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

function isSolanaMint(value: string): boolean {
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) return false;
  let decoded = 0n;
  for (const digit of value) decoded = decoded * 58n + BigInt(base58Alphabet.indexOf(digit));
  const leadingZeroBytes = value.match(/^1*/)?.[0].length ?? 0;
  const significantBytes = decoded === 0n ? 0 : Math.ceil(decoded.toString(16).length / 2);
  return leadingZeroBytes + significantBytes === 32;
}

export function screen(snapshot: unknown, chain: string, token: string, minimumTvl: number, basis: "base" | "total", project?: string) {
  const solana = chain.toLowerCase() === "solana";
  const validToken = solana ? isSolanaMint(token) : /^0x[0-9a-fA-F]{40}$/.test(token);
  if (!chain || !validToken || !finite(minimumTvl) || minimumTvl < 0 || !["base", "total"].includes(basis) || (project !== undefined && !/^[a-z0-9-]{1,80}$/.test(project))) throw new Error("invalid_filter");
  const envelope = snapshot as { status?: unknown; data?: unknown } | null;
  if (!envelope || envelope.status !== "success" || !Array.isArray(envelope.data) || envelope.data.length > 100000) throw new Error("invalid_snapshot");
  const excluded: Record<string, number> = {};
  const rows: { pool: string; project: string; symbol: string | null; poolMeta: string | null; chain: string; underlyingTokens: string[]; tvlUsd: number; apyBase: number | null; apyReward: number | null; apy: number | null; apyMean30d: number | null; rankValue: number }[] = [];
  const seen = new Set<string>();
  const reject = (reason: string) => { excluded[reason] = (excluded[reason] ?? 0) + 1; };
  for (const value of envelope.data) {
    if (!value || typeof value !== "object") { reject("malformed_row"); continue; }
    const p = value as Record<string, unknown>;
    if (typeof p.pool !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(p.pool) || typeof p.project !== "string" || typeof p.chain !== "string") { reject("malformed_row"); continue; }
    if (project !== undefined && p.project !== project) { reject("project"); continue; }
    if (p.chain.toLowerCase() !== chain.toLowerCase()) { reject("chain"); continue; }
    if (!Array.isArray(p.underlyingTokens) || p.underlyingTokens.length !== 1 || typeof p.underlyingTokens[0] !== "string" || (solana ? p.underlyingTokens[0] !== token : p.underlyingTokens[0].toLowerCase() !== token.toLowerCase())) { reject("asset_exposure"); continue; }
    if (!finite(p.tvlUsd) || p.tvlUsd < minimumTvl) { reject("tvl"); continue; }
    const rankValue = basis === "base" ? p.apyBase : p.apy;
    if (!finite(rankValue)) { reject("missing_rank_metric"); continue; }
    if (seen.has(p.pool)) throw new Error("duplicate_pool");
    seen.add(p.pool);
    rows.push({ pool: p.pool, project: p.project, symbol: typeof p.symbol === "string" ? p.symbol : null, poolMeta: typeof p.poolMeta === "string" ? p.poolMeta : null, chain: p.chain, underlyingTokens: [p.underlyingTokens[0]], tvlUsd: p.tvlUsd, apyBase: finite(p.apyBase) ? p.apyBase : null, apyReward: finite(p.apyReward) ? p.apyReward : null, apy: finite(p.apy) ? p.apy : null, apyMean30d: finite(p.apyMean30d) ? p.apyMean30d : null, rankValue });
  }
  rows.sort((a, b) => b.rankValue - a.rankValue || a.pool.localeCompare(b.pool));
  return { chain, token, minimumTvlUsd: minimumTvl, basis, project: project ?? null, inputRows: envelope.data.length, matchedRows: rows.length, excluded, rows: rows.slice(0, 5), providerObservationTime: null };
}

// import.meta.main does not work on Node 23.6 to 24.2, where the script would exit 0 without a word.
function isMain(): boolean {
  try { return Boolean(process.argv[1]) && realpathSync(process.argv[1]!) === realpathSync(fileURLToPath(import.meta.url)); }
  catch { return false; }
}
if (isMain()) {
  try {
    const [file, chain, token, minimum, basis, project] = process.argv.slice(2);
    if (!file || !chain || !token || minimum === undefined || !basis || !["base", "total"].includes(basis) || ![7, 8].includes(process.argv.length)) throw new Error("invalid_arguments");
    // Number("") is 0, so an unset variable would silently remove the size floor.
    if (!/^\d+(\.\d+)?$/.test(minimum)) throw new Error("invalid_filter");
    if ((await stat(file)).size > 25_000_000) throw new Error("input_too_large");
    console.log(JSON.stringify(screen(JSON.parse(await readFile(file, "utf8")), chain, token, Number(minimum), basis as "base" | "total", project), null, 2));
  } catch (error) {
    const code = error instanceof Error && ["invalid_filter", "invalid_snapshot", "duplicate_pool", "invalid_arguments", "input_too_large"].includes(error.message) ? error.message : "invalid_input";
    console.log(JSON.stringify({ ok: false, error: code })); process.exitCode = 1;
  }
}
