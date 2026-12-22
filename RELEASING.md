# Independent package releases

1. Update the selected package version in `package.json`, both plugin manifests, CLI version (content-only CLIs read the manifest), every skill's metadata, and its changelog. Other packages retain their versions.
2. Run `bun install`, `bun run check`, `bun run pack`, and `validate-agent-skills packages/<pack>/skills` when skills changed. That last command is a local maintainer tool; contributors use [skills-ref](CONTRIBUTING.md#reusable-cloud-development-setup).
3. Commit and push the source. Wait for CI and the discovery artifact release for that exact commit. A commit that touches only root documents starts no discovery run; start one with `gh workflow run discovery.yml --ref main`.
4. Publish through the `publish.yml` workflow, which authenticates with npm trusted publishing; no npm token is involved. It only runs from `main`, on the exact commit from step 3. Check first with the default dry run, then publish:

   ```bash
   gh workflow run publish.yml -R galleonlabs/crypto-defi-skills -f pack=lp
   gh workflow run publish.yml -R galleonlabs/crypto-defi-skills -f pack=lp -f dry_run=false
   ```

   The workflow requires successful CI and a published discovery index for that exact commit, refuses an existing version, then validates and publishes only the selected package with provenance. `bun run release <pack> --preflight` checks the same gates from a clean checkout and never publishes. `bun run release` refuses to publish outside the workflow.

   **Trusted publishers.** All 17 packs have one. The dry run's last step reports whether npm trusts this workflow for the pack; without a publisher the dry run still passes, then the real publish fails with `ENEEDAUTH`. A package must exist on npm before it can have a publisher, so a new pack's first version uses the staged publish below. The owner then adds the publisher on npmjs.com, not with `npm trust`, which npm refuses with 403 for a CLI web login: **Settings → Trusted Publisher → GitHub Actions** with organization `galleonlabs`, repository `crypto-defi-skills`, workflow `publish.yml`, environment `npm-release` and **Allow npm publish** ticked. npm expires a publisher that has not completed a publish within 2 days, so add it just before the pack's next release. Once that release has landed, set **Settings → Publishing access** to "Require two-factor authentication and disallow tokens".

   If Actions is unavailable, stage from a clean, trusted local checkout with `npx -y npm@12.2.3 stage publish --access public --ignore-scripts` in the package directory; it goes live only when the owner approves it with 2FA on npmjs.com. npm removes direct publishing by 2FA-bypass tokens around January 2027.
5. Independently verify `npm view <name>@<version> repository dist` and install that exact version into a clean consumer project. Check the CLI version, catalog, validation, and the expected skills and references.
   Run `bun run smoke:registry <pack>` to check the public registry metadata, install the exact version without lifecycle scripts, verify the Node CLI and exports, and compare every published skill resource byte-for-byte with this checkout. `<pack>` is the workspace id, such as `lp`. A directory path is rejected before any registry request. Omit the pack id to check all packs. This explicit release check accesses the network; ordinary tests do not.
6. Tag the published commit as `<npm-name>@<version>` and create a GitHub release from the package changelog. Use package-qualified tags, not a shared `v<version>`.
7. Downstream consumers pin the reviewed commit, package subdirectory, version and expected skill list. Update their catalog only after the new source and npm release are available.

Registry publication and visibility can finish at different times. If a publish response is uncertain, inspect the exact version before attempting another publish. Never overwrite or reuse a published version. Discovery releases are immutable per source commit and separate from npm releases.

## Research plugin release and installation

The public plugin [`galleon-defi-research@0.2.2`](https://github.com/galleonlabs/crypto-defi-skills/releases/tag/galleon-defi-research%400.2.2) is distinct from the independently released npm packs listed in [README.md](README.md#independent-packs). The source template is `plugins/defi-research`; it bundles data pack 0.6.2 from `27b7cc4478f68dc988bb129a66f8a8f884b76aca`, as recorded by the build's `integrity.json`. Resource pins change only with an explicitly reviewed plugin release.

Download the exact [galleon-defi-research-0.2.2.zip release asset](https://github.com/galleonlabs/crypto-defi-skills/releases/download/galleon-defi-research%400.2.2/galleon-defi-research-0.2.2.zip), verify SHA-256 `08b0fe52bd3fa255c2ea77ee0a4d6edd14e518191d489a5711125e93ddcd975e`, then upload that ZIP through ChatGPT's plugin installation surface. GitHub's source-code ZIP is not the plugin installation artifact. Release asset downloads may require their redirected GitHub asset host in restricted network settings; retain TLS verification and do not forward credentials to arbitrary redirect destinations.

To verify the packaging locally without publishing, run `bun run plugin:pack` from the repository root. It produces `artifacts/galleon-defi-research-0.2.2.zip` with per-resource SHA-256 provenance. Compare it with the release asset only at the exact released source revision. Validate each generated skill directory with the pinned `skills-ref` procedure in [CONTRIBUTING.md](CONTRIBUTING.md#reusable-cloud-development-setup) and run `bun test test/research-plugin.test.ts` for the public-only connection contract. Previous immutable plugin releases remain available; never overwrite their assets.

A successful build or verified ZIP does not prove host installation acceptance or a connected MCP read. The plugin's CoinGecko MCP destination is `mcp.api.coingecko.com`, separate from the REST diagnostic's `api.coingecko.com`; permit it only when testing that host workflow. Follow the [plugin README](plugins/defi-research/README.md) for installation and publication boundaries.

## Claude plugin directory listings

The Claude plugin directory reads each listed pack from its folder (`packages/<pack>`) on the `claude-directory` branch. It copies the listing icon from `.claude-plugin/icon.png` only at the first portal save. To change it later, open the plugin's **Listing** tab, open **Icon** and select **Replace** (square PNG or JPEG, 512–2048 px). The listing shows a plain letter until Anthropic approves the icon. One that waits too long is deleted and marked **Expired**, so check for that after a first submission.

`claude-directory` is a separate read-only edition, not a copy of `main`. The directory refuses scripts, agent files and anything that looks like an install step, and it does not allow cryptocurrency transactions, whoever signs them. So for every listed pack (data, security, prediction, yield, portfolio and strategy) the branch:

- keeps only `.claude-plugin`, the README, the licences and the skills' Markdown and JSON, without the CLI, evals, `AGENTS.md`, `ATTRIBUTION.md`, `agents/openai.yaml` or provider setup;
- uses public sources that answer without an account, or a connection the user already has;
- explains positions, limits and approvals, and never prepares, signs or sends a transaction, or writes transaction data;
- keeps authorship and licence credit in the README and `LICENSE` files;
- has its own version numbers, which do not match npm's.

Strategy leaves out its engine there. Claude does the calculation itself and must first reproduce `references/known-answers.md` on the sample prices. When the engine's accounting changes on `main`, work those answers out again with it.

Do not switch a submission to `main`, and do not delete the branch. After a pack release, merge `main` into it, keep its deletions and its own skill text where they conflict, then carry over by hand only the corrected facts.

### Before pushing to `claude-directory`

One push rescans every listed pack, and a pack refused for its own content holds back the rest. The others, and any new connector from the same organization, are refused with "another plugin was refused" even after the first pack is fixed and approved. The directory does not say how long that lasts. On 22 December 2026 a refusal from that afternoon still counted after the fix, and one from two days earlier did not. Packs refused only for that reason do not extend it; check them again later. So get every pack right before pushing. A pack that is already live and has **Publish new versions automatically** on goes out to its users as soon as it passes.

1. Raise `version` in the pack's `.claude-plugin/plugin.json` and in each skill's metadata.
2. Read every text file, including the README and `plugin.json`, for install or download steps, shell commands, package manager names, variables such as `$TOKEN`, and names of settings or credential files. The directory refuses all of them from an unverified publisher. Remove the behaviour itself; do not reword it to pass. Plain phrases that spell a command are different: "vault read" is taken for the HashiCorp Vault command, so write "contract reads".
3. In a pack that is already live, keep code formatting and web addresses out of the skill text. Put addresses in the README or the link fields of `plugin.json`. Otherwise the directory does not accept a text change automatically. Data, security, prediction and yield need their public addresses, so get their text right before the first publish and expect later text changes to be refused until the publisher is Verified.
4. Run `validate-agent-skills packages/<pack>/skills` and `claude plugin validate packages/<pack>`, and check that relative links resolve. CI does not run on this branch.
5. Push to a side branch and check each changed pack in the portal: **Submit new**, choose a plugin, paste the folder's link on that branch, then **Validate**. Stop there, without submitting. This catches scripts, configuration fields and credential warnings. The full text check only runs after the real push.

Results appear in the developer portal about five minutes after a push. If a check has not started, use **Submit latest version** on the plugin's Versions tab. It also checks a refused version again without a new commit. Publish only the newest approved version. A reviewer's rejection needs **Resubmit for review**. Decide on an appeal first, because editing or resubmitting gives it up.
