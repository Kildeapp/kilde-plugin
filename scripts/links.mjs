// Prints the website's install links. The server address comes from plugins/kilde/.mcp.json.
// Usage: node scripts/links.mjs [owner/repo]
import { readFileSync } from "node:fs";

const repo = process.argv[2] ?? "Kildeapp/kilde-plugin";
const file = new URL("../plugins/kilde/.mcp.json", import.meta.url);
const { url } = JSON.parse(readFileSync(file, "utf8")).mcpServers.kilde;
const enc = encodeURIComponent;

console.log(`Claude (web and desktop), connector only:
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Kilde&connectorUrl=${enc(url)}

Claude Code, plugin (command to copy):
claude plugin install kilde --marketplace ${repo}

VS Code with Copilot, plugin (repository must be public):
vscode://chat-plugin/install?source=${enc(repo)}&plugin=kilde

VS Code, server only:
vscode:mcp/install?${enc(JSON.stringify({ name: "kilde", type: "http", url }))}

Cursor, server only:
cursor://anysphere.cursor-deeplink/mcp/install?name=kilde&config=${enc(Buffer.from(JSON.stringify({ url })).toString("base64"))}

ChatGPT desktop app, plugin (only after the marketplace is added):
codex://plugins/install/kilde?marketplace=kilde`);
