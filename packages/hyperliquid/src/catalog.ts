export const SKILL_CATALOG = [
  { name: "hyperliquid-setup", purpose: "Discover tools, verify a public market read, and map workflow readiness." },
  { name: "hyperliquid-wallet-audit", purpose: "Capture a public wallet's bounded activity and explain costs, realized outcomes and exposure with evidence." },
  {
    name: "hyperliquid-analyze",
    purpose: "Assess markets, funding, liquidity, catalysts, and strategy evidence.",
  },
  {
    name: "hyperliquid-plan",
    purpose: "Turn one intent into an exact unsigned ticket for any exchange action.",
  },
  {
    name: "hyperliquid-monitor",
    purpose: "Reconcile account, position, order, fill, funding, balance, and feed state.",
  },
  {
    name: "hyperliquid-execute",
    purpose: "Execute one explicitly approved exchange action and reconcile it.",
  },
  {
    name: "hyperliquid-review",
    purpose: "Journal activity and grade costs, outcomes, controls, and incidents.",
  },
  {
    name: "hyperliquid-engineer",
    purpose: "Build and review API, signing, data, and automation integrations.",
  },
] as const;

export type SkillName = (typeof SKILL_CATALOG)[number]["name"];
