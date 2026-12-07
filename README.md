# werkbank-mcp

Free Werkbank tools for AI agents, over the Model Context Protocol (stdio). Zero dependencies, no account, no network calls, nothing stored.

Kostenlose Werkbank-Tools für KI-Agenten (MCP, stdio). Keine Abhängigkeiten, kein Konto, keine Netzwerkanfragen, nichts wird gespeichert.

- **npm package:** `@ksystemnotifications/werkbank-mcp` (v0.2.0)
- **Official MCP registry:** `io.github.werkbank-tools/werkbank-mcp`
- **All web tools:** https://werkbank-tools.github.io/startup-test-pages/links.html

## Tools (9 tools covering all 7 Werkbank free web tools)

| Tool | What it does | Web version for people |
|---|---|---|
| `inboxchef_reply` | Short German (`de`, Sie/du) or English (`en`, formal/casual) business email: cancel, reschedule, decline, follow up, confirm | [DE](https://werkbank-tools.github.io/startup-test-pages/de/inboxchef/antwort-vorlagen-generator.html) · [US](https://werkbank-tools.github.io/startup-test-pages/us/inboxchef/email-reply-generator.html) |
| `eigenbeleg_build` | German Eigenbeleg (substitute receipt) with all required fields, missing-field check, and printable text | [BelegBote](https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html) |
| `missing_receipts_checklist` | Monthly bookkeeping checklist before sending documents to the Steuerbüro | [BelegBote](https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html) |
| `nec_1099_check` | US 2026 Form 1099-NEC checker ($2,000 threshold, Feb 1, 2027 deadline) | [W9 Wrangler](https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html) |
| `w9_request_email` | Ready-to-send W-9 request email with IRS `fw9.pdf` link and security reminder | [W9 Wrangler](https://werkbank-tools.github.io/startup-test-pages/us/w9wrangler/1099-checker-and-w9-request.html) |
| `food_cost_calc` | Cost per portion (Wareneinsatz), net weight, food-cost %, optional target price, and LMIV allergens | [PrepPilot](https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html) |
| `allergen_label_text` | German LMIV ingredient list sorted by weight descending with allergens highlighted | [PrepPilot](https://werkbank-tools.github.io/startup-test-pages/de/preppilot/allergen-etikett-food-cost-rechner.html) |
| `kfz_kva_build` | German car-workshop cost estimate (KVA) with 19% VAT or § 19 UStG, job presets, and WhatsApp approval text | [WerkstattOS](https://werkbank-tools.github.io/startup-test-pages/de/werkstattos/kostenvoranschlag-generator.html) |
| `goae_kuerzung_check` | Ordered GOÄ-Kürzung checklist and customizable patient cover letter block (no patient data) | [AbrechnungsLotse](https://werkbank-tools.github.io/startup-test-pages/de/abrechnungslotse/goae-kuerzung-checkliste.html) |

Every tool mirrors the deterministic logic of its free web page and returns a tagged link to the human tool. None of these tools provide tax, legal, or medical advice.

## Setup (Claude Desktop / Cursor / MCP clients)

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

## Local test

```bash
npm test
```

License: MIT. Made by Werkbank, a small startup studio.
