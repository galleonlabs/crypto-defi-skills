import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";
import { packages, root } from "../scripts/workspaces.ts";

test("every package is independently releasable with aligned metadata and unique skills", async () => {
  const names = new Set<string>();
  const marketplace = JSON.parse(await readFile(resolve(root, ".claude-plugin/marketplace.json"), "utf8"));
  for (const pack of await packages()) {
    const path = resolve(root, pack.directory);
    expect(pack.manifest.private).not.toBe(true);
    expect(pack.manifest.repository.directory).toBe(pack.directory);
    expect(pack.manifest.repository.url).toBe("git+https://github.com/galleonlabs/crypto-defi-skills.git");
    expect(Object.keys(pack.manifest.dependencies ?? {})).toEqual([]);
    expect(marketplace.plugins.some((plugin: { name: string; source: string }) => plugin.name === pack.manifest.name && plugin.source === `./${pack.directory}`)).toBe(true);
    for (const kind of [".claude-plugin", ".codex-plugin"]) {
      const plugin = JSON.parse(await readFile(resolve(path, kind, "plugin.json"), "utf8"));
      expect(plugin.name).toBe(pack.manifest.name);
      expect(plugin.version).toBe(pack.manifest.version);
    }
    // A CLI that hardcodes its version instead of reading the manifest must match it.
    const cli = resolve(path, "src/cli.ts");
    const hardcoded = existsSync(cli) ? (await readFile(cli, "utf8")).match(/^const (?:version|VERSION) = "([^"]+)";$/m) : null;
    if (existsSync(cli)) expect((await readFile(cli, "utf8")).startsWith("#!/usr/bin/env node\n"), pack.id).toBe(true);
    if (hardcoded) expect(`${pack.id} cli ${hardcoded[1]}`).toBe(`${pack.id} cli ${pack.manifest.version}`);
    const folders = await readdir(resolve(path, "skills"));
    const { SKILL_CATALOG, RENAMED_SKILLS = {} } = await import(pathToFileURL(resolve(path, "src/index.ts")).href);
    const listed = [...SKILL_CATALOG.map((skill: { name: string }) => skill.name), ...Object.keys(RENAMED_SKILLS)];
    expect(listed.sort(), `${pack.id} catalog`).toEqual([...folders].sort());
    for (const skill of folders) {
      const body = await readFile(resolve(path, "skills", skill, "SKILL.md"), "utf8");
      const meta = parse(body.match(/^---\n([\s\S]*?)\n---/)![1]!);
      expect(names.has(meta.name)).toBe(false);
      names.add(meta.name);
      expect(meta.metadata.version).toBe(pack.manifest.version);
    }
  }
  expect(names.size).toBeGreaterThan(0);
});

test("every pack uses the shared build-time style checker", async () => {
  expect(existsSync(resolve(root, "scripts/check-style.ts"))).toBe(true);
  for (const pack of await packages()) {
    expect(pack.manifest.scripts.style).toBe("bun ../../scripts/check-style.ts");
    expect(String(pack.manifest.scripts.check).startsWith("bun run style &&")).toBe(true);
    expect(existsSync(resolve(root, pack.directory, "scripts/check-style.ts"))).toBe(false);
    expect(Object.keys(pack.manifest.dependencies ?? {})).toEqual([]);
  }
});
