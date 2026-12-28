# Kilde plugin

Kilde lets your assistant look up what Norwegian companies have published about themselves. Every answer says who published it, which version it is and when. Kilde never says whether the content is true.

The plugin holds two things: the address of the Kilde server (in `plugins/kilde/.mcp.json`) and a short guide telling the assistant when to use Kilde and how to cite it. Looking up public documents needs no account or sign-in. To read documents that are shared with you, or to accept an invitation in the chat, you sign in with your Kilde account in Claude or ChatGPT.

## Install

**Claude (web, desktop, Cowork).** Open Customize, then Plugins, choose Add, then Add marketplace, and enter `Kildeapp/kilde-plugin`. Then add Kilde, and connect it on the plugin's Connectors tab if it is not connected already. The plugin also shows up in Claude Code signed in to the same account.

**Claude Code.** Run `claude plugin install kilde --marketplace Kildeapp/kilde-plugin`.

**VS Code with GitHub Copilot.** Run "Chat: Install Plugin from Source" from the Command Palette and enter `https://github.com/Kildeapp/kilde-plugin`.

**Codex and the ChatGPT desktop app.** Run `codex plugin marketplace add Kildeapp/kilde-plugin`, then `codex plugin add kilde@kilde`.

**Cursor** (its documentation now calls it Grok Build). On a Teams or Enterprise plan, an admin can import the repository as a team marketplace. To install it for yourself, clone the repository, copy `plugins/kilde` to `~/.cursor/plugins/local/kilde` and reload the window.

**ChatGPT on the web.** The plugin is not in OpenAI's directory. Add the server instead: open `chatgpt.com/plugins`, select the plus button, choose Add custom MCP server, enter the server address from `plugins/kilde/.mcp.json`, and select OAuth or no authentication. Workspace settings may restrict this.

## Install links

`node scripts/links.mjs Kildeapp/kilde-plugin` prints the links for the website.

## Try a local copy

From the repository root:

- Claude Code, one session only: `claude --plugin-dir plugins/kilde`
- Codex: `codex plugin marketplace add .` then `codex plugin add kilde@kilde`
- Cursor: see the steps under Install

## Check

`claude plugin validate .` and `claude plugin validate plugins/kilde --strict`

## License

MIT, see [LICENSE](LICENSE). The licence covers this plugin, not the documents companies publish through Kilde.

## Privacy

See [PRIVACY.md](PRIVACY.md).
