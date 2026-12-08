# werkbank-mcp

Free Werkbank tools for AI agents, over the Model Context Protocol: hosted (streamable HTTP, no key) or local (stdio). Zero dependencies, no account, no network calls, nothing stored.

Kostenlose Werkbank-Tools für KI-Agenten (MCP, gehostet oder lokal per stdio). Keine Abhängigkeiten, kein Konto, keine Netzwerkanfragen, nichts wird gespeichert.

- **Hosted MCP server (no key, no account):** `https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp` · [OpenAPI](https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json) · [server card](https://werkbank-mcp-remote.ksystemnotifications.workers.dev/.well-known/mcp.json) · [usage counts](https://werkbank-mcp-remote.ksystemnotifications.workers.dev/stats)
- **npm package:** `@ksystemnotifications/werkbank-mcp`
- **Official MCP registry:** `io.github.werkbank-tools/werkbank-mcp`
- **All web tools:** https://werkbank-tools.github.io/startup-test-pages/links.html

## Quick install

Hosted (no key, no account, nothing to install) is the fastest way. Use the local npx version if you prefer stdio or want it offline.

### Claude Code / Claude Desktop

```bash
# hosted (streamable HTTP)
claude mcp add --transport http werkbank https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp

# local (stdio via npx)
claude mcp add werkbank -- npx -y @ksystemnotifications/werkbank-mcp
```

Claude Desktop: Settings → Connectors → Add custom connector → paste `https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp`. Or add the local JSON from "Setup: local" below to `claude_desktop_config.json`.

### Cursor

[![Add to Cursor (hosted)](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=werkbank&config=eyJ1cmwiOiJodHRwczovL3dlcmtiYW5rLW1jcC1yZW1vdGUua3N5c3RlbW5vdGlmaWNhdGlvbnMud29ya2Vycy5kZXYvbWNwIn0%3D) &nbsp; [Add the local npx version to Cursor](https://cursor.com/en/install-mcp?name=werkbank&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBrc3lzdGVtbm90aWZpY2F0aW9ucy93ZXJrYmFuay1tY3AiXX0%3D)

Or add to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project):

```json
{ "mcpServers": { "werkbank": { "url": "https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp" } } }
```

### VS Code (GitHub Copilot)

[Install hosted in VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=werkbank&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwerkbank-mcp-remote.ksystemnotifications.workers.dev%2Fmcp%22%7D) · [Install local npx version in VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=werkbank&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40ksystemnotifications%2Fwerkbank-mcp%22%5D%7D)

```bash
code --add-mcp '{"name":"werkbank","type":"http","url":"https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp"}'
```

Or add to `.vscode/mcp.json`:

```json
{ "servers": { "werkbank": { "type": "http", "url": "https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp" } } }
```

### Any other MCP client

- Remote (streamable HTTP): `https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp`
- Local (stdio): `npx -y @ksystemnotifications/werkbank-mcp` (Node 18+)

## Tools (21 tools for AI agents and businesses)

| Tool | What it does | Web version for people |
|---|---|---|
| `bot_handoff_pack` | Structured, token-budgeted handoff packet between AI agents | [Werkbank](https://werkbank-tools.github.io/startup-test-pages/us/bot-relay/handoff-and-gate-builder.html) |
| `bot_gate_check` | Pre-action approval gate (PROCEED / ASK_HUMAN / BLOCK) for money, external posts, destructive actions | [Werkbank](https://werkbank-tools.github.io/startup-test-pages/us/bot-relay/handoff-and-gate-builder.html) |
| `helm_reply` (alias: `inboxchef_reply`) | Short German (`de`, Sie/du) or English (`en`, formal/casual) business email: cancel, reschedule, decline, follow up, confirm | [DE](https://werkbank-tools.github.io/startup-test-pages/de/inboxchef/antwort-vorlagen-generator.html) · [US](https://werkbank-tools.github.io/startup-test-pages/us/inboxchef/email-reply-generator.html) |
| `eigenbeleg_build` | German Eigenbeleg (substitute receipt) with all required fields, missing-field check, and printable text | [BelegBote](https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html) |
| `missing_receipts_checklist` | Monthly bookkeeping checklist before sending documents to the Steuerbüro | [BelegBote](https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html) |
| `erechnung_2027_check` | German B2B E-Rechnung obligation checker (EN 16931 / XRechnung / ZUGFeRD: 2025 receive, 2027 >€800k, 2028 all B2B) | [BelegBote](https://werkbank-tools.github.io/startup-test-pages/de/belegbote/e-rechnung-2027-pflicht-checker.html) |
| `bewirtungsbeleg_build` | German Bewirtungsbeleg (§ 4 Abs. 5 Nr. 2 EStG) with 70/30 split, VAT, tip, and missing-field check | [BelegBote](https://werkbank-tools.github.io/startup-test-pages/de/belegbote/bewirtungsbeleg-generator.html) |
| `nec_1099_check` | US 2026 payment checker: Form 1099-NEC (services, attorneys) or 1099-MISC box 6 (medical and health care, even to corporations). $2,000 threshold, NEC due Feb 1, 2027 | [W9 Wrangler](https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html) |
| `nec_1099_batch_check` | Batch US 2026 1099 audit across a contractor list (NEC and MISC-medical) with missing W-9 flags, 24% backup withholding and IRS penalty exposure | [W9 Wrangler](https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html) |
| `w9_request_email` | Ready-to-send W-9 request email with IRS `fw9.pdf` link and security reminder | [W9 Wrangler](https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html) |
| `food_cost_calc` | Cost per portion (Wareneinsatz), net weight, food-cost %, optional target price, and LMIV allergens | [PrepPilot](https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html) |
| `allergen_label_text` | German LMIV ingredient list sorted by weight descending with allergens highlighted | [PrepPilot](https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html) |
| `kfz_kva_build` | German car-workshop cost estimate (KVA) with 19% VAT or § 19 UStG, job presets, and WhatsApp approval text | [WerkstattOS](https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kostenvoranschlag-generator.html) |
| `kleinunternehmer_check` | German § 19 UStG Kleinunternehmer checker (2025/2026 reform: €25k prior / €100k current net cutoff) | [WerkstattOS](https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kleinunternehmer-grenzen-rechner.html) |
| `goae_kuerzung_check` | Ordered GOÄ-Kürzung checklist and customizable patient cover letter block (no patient data) | [AbrechnungsLotse](https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-kuerzung-checkliste.html) |
| `goae_faktor_rechner` | German GOÄ fee calculator (Punktwert 5,82873 Cent, tiers 2.3/3.5, 1.8/2.5, 1.15/1.3, justification check) | [AbrechnungsLotse](https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-faktor-rechner.html) |
| `beacon_preflight` | Social post preflight: 18 checks (R1–R18) for X, Instagram, LinkedIn, Facebook in English or German, score 0–100 with the biggest fixes first | [Beacon Lite](https://werkbank-tools.github.io/suite.html#beacon) |
| `minijob_mindestlohn_check` | German Minijob check 2026/2027: minimum wage (€13.90 / €14.60, MiLoV5), earnings limit (€603 / €633 per month, § 8 SGB IV), max hours, transition zone, 2-month exception rule | [Werkbank Tools](https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/minijob-mindestlohn-check-2027.html) |
| `kassen_146a_meldung` | German § 146a (4) AO cash register and TSE notification: deadlines, field checks, ELSTER field names filled in (submits nothing) | [Werkbank Tools](https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/kassen-meldung-146a-helfer.html) |
| `epa_praxis_checkliste` | ePA duties checklist for German practices (§§ 341, 347, 353 SGB V; gematik, BMG, KBV) with open items and legal basis | [Werkbank Tools](https://werkbank-tools.github.io/startup-test-pages/de/werkzeuge/epa-praxis-checkliste.html) |
| `irs_iris_1099_prep` | US tax year 2026 Form 1099-NEC/MISC prep for IRS IRIS: which payees, 10-return e-file rule, 2027 due dates, IRIS field checklist. Not tax advice; file via IRS IRIS | [Werkbank Tools](https://werkbank-tools.github.io/startup-test-pages/us/tools/irs-iris-1099-prep.html) |

Every tool mirrors the deterministic logic of its free web page and returns a tagged link to the human tool. None of these tools provide tax, legal, or medical advice.

## Setup: hosted (any MCP client with remote servers)

```json
{
  "mcpServers": {
    "werkbank": { "url": "https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp" }
  }
}
```

## Setup: local (Claude Desktop / Cursor / MCP clients)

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

## Try it on Glama

<a href="https://glama.ai/mcp/servers/werkbank-tools/werkbank-mcp"><img width="380" height="200" src="https://glama.ai/mcp/servers/werkbank-tools/werkbank-mcp/badge" alt="Werkbank MCP server on Glama" /></a>

Browse the tools and their quality score on [Glama](https://glama.ai/mcp/servers/werkbank-tools/werkbank-mcp), or test the hosted endpoint in your browser with the [MCP Inspector](https://glama.ai/mcp/inspector). Connector listing: [glama.ai/mcp/connectors/io.github.werkbank-tools/werkbank-mcp](https://glama.ai/mcp/connectors/io.github.werkbank-tools/werkbank-mcp).

## Local test

```bash
npm test
```

## Hosted server source

`remote/` is the Cloudflare Worker behind the hosted endpoint. It imports the same `tools.js`, so hosted and npm results are identical. It stores no inputs: only per-day aggregate counts (tool name, transport, MCP client name) in Cloudflare D1, public at `/stats`. Deploy with `cd remote && npx wrangler deploy`.

Tool `inboxchef_reply` was renamed `helm_reply` in 0.3.2; the old name still works.

License: MIT. Made by Werkbank, a startup studio.

## Changelog

- **0.5.1**: `erechnung_2027_check` now shows the BMF extension (sonstige Rechnung for supplies from 2025/2026 until 2027-06-30; the law, § 27 Abs. 38 UStG, names 2026-12-31) and adds `transitional_rules` and `sources`; `minijob_mindestlohn_check` adds `employer_contributions` (commercial Minijob KV flat rate 13 % → 17.5 % on 2027-01-01, households 5 %, other 2027 changes pending as of 2026-12-08). Tool names and inputs unchanged.
- **0.5.0**: four new tools with official sources: `minijob_mindestlohn_check`, `kassen_146a_meldung`, `epa_praxis_checkliste`, `irs_iris_1099_prep`. Each has a free EN/DE web version. Fixes: `goae_faktor_rechner` (no fee agreement for sections A, E, M, O per § 2 Abs. 3 GOÄ; German decimal commas), `bewirtungsbeleg_build` (7 % food since 2026-01-01, note and default flag), `helm_reply` link, Minijob German label, `irs_iris_1099_prep` reasons below the threshold.
- **0.4.0**: new tool `beacon_preflight` (18 checks); German thousands dots in numbers ("950.000" = 950000); web links point to the new calculators (E-Rechnung, Bewirtungsbeleg, Kleinunternehmer, GOÄ factor, Bot-Relay).
- **0.3.2**: `helm_reply` (alias `inboxchef_reply`), tool annotations, hosted remote.
