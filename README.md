# werkbank-mcp

Free Werkbank tools for AI agents, over the Model Context Protocol (stdio). No account, no network calls, nothing stored.

Kostenlose Werkbank-Tools für KI-Agenten (MCP, stdio). Kein Konto, keine Netzwerkanfragen, nichts wird gespeichert.

npm package: `@ksystemnotifications/werkbank-mcp` (published from the free npm account; the `werkbank-tools` npm org does not exist yet). Registry name: `io.github.werkbank-tools/werkbank-mcp`.

| Tool | What it does | Web version for people |
|---|---|---|
| `inboxchef_reply` | Short German business email: cancel, postpone, politely decline, follow up, confirm (Sie or du) | https://werkbank-tools.github.io/startup-test-pages/de/inboxchef/antwort-vorlagen-generator.html |
| `eigenbeleg_build` | German Eigenbeleg (substitute receipt) with all fields, missing-field check and printable text | https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html |
| `missing_receipts_checklist` | Monthly check before sending the month to the tax advisor | same as above |

The logic is the same as the free web pages. BelegBote is a tool aid, not tax advice.

## Use / Einrichtung

Claude Desktop or Cursor (`mcp.json` / Claude config):

```json
{
  "mcpServers": {
    "werkbank": {
      "command": "npx",
      "args": ["-y", "@ksystemnotifications/werkbank-mcp"]
    }
  }
}
```

Local test: `npm test`.

License: MIT. Made by Werkbank, a small startup studio.
