# Sources and verification

Reviewed 2026-10-08 against the [Ethereum agent tools directory](https://skills.eth.sh/), then the primary sources linked in each skill. The directory is discovery input, not a provider endorsement or evidence of authenticated access.

- [Nethermind DeFi Skills](https://github.com/NethermindEth/defi-skills): deterministic unsigned `build`, ordered approval/action output, static deployment resources and chain/action limitations.
- [Aave MCP tools](https://aave.com/docs/mcp/tools): deployment selectors, human-unit amounts, simulation/preparation and execution-plan branches.
- [Tenderly AI tooling](https://docs.tenderly.co/ai-tools/quickstart): OAuth, account/project selection, trace coverage and plan access.
- [Alchemy CLI](https://www.alchemy.com/docs/alchemy-cli): machine-readable command/schema discovery, simulation and separate wallet/admin capabilities.
- [Portals Foresight](https://foresight.portals.fi/docs/): transaction/batch simulation, bypassed checks, replay and paid x402 access.

These are independently authored procedures and an offline record diagnostic. No upstream runtimes or skill text are copied. Offline tests establish consistent failure handling and byte/sequence binding; documentation research does not prove live simulation, provider entitlement or financial execution. Recheck current schemas, deployments, supported networks and costs at use time.

## Upstream refresh, 2026-12-13

`@alchemy/cli@0.31.0` was installed in a scratch directory and its `agent-prompt` inspected without credentials: `evm simulate` wraps `alchemy_simulateAssetChanges`, `alchemy_simulateExecution` and their bundle variants, which Alchemy's [replacement guide](https://support.alchemy.com/articles/8324617353-what-to-use-instead-of-the-deprecated-alchemy-simulate-methods) says stopped working after 2026-09-30. No simulation request was sent, so whether those calls now fail was not observed. The Nethermind `defi-skills` README commands (PyPI 0.3.0) and WalletConnect Agent SDK beta status were rechecked and are unchanged.
