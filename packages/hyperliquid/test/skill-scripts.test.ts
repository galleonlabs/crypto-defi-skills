import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { sizeRisk } from "../src/math.ts";

const root = resolve(import.meta.dirname, "..");

function run(relativeScript: string, args: string[]): Record<string, unknown> {
  const result = spawnSync(process.execPath, [resolve(root, relativeScript), ...args], { encoding: "utf8" });
  expect(result.status).toBe(0);
  expect(result.stderr).toBe("");
  return JSON.parse(result.stdout) as Record<string, unknown>;
}

describe("portable skill scripts", () => {
  test("risk sizing matches the package function", () => {
    const result = run("skills/hyperliquid-plan/scripts/risk.mjs", [
      "--side", "long", "--equity", "10200", "--risk-percent", "0.5", "--entry", "3000", "--stop", "2900",
      "--stop-slippage-bps", "10", "--entry-fee-bps", "4.5", "--exit-fee-bps", "4.5", "--size-decimals", "4", "--leverage", "3",
    ]);
    expect(result.size).toBe(0.4827);
    expect(result.stressedRiskUsd as number).toBeLessThanOrEqual(51);
  });

  test("eight-decimal risk stays inside the budget and matches the package", () => {
    const equity = "94914791.13476461";
    const result = run("skills/hyperliquid-plan/scripts/risk.mjs", [
      "--side", "long", "--equity", equity, "--risk-percent", "100", "--entry", "100", "--stop", "99",
      "--stop-slippage-bps", "0", "--entry-fee-bps", "0", "--exit-fee-bps", "0", "--size-decimals", "8",
    ]);
    const packaged = sizeRisk({
      side: "long", equityUsd: Number(equity), riskPercent: 100, entryPrice: 100, stopPrice: 99,
      stopSlippageBps: 0, entryFeeBps: 0, exitFeeBps: 0, sizeDecimals: 8,
    });
    expect(result.size).toBe(packaged.size);
    expect(result.size as number).toBeLessThanOrEqual(result.rawSize as number);
    expect(result.stressedRiskUsd as number).toBeLessThanOrEqual(result.riskBudgetUsd as number);
  });

  test("a short stop fills above its trigger in the script and the package", () => {
    const known = { stressedStopFill: 103.25, size: 3.7408 };
    expect(run("skills/hyperliquid-plan/scripts/risk.mjs", [
      "--side", "short", "--equity", "2500", "--risk-percent", "0.5", "--entry", "100", "--stop", "103",
      "--stop-slippage-bps", "25", "--entry-fee-bps", "4.5", "--exit-fee-bps", "4.5", "--size-decimals", "4",
    ])).toMatchObject(known);
    expect(sizeRisk({
      side: "short", equityUsd: 2500, riskPercent: 0.5, entryPrice: 100, stopPrice: 103,
      stopSlippageBps: 25, entryFeeBps: 4.5, exitFeeBps: 4.5, sizeDecimals: 4,
    })).toMatchObject(known);
  });

  test("sixteen size decimals finish inside the budget", () => {
    const result = run("skills/hyperliquid-plan/scripts/risk.mjs", [
      "--side", "long", "--equity", "2500", "--risk-percent", "0.5", "--entry", "100", "--stop", "97",
      "--stop-slippage-bps", "25", "--entry-fee-bps", "4.5", "--exit-fee-bps", "4.5", "--size-decimals", "16",
    ]);
    expect(result.size).toBeCloseTo(3.7441, 3);
    expect(result.size as number).toBeLessThanOrEqual(result.rawSize as number);
    expect(sizeRisk({
      side: "long", equityUsd: 2500, riskPercent: 0.5, entryPrice: 100, stopPrice: 97,
      stopSlippageBps: 25, entryFeeBps: 4.5, exitFeeBps: 4.5, sizeDecimals: 16,
    }).size).toBe(result.size as number);
  });

  test("risk rejects a duplicate option before sizing", () => {
    const result = spawnSync(process.execPath, [
      resolve(root, "skills/hyperliquid-plan/scripts/risk.mjs"),
      "--side", "long", "--side", "short",
    ], { encoding: "utf8" });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("duplicate option");
    expect(result.stdout).toBe("");
  });

  test("funding uses the supplied interval", () => {
    const result = run("skills/hyperliquid-monitor/scripts/funding.mjs", [
      "--side", "long", "--notional", "25000", "--rate", "0.00005", "--interval-hours", "4", "--hours", "24",
    ]);
    expect(result.ratePerHour).toBe(0.0000125);
    expect(result.accountCashflowUsd).toBeCloseTo(-7.5, 8);
  });

  test("review keeps funding signed", () => {
    const result = run("skills/hyperliquid-review/scripts/review.mjs", [
      "--side", "long", "--size", "0.5", "--entry", "3000", "--exit", "3090", "--entry-fee", "0.25",
      "--exit-fee", "1.2", "--funding", "-0.4", "--risk-usd", "50",
    ]);
    expect(result.netPnlUsd).toBeCloseTo(43.15, 8);
    expect(result.rMultiple).toBeCloseTo(0.863, 8);
  });
});
