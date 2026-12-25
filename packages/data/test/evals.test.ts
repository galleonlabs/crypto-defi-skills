import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

test("standalone output cases carry inputs and concrete assertions", async () => {
  const dataset = JSON.parse(await readFile(resolve(import.meta.dirname, "../skills/galleon-defi-data/evals/evals.json"), "utf8"));
  expect(dataset.skill_name).toBe("galleon-defi-data");
  expect(new Set(dataset.evals.map((item: { id: number }) => item.id)).size).toBe(dataset.evals.length);
  for (const item of dataset.evals) {
    expect(item.prompt.length).toBeGreaterThan(50);
    expect(item.expected_output.length).toBeGreaterThan(50);
    expect(item.assertions.length).toBeGreaterThanOrEqual(3);
    expect(item.files).toEqual([]);
  }
});
