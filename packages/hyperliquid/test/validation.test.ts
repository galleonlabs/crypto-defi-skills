import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { validateCorpus } from "../src/validation.ts";

test("the bundled corpus is valid", async () => {
  const result = await validateCorpus(resolve(import.meta.dirname, ".."));
  expect(result.skillCount).toBe(8);
  expect(result.issues).toEqual([]);
  expect(result.ok).toBe(true);
});

test("validate reads the given folder on either side of --json", async () => {
  const directory = await mkdtemp(join(tmpdir(), "hl-validate-"));
  try {
    await mkdir(join(directory, "skills/broken"), { recursive: true });
    await writeFile(join(directory, "skills/broken/SKILL.md"), "no frontmatter");
    for (const args of [["--json", directory], [directory, "--json"]]) {
      const result = spawnSync(process.execPath, [resolve(import.meta.dirname, "../src/cli.ts"), "validate", ...args], { encoding: "utf8" });
      expect(result.status).toBe(1);
      expect(JSON.parse(result.stdout)).toMatchObject({ ok: false, skillCount: 1 });
    }
  } finally { await rm(directory, { recursive: true, force: true }); }
});
