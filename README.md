# Rivalead MCP

Competitor intelligence for your AI agent. Ask who competes with any company, compare their pricing with yours, audit your /vs pages, and track pricing and product changes, with sources.

## One command

```bash
npx rivalead
```

This finds Claude Code, Codex, Cursor, VS Code, Windsurf and Gemini CLI on your machine and connects two servers:

| Server | URL | Account |
| --- | --- | --- |
| `rivalead-free` | `https://rivalead.com/mcp/free` | None. Works right away. |
| `rivalead` | `https://rivalead.com/mcp` | Browser sign-in (OAuth) on first use. New emails get a free account. |

You don't copy a token. The installer backs up config files before changing them. Options: `--free` (only the no-account server), `--dry-run`, `--remove`.

Then ask: *"Use Rivalead to find linear.app's competitors and compare their pricing."*

## Other ways to install

**Claude Code plugin**

```
/plugin marketplace add imiraoui/rivalead-mcp
/plugin install rivalead@rivalead
```

**Claude Code CLI**

```bash
claude mcp add --transport http rivalead-free https://rivalead.com/mcp/free
claude mcp add --transport http rivalead https://rivalead.com/mcp
```

**Agent skill (any agent that supports skills)**

```bash
npx skills add imiraoui/rivalead-mcp
# or: npx skills add https://rivalead.com --skill rivalead
```

The skill helps the agent choose competitors, decide which changes to track, and take that watchlist through signup. It also reads published pricing and product changes without an account.

**Cursor:** add this to `~/.cursor/mcp.json`. **Gemini CLI:** `gemini extensions install https://github.com/imiraoui/rivalead-mcp`.

```json
{ "mcpServers": { "rivalead-free": { "url": "https://rivalead.com/mcp/free" }, "rivalead": { "url": "https://rivalead.com/mcp" } } }
```

**Claude.ai and ChatGPT:** add `https://rivalead.com/mcp` as a custom connector.

**Kiro, or a client without OAuth:** create a token in Rivalead settings under **AI assistants (MCP)** and send it as `Authorization: Bearer <token>`.

## What the tools do

`rivalead-free`: find competitors, compare pricing, tear down a website, check a /vs page, watch for pricing changes, search the SaaS market database, ads and leaderboards.

`rivalead` (your workspace): the competitors you track, their changes and evidence, pricing comparisons, briefings and battlecards. With actions enabled it can also create watches, save competitor facts and share battlecards.

[Setup for every MCP client](https://rivalead.com/integrations/mcp-server) · [Workspace settings](https://rivalead.com/app/settings#mcp) · [Privacy policy](https://rivalead.com/privacy) · [Setup support](https://github.com/imiraoui/rivalead-mcp/issues) · [Report a security issue privately](https://github.com/imiraoui/rivalead-mcp/security/advisories/new)

## License

The [MIT license](LICENSE) covers the installer, setup files and documentation in this repository. Rivalead retains its separate terms for the hosted service and workspace data.
