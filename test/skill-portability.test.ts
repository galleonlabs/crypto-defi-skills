import { expect, test } from "bun:test";
import { mkdtemp, readdir, readFile, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { packages, root } from "../scripts/workspaces.ts";
import { validateCorpus } from "../scripts/content-pack/validation.ts";

test("every pack satisfies the same standalone format and discovery contract", async () => {
  for (const pack of await packages()) {
    const result = await validateCorpus(resolve(root, pack.directory));
    expect(result.issues.filter(issue => issue.severity === "error"), pack.id).toEqual([]);
    expect(result.skillCount, pack.id).toBeGreaterThan(0);
  }
});

async function help(script: string) {
  const child = Bun.spawn([script.endsWith(".ts") ? process.execPath : "node", script, "--help"], { stdout: "pipe", stderr: "pipe" });
  const [stdout, stderr, exitCode] = await Promise.all([new Response(child.stdout).text(), new Response(child.stderr).text(), child.exited]);
  return { stdout, stderr, exitCode };
}

// `npx skills add` links .claude/skills/<name> to .agents/skills/<name>. A helper that compares
// its own URL with the unresolved argv path prints nothing there and still exits 0.
test("every bundled command runs the same through a symlinked skill folder", async () => {
  const links = await mkdtemp(resolve(tmpdir(), "linked-skills-"));
  try {
    const commands: { label: string; direct: string; linked: string }[] = [];
    for (const pack of await packages()) {
      const skills = resolve(root, pack.directory, "skills");
      for (const skill of await readdir(skills)) {
        const scripts = await readdir(resolve(skills, skill, "scripts")).catch(() => [] as string[]);
        for (const script of scripts.filter(name => /(?<!\.test|\.d)\.m?ts$|\.mjs$/.test(name))) {
          const direct = resolve(skills, skill, "scripts", script);
          if (!/process\.argv|import\.meta\.main/.test(await readFile(direct, "utf8"))) continue; // a library, not a command
          commands.push({ label: `${skill}/${script}`, direct, linked: resolve(links, skill, "scripts", script) });
        }
        if (scripts.length) await symlink(resolve(skills, skill), resolve(links, skill));
      }
    }
    expect(commands.length).toBeGreaterThan(0);
    await Promise.all(commands.map(async ({ label, direct, linked }) => {
      const [expected, actual] = await Promise.all([help(direct), help(linked)]);
      expect(expected.stdout + expected.stderr, label).not.toBe("");
      expect(actual, label).toEqual(expected);
    }));
  } finally {
    await rm(links, { recursive: true, force: true });
  }
});
