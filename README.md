# Rivalead MCP

Ask which pricing pages changed this week, compare a competitor's positioning, or prepare a sales battlecard using the evidence in your Rivalead workspace.

## Choose competitors and set up tracking

The [Rivalead agent skill](skills/rivalead/SKILL.md) helps you choose competitors, decide which changes to track, and take that watchlist through signup. It also reads published pricing and product changes without an account.

Install the skill on its own with `npx skills add https://rivalead.com --skill rivalead`. The Gemini CLI extension also includes it.

## Connect your workspace

1. In Rivalead settings, open **AI assistants (MCP)** and create a token. Choose read-only access for research.
2. Configure a Streamable HTTP server at `https://rivalead.com/mcp`. In the Authorization header, enter the word Bearer, a space, and the token.
3. Ask your assistant which competitors you track. The `list_competitors` tool returns an empty list when you have yet to add a competitor.

The server offers tools to read competitor changes, inspect the evidence, compare pricing and prepare a briefing. Enabling actions on a token also permits workspace changes such as creating watches, saving competitor facts and sharing battlecards. Live competitor questions and response drafts each cost one Research Credit. You can revoke each token in settings.

MCP access is available on every plan. Plan limits apply to the underlying features. Rivalead hosts the service. This repository provides public setup documentation.

[Setup for individual MCP clients](https://rivalead.com/integrations/mcp-server) · [Workspace settings](https://rivalead.com/app/settings#mcp)

## Kiro

Set `RIVALEAD_MCP_TOKEN` in the environment used by Kiro and approve that variable when Kiro asks. [Add Rivalead to Kiro](https://kiro.dev/launch/mcp/add?name=rivalead&config=%7B%22url%22%3A%22https%3A%2F%2Frivalead.com%2Fmcp%22%2C%22headers%22%3A%7B%22Authorization%22%3A%22Bearer+%24%7BRIVALEAD_MCP_TOKEN%7D%22%7D%7D).

[Privacy policy](https://rivalead.com/privacy) · [Setup support](https://github.com/imiraoui/rivalead-mcp/issues) · [Report a security issue privately](https://github.com/imiraoui/rivalead-mcp/security/advisories/new)

## License

The [MIT license](LICENSE) covers the setup files and documentation in this repository. Rivalead retains its separate terms for the hosted service and workspace data.
