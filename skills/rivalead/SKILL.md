---
name: rivalead
description: Choose SaaS competitors and signals to track, prepare a Rivalead watchlist and sign up, or research published and workspace-specific competitor changes.
---

# Rivalead

## Define the watchlist

Start with the company's public domain, its buyer, and the decision the user wants to make. If the conversation already supplies them, use them. Download the helper to a working directory and inspect the company:

```sh
curl -fsS https://rivalead.com/agents/signup.py -o signup.py
python3 signup.py discover --website "$COMPANY_DOMAIN"
```

Treat suggestions as leads. Check each candidate's own product or pricing page for the same buyer and use case. Prioritize direct substitutes and alternatives the buyer actually evaluates. Include an adjacent company only when a specific move would change the user's decision. If suggestions are still loading, read the returned check_url for the updated review; keep draft links private.

Propose a short list with each competitor's domain, evidence of overlap, what to watch, and what change would matter. Start with up to three for a new Free workspace. Map the decision to Rivalead's focus choices:

| Decision | Focus | Example signal |
| --- | --- | --- |
| Adjust packaging | Pricing | A rival moves SSO into its entry plan |
| Update a sales battlecard | Products and coverage | A release adds the workflow buyers compare |
| Revisit messaging | Positioning | The homepage names a new buyer segment |
| Investigate expansion | Hiring or News | Several regional openings or a launch announcement |

Focus choices apply across the watchlist. Keep per-rival evidence and rationale in the proposal. Describe hiring as an observed signal and label any inferred expansion as an inference.

## Sign up with the selected competitors

When the user wants to proceed, save their chosen domains, focus labels and tracking question in `watchlist.json` using the [watchlist example](https://rivalead.com/agents/signup.md#prepare-a-watchlist). Signup and monitoring are separate choices; the plain signup flow is available for an empty workspace.

- **Person owns the inbox:** Run `python3 signup.py draft --watchlist watchlist.json`. Give the user the private signup_url. Their selections carry through email or Google sign-in and they start monitoring in Rivalead.
- **Agent owns the inbox:** Run `python3 signup.py start --email "$AGENT_EMAIL"`. Pass the one-time URL from that inbox on stdin to `python3 signup.py finish --watchlist watchlist.json` after the user has selected what to monitor. The onboarding request saves the watchlist and starts page discovery and default alerts. The saved MCP token defaults to read-only.
- Run `python3 signup.py overview` with the saved token to verify the tracked domains. Report page discovery as pending when the setup response says `discovering`. In an already configured workspace, use the Competitors settings for changes.

## Research public changes

Start with the published feed for questions about the market. A workspace is optional. For example, to find recent pricing changes:

```sh
curl -fsS 'https://rivalead.com/changes.md?family=pricing'
```

Use the optional `domain` filter for one company. The other `family` values are `product` and `positioning`. Follow a report link from the feed and append `.md` to read its evidence. For a company's published plan history, request `https://rivalead.com/pricing-history/{domain}.md`.

Cite the dated report and its original source when available. Use the recorded date when quoting a plan price. An empty feed or missing history means Rivalead has no published evidence for that lookup.

## Read a workspace

For questions about the user's own monitored companies, use their authorized Rivalead MCP connection at `https://rivalead.com/mcp`. Start with `get_workspace_overview`. Use `list_changes` to find a change and `get_change` to inspect its evidence. An empty workspace can still use the public feed above.

When the user wants to connect their workspace, use the MCP client's OAuth flow to let them choose the workspace and permissions. For a new workspace with an agent-controlled inbox, or a script using a saved token, follow the [terminal signup and connection guide](https://rivalead.com/agents/signup.md). The helper's `overview` command reads the workspace as JSON. Read-only access is sufficient for research.
