# Releasing

How to update each place Buzzfy is listed. Every claim links to its source. Where a source says nothing, this page says "not documented".

## In this repo

- One plugin version for all manifests: `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `.grok-plugin/plugin.json`, `.codex-plugin/plugin.json`. Bump them together.
- `server.json` is the MCP Registry entry. It has its own version (see [MCP Registry](#mcp-registry)).
- CI runs `node scripts/check-manifests.mjs` on every PR and push to main. It fails when the plugin versions differ, when any JSON file does not parse, or when a `skills/<name>/SKILL.md` has a `name` other than `<name>`. Run it locally before you push.

## OpenAI (ChatGPT and Codex plugin directory)

The listing is a ZIP uploaded at [platform.openai.com/plugins](https://platform.openai.com/plugins). It does not read this repo. Source: [Submit and update plugins](https://developers.openai.com/plugins/deploy/submission).

- **Tool changes on the server:** OpenAI scans the hosted MCP server daily. Tool changes that pass the checks go live with no new package or publish step.
- **A held tool change:** the tool keeps its last approved definition. New tools stay off until approved. Two ways out, both under Plugins › Buzzfy › MCPs › the server › Issues:
  - fix the tool, deploy, then **Rescan**;
  - **Appeal** if the finding is wrong. Automatic MCP updates pause during an appeal.
- **Skills, metadata, assets:** upload a new ZIP to the existing plugin ("Upload plugin to make changes"). Each upload is reviewed as a new package version.
- The Codex manifest format is in [Build plugins](https://developers.openai.com/codex/plugins/build). Root `plugin.json` is the main manifest; `.codex-plugin/plugin.json` is a compatibility fallback.

## Claude (connectors directory and plugin directory)

Both are managed at [claude.ai/directory/manage](https://claude.ai/directory/manage).

- **Connector (claude.ai/directory/buzzfy):** deploy tool changes to the server; no resubmission. The tool names shown on the listing are listing details: change them with a listing edit, which a reviewer approves. Source: [Manage your listing after publishing](https://claude.com/docs/connectors/building/after-publishing).
- **Plugin bundle:** the directory follows a tracked branch or tag of a GitHub repo, scans each new commit, and publishes it per the plugin's publish setting. Raise `version` with every release, because installed copies use it to tell that an update exists. A failing or held version leaves the last published one live. Source: [Submit your plugin › Update a published plugin](https://claude.com/docs/plugins/submit#update-a-published-plugin).
- Whether Buzzfy's plugin bundle is submitted there: not documented in this repo. Check the portal.
- **Claude Code marketplaces:** Buzzfy is not in Anthropic's `claude-plugins-official` marketplace, and this repo has no `.claude-plugin/marketplace.json`. Claude Code users who install a directory plugin get it as `<name>@synced`. Source: [Publish and distribute a plugin](https://code.claude.com/docs/en/plugins/publish).

## Cursor marketplace

- The listing is Cursor's own copy at [cursor/plugins › third_party/buzzfy](https://github.com/cursor/plugins/tree/main/third_party/buzzfy), added by Cursor staff in [cursor/plugins#1438](https://github.com/cursor/plugins/pull/1438) on 2026-12-05. MCP only, no skills, author "Cursor". It does not update from this repo.
- Cursor Publisher Terms §2.1: "Publisher will request a re-index from Anysphere after modifying the Plugin". Source: [cursor.com/marketplace-publisher-terms](https://cursor.com/marketplace-publisher-terms).
- Cursor's [marketplace security page](https://cursor.com/help/security-and-privacy/marketplace-security): "Plugins in the marketplace are not automatically updated from source code." Every update is reviewed by hand.
- **To update:** email marketplace-publishing@cursor.com with the plugin name, repo and commit. Don't resubmit the form; that makes a duplicate. Source: Cursor staff on [forum.cursor.com/t/171569](https://forum.cursor.com/t/171569) (2026-10-13). Cursor's email to us (Dec 7) came from marketplace-publishing@anysphere.co and said to reply there to change the listing.
- Open: on 2026-12-15 we asked Cursor to add our skills / list from this repo. Pending.

## Grok Bot and Grok web

- **Grok Bot:** its "Browse all apps" link goes to [cursor.com/marketplace](https://cursor.com/marketplace) ([Grok Bot overview](https://docs.grok.com/grok-bot/overview)). No separate step beyond the Cursor listing is documented.
- **Grok web:** users add `https://mcp.buzzfy.co/mcp` as a custom connector ([Connector management](https://docs.grok.com/grok/connector-management)). A public catalog submission: not documented.

## Grok Build community directory

[grok-build.directory](https://grok-build.directory) (formerly cursor.directory) is a separate community listing, owned by Bugra's account. Source code: [cursor/community-plugins](https://github.com/cursor/community-plugins).

- **To update:** the owner edits it at `/plugins/<slug>/edit`.
- Changing anything that affects the install (such as the MCP config) triggers a rescan, and an active listing is set inactive for the scan. Cosmetic edits (name, description) do not. Source: `apps/cursor/src/actions/update-plugin.ts`.
- Our MCP config is stored without a server name. In that case the install name comes from the MCP component's name, and only if that is empty from `"server"`. Source: `resolveMcpConfig` in `apps/cursor/src/components/plugins/detail/mcp-section.tsx`.

## Muse (Meta)

Approved and live since 2026-12-10 (portal message).

- Muse Connector Terms §2.2: re-submit for review and get Meta's approval **before** changing the connector's purpose, core functionality or data processing, or materially changing how user data is processed. Source: [platform.muse.ai/terms](https://platform.muse.ai/terms).
- Connector approval does not cover unapproved tools (§6.2 of [platform.muse.ai/docs](https://platform.muse.ai/docs)). Whether new tools on the server need re-review before Muse uses them: not documented.
- Status is only in the portal at [platform.muse.ai](https://platform.muse.ai). Meta does not answer status emails (§5.7 of the docs).

## MCP Registry

Entry `co.buzzfy/mcp`, from `server.json`.

- When the server's version changes, bump `version` in `server.json` and republish with `mcp-publisher publish` ([quickstart](https://modelcontextprotocol.io/registry/quickstart)). Each publish needs a new version; a published version cannot be changed. Source: [Versioning](https://modelcontextprotocol.io/registry/versioning).
- Login uses DNS: a `v=MCPv1` TXT record on the apex of buzzfy.co, then `mcp-publisher login dns --domain buzzfy.co --private-key <key>`. Source: [Authentication](https://modelcontextprotocol.io/registry/authentication).
