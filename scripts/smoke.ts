import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { capture, inParallel } from "./parallel.ts";
import { packages, root } from "./workspaces.ts";

const temporary = await mkdtemp(resolve(tmpdir(), "crypto-defi-pack-smoke-"));
try {
  const all = await packages();
  const result = JSON.parse((await capture("npm", ["pack", "--workspaces", "--json", "--ignore-scripts", "--pack-destination", temporary], root)).stdout);
  // npm 12 returns workspace results keyed by package name; earlier npm returns an array.
  const archives: { name: string; version: string; filename: string; files: { path: string }[] }[] = Array.isArray(result) ? result : Object.values(result);
  // Their references run these with Node, which rejects Bun APIs and some TypeScript syntax.
  const helpers = {
    name: "documented helpers on Node",
    run: async () => {
      const helper = async (path: string, ...args: string[]) => JSON.parse((await capture("node", [`packages/${path}`, ...args], root)).stdout);
      const aave = "lending/skills/galleon-aave-position/scripts";
      const stress = await helper(`${aave}/stress.ts`, `packages/${aave}/scenario.example.json`);
      if (stress.stressedHealthFactorWad !== "1219047619047619047") throw new Error("Aave stress example changed");
      const pools = resolve(temporary, "pools.json");
      await writeFile(pools, JSON.stringify({ status: "success", data: [] }));
      const screen = await helper("data/skills/galleon-defillama-yield-screen/scripts/screen.ts", pools, "Base", "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", "1000000", "base");
      if (screen.inputRows !== 0) throw new Error("Yield screen output changed");
      const evidence = await helper("security/skills/galleon-defi-security-token-diligence/scripts/evidence.ts", "validate", "packages/security/test/fixtures/token-diligence-valid.json");
      if (!evidence.valid) throw new Error("Evidence fixture rejected");
      const record = await helper("agent/skills/galleon-defi-agent-simulate/scripts/record.ts", "packages/agent/skills/galleon-defi-agent-simulate/scripts/example.json");
      if (!record.classification) throw new Error("Simulation record output changed");
      return "smoke: Aave stress, yield screen, token evidence and simulation record run on Node\n";
    },
  };
  await inParallel([helpers, ...all.map((pack) => ({
    name: pack.manifest.name,
    run: async () => {
      const packed = archives.find((item) => item.name === pack.manifest.name);
      if (!packed || packed.version !== pack.manifest.version) throw new Error("Packed identity mismatch");
      for (const other of all.filter((item) => item.id !== pack.id)) {
        if (packed.files.some((file) => file.path.startsWith(`packages/${other.id}/`) || file.path.startsWith(`skills/${other.id}-`))) throw new Error("Tarball contains another pack");
      }
      const consumer = await mkdtemp(resolve(temporary, `${pack.id}-`));
      await writeFile(resolve(consumer, "package.json"), JSON.stringify({ name: `smoke-${pack.id}`, private: true }));
      await capture("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", "--package-lock=false", resolve(temporary, packed.filename)], consumer);
      const cli = resolve(consumer, "node_modules", pack.manifest.name, "dist/cli.js");
      const node = async (...args: string[]) => (await capture("node", args, consumer)).stdout;
      if ((await node(cli, "--version")).trim() !== pack.manifest.version) throw new Error("Installed CLI version mismatch");
      const validated = JSON.parse(await node(cli, "validate", "--json"));
      const expected = await readdir(resolve(root, pack.directory, "skills"));
      if (!validated.ok || validated.skillCount !== expected.length) throw new Error("Installed skill validation failed");
      const catalog = JSON.parse(await node(cli, "catalog", "--json"));
      if (!catalog.ok || catalog.skills.length === 0) throw new Error("Empty installed catalog");
      await node("--input-type=module", "-e", `await import(${JSON.stringify(pack.manifest.name)})`);
      return `smoke: ${packed.name}@${packed.version}, ${validated.skillCount} skills, standalone npm install and Node CLI passed\n`;
    },
  }))]);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
