import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtemp, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");

test("standalone script runs through symlinked install paths and rejects unsupported providers", async () => {
  const temp = await mkdtemp(resolve(tmpdir(), "data-script-entry-"));
  try {
    const path = resolve(temp, "price-check.mjs");
    await symlink(resolve(root, "skills/galleon-defi-data/scripts/price-check.mjs"), path);
    const result = spawnSync("node", [path, "--provider", "paid"], { encoding: "utf8" });
    expect(result.status).toBe(1);
    expect(JSON.parse(result.stdout)).toEqual({ ok: false, error: "invalid_provider" });
  } finally { await rm(temp, { recursive: true, force: true }); }
});
