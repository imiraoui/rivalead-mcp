#!/usr/bin/env node
// npx rivalead: connect Rivalead to every AI coding agent on this machine in one step.
//
// Adds two remote MCP servers to each agent it finds:
//   rivalead-free  https://rivalead.com/mcp/free  no account, works immediately
//   rivalead       https://rivalead.com/mcp       your workspace; the agent opens a browser sign-in (OAuth) on first use
//
// No dependencies, no tokens to copy. Existing config files are backed up before they change.
// Flags: --free (only the no-account server), --dry-run, --remove, --help

"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const SERVERS = {
  "rivalead-free": "https://rivalead.com/mcp/free",
  rivalead: "https://rivalead.com/mcp",
};

const args = new Set(process.argv.slice(2));
if (args.has("--help") || args.has("-h")) {
  console.log(`Usage: npx rivalead [--free] [--dry-run] [--remove]

Connects Rivalead's MCP servers to Claude Code, Codex, Cursor, VS Code, Windsurf and Gemini CLI.
  --free     add only the no-account server (rivalead-free)
  --dry-run  show what would change, change nothing
  --remove   remove Rivalead from every agent it finds`);
  process.exit(0);
}
const DRY = args.has("--dry-run");
const REMOVE = args.has("--remove");
const servers = args.has("--free") ? { "rivalead-free": SERVERS["rivalead-free"] } : SERVERS;

const home = os.homedir();
const mac = process.platform === "darwin";
const win = process.platform === "win32";
const appData = process.env.APPDATA || path.join(home, "AppData", "Roaming");
const vscodeUser = mac
  ? path.join(home, "Library", "Application Support", "Code", "User")
  : win
    ? path.join(appData, "Code", "User")
    : path.join(home, ".config", "Code", "User");

const results = [];
const note = (agent, status, detail = "") => results.push({ agent, status, detail });

function onPath(cmd) {
  const r = spawnSync(win ? "where" : "which", [cmd], { stdio: "ignore" });
  return r.status === 0;
}

function backup(file) {
  if (!fs.existsSync(file)) return;
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  fs.copyFileSync(file, `${file}.bak-${stamp}`);
}

function writeFile(file, text) {
  if (DRY) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  backup(file);
  fs.writeFileSync(file, text);
}

// JSON-config agents: read, merge one key, write back. A file that is not plain JSON (e.g. has comments) is left alone.
function jsonAgent(agent, file, key, entry, { requireDir } = {}) {
  if (requireDir && !fs.existsSync(requireDir)) return;
  let data = {};
  if (fs.existsSync(file)) {
    const raw = fs.readFileSync(file, "utf8");
    if (raw.trim()) {
      try {
        data = JSON.parse(raw);
      } catch {
        note(agent, "skipped", `${file} is not plain JSON; add the servers by hand`);
        return;
      }
    }
  }
  const before = JSON.stringify(data);
  data[key] = data[key] && typeof data[key] === "object" ? data[key] : {};
  for (const name of Object.keys(SERVERS)) {
    if (REMOVE) delete data[key][name];
    else if (servers[name]) data[key][name] = entry(servers[name]);
  }
  if (JSON.stringify(data) === before) return note(agent, "unchanged", file);
  writeFile(file, JSON.stringify(data, null, 2) + "\n");
  note(agent, REMOVE ? "removed" : "connected", file);
}

function claudeCode() {
  if (!onPath("claude")) return;
  for (const [name, url] of Object.entries(REMOVE ? SERVERS : servers)) {
    if (DRY) continue;
    spawnSync("claude", ["mcp", "remove", "--scope", "user", name], { stdio: "ignore" });
    if (REMOVE) continue;
    const r = spawnSync("claude", ["mcp", "add", "--scope", "user", "--transport", "http", name, url], {
      encoding: "utf8",
    });
    if (r.status !== 0) return note("Claude Code", "failed", (r.stderr || r.stdout || "").trim().split("\n")[0]);
  }
  note("Claude Code", REMOVE ? "removed" : "connected", "claude mcp (user scope)");
}

function codex() {
  const dir = path.join(home, ".codex");
  if (!fs.existsSync(dir) && !onPath("codex")) return;
  const file = path.join(dir, "config.toml");
  let text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const before = text;
  for (const name of Object.keys(SERVERS)) {
    // Drop an existing [mcp_servers.<name>] table (up to the next table header).
    const re = new RegExp(`\\n?\\[mcp_servers\\.(?:"${name}"|${name})\\][\\s\\S]*?(?=\\n\\[|$(?![\\s\\S]))`, "g");
    text = text.replace(re, "\n");
  }
  if (!REMOVE) {
    for (const [name, url] of Object.entries(servers)) {
      text = `${text.replace(/\s*$/, "")}\n\n[mcp_servers.${JSON.stringify(name)}]\nurl = ${JSON.stringify(url)}\n`;
    }
  }
  text = text.replace(/\n{3,}/g, "\n\n").replace(/^\n+/, "");
  if (text === before) return note("Codex", "unchanged", file);
  writeFile(file, text);
  note("Codex", REMOVE ? "removed" : "connected", file);
}

function main() {
  claudeCode();
  codex();
  jsonAgent("Cursor", path.join(home, ".cursor", "mcp.json"), "mcpServers", (url) => ({ url }), {
    requireDir: path.join(home, ".cursor"),
  });
  jsonAgent("VS Code", path.join(vscodeUser, "mcp.json"), "servers", (url) => ({ type: "http", url }), {
    requireDir: vscodeUser,
  });
  jsonAgent(
    "Windsurf",
    path.join(home, ".codeium", "windsurf", "mcp_config.json"),
    "mcpServers",
    (url) => ({ serverUrl: url }),
    { requireDir: path.join(home, ".codeium", "windsurf") },
  );
  jsonAgent("Gemini CLI", path.join(home, ".gemini", "settings.json"), "mcpServers", (url) => ({ httpUrl: url }), {
    requireDir: path.join(home, ".gemini"),
  });

  const title = DRY ? "Rivalead (dry run, nothing changed)" : "Rivalead";
  console.log(`\n${title}\n`);
  if (!results.length) {
    console.log("No supported agent found (Claude Code, Codex, Cursor, VS Code, Windsurf, Gemini CLI).");
    console.log("Add this MCP server URL by hand: https://rivalead.com/mcp/free (no account)");
    console.log("Setup for every client: https://rivalead.com/integrations/mcp-server\n");
    return;
  }
  for (const r of results) console.log(`  ${r.status.padEnd(10)} ${r.agent.padEnd(12)} ${r.detail}`);
  if (REMOVE) return console.log("");
  console.log(`
Restart your agent, then try:
  "Use Rivalead to find linear.app's competitors and compare their pricing."

rivalead-free works right away with no account.${servers.rivalead ? `
rivalead (your workspace) asks you to sign in in the browser the first time; new emails get a free account.` : ""}
Claude.ai or ChatGPT: add https://rivalead.com/mcp as a custom connector.
Docs: https://rivalead.com/integrations/mcp-server
`);
}

main();
