# werkbank-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-werkbank-tools-werkbank-mcp-5b4063a0/badge.svg)](https://www.tensorblock.co/mcp/servers/github-werkbank-tools-werkbank-mcp-5b4063a0)

Free Werkbank tools for AI agents, over the Model Context Protocol: hosted (streamable HTTP, no key) or local (stdio). 66 tools. Zero dependencies, no account, nothing stored. The 21 core tools run offline; the 45 Twin-Door tools call the free hosted runtime.

Kostenlose Werkbank-Tools für KI-Agenten (MCP, gehostet oder lokal per stdio). 66 Tools. Keine Abhängigkeiten, kein Konto, nichts wird gespeichert. Die 21 Kern-Tools laufen offline; die 45 Twin-Door-Tools nutzen die kostenlose gehostete Laufzeit.

- **Hosted MCP server (no key, no account):** `https://werkbank-mcp-remote.ksystemnotifications.workers.dev/mcp` · [OpenAPI](https://werkbank-mcp-remote.ksystemnotifications.workers.dev/openapi.json) · [server card](https://werkbank-mcp-remote.ksystemnotifications.workers.dev/.well-known/mcp.json) · [usage counts](https://werkbank-mcp-remote.ksystemnotifications.workers.dev/stats)
- **Runtime source (45 Twin-Door tools):** https://github.com/werkbank-tools/werkbank-bots
- **npm package:** `@ksystemnotifications/werkbank-mcp`
- **Official MCP registry:** `io.github.werkbank-tools/werkbank-mcp`
- **All web tools:** https://werkbank-tools.github.io/agents.html (all 66 tools, EN/DE) and https://werkbank-tools.github.io/links/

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

## Tools (66 tools for SI agents and businesses)

### Twin-Door tools (45, new in 0.6.0, hosted)

Each also runs free on its own web page (EN/DE). Over stdio these call the hosted runtime, so they need network.

- `e_rechnung_2027_validator`: E-Rechnung 2027: does the e-invoice mandate apply to you? ([web](https://werkbank-tools.github.io/tools/e-rechnung-2027-validator/))
- `minijob_2027_cost_bot`: Minijob cost 2026/2027: employer contributions and the earnings limit ([web](https://werkbank-tools.github.io/tools/minijob-2027-cost-bot/))
- `live_docs_context_bot`: Version range check: do the docs match your installed version? ([web](https://werkbank-tools.github.io/tools/live-docs-context-bot/))
- `browser_accessibility_bot`: Color contrast check (WCAG 2.2 AA / AAA) ([web](https://werkbank-tools.github.io/tools/browser-accessibility-bot/))
- `us_1099_k_vs_nec_router`: 1099-K or 1099-NEC? Which form a payment needs ([web](https://werkbank-tools.github.io/tools/us-1099-k-vs-nec-router/))
- `bfsg_2026_access_check`: BFSG check: does the German Accessibility Act apply to you? ([web](https://werkbank-tools.github.io/tools/bfsg-2026-access-check/))
- `us_split_year_mileage_bot`: IRS mileage deduction with split-year rates ([web](https://werkbank-tools.github.io/tools/us-split-year-mileage-bot/))
- `gastro_7_19_vat_bot`: Restaurant VAT split: 7% food, 19% drinks ([web](https://werkbank-tools.github.io/tools/gastro-7-19-vat-bot/))
- `bewirtungsbeleg_70_30_bot`: Business meal receipt: the 70/30 split ([web](https://werkbank-tools.github.io/tools/bewirtungsbeleg-70-30-bot/))
- `kleinunternehmer_s_19_bot`: Kleinunternehmer check (§ 19 UStG): €25,000 / €100,000 ([web](https://werkbank-tools.github.io/tools/kleinunternehmer-s-19-bot/))
- `verzugszins_s_288_bgb_bot`: Late payment interest (§ 288 BGB) and the €40 flat fee ([web](https://werkbank-tools.github.io/tools/verzugszins-s-288-bgb-bot/))
- `pendlerpauschale_2026_bot`: Commuter allowance 2026 (Pendlerpauschale) ([web](https://werkbank-tools.github.io/tools/pendlerpauschale-2026-bot/))
- `goae_ebm_2027_fee_bot`: GOÄ fee calculator: points × factor ([web](https://werkbank-tools.github.io/tools/goae-ebm-2027-fee-bot/))
- `irs_backup_withholding_missing_w9_risk`: Backup withholding (24%) when a W-9 is missing ([web](https://werkbank-tools.github.io/tools/irs-24-backup-withholding-missing-w-9-risk-calculator/))
- `iban_bic_ust_idnr_format_validator`: IBAN, BIC and VAT ID format check ([web](https://werkbank-tools.github.io/tools/sepa-iban-bic-ust-idnr-format-validator-mcp-web/))
- `gobd_aufbewahrungsfristen_checker`: Retention periods (GoBD): 6, 8 or 10 years? ([web](https://werkbank-tools.github.io/tools/gobd-aufbewahrungsfristen-checker-6-8-10-jahre/))
- `hu_au_ueberziehung_bussgeld_rechner_kfz`: Overdue vehicle inspection (HU): fine and points ([web](https://werkbank-tools.github.io/tools/hu-au-berziehungs-bu-geld-rechner-kfz/))
- `haccp_kuehlketten_grenzwert_protokoll`: Cold chain limits (HACCP): is this temperature OK? ([web](https://werkbank-tools.github.io/tools/haccp-k-hlketten-grenzwert-protokoll-generator/))
- `goae_analogziffern_begruendung_6_abs_2`: GOÄ analog billing (§ 6 Abs. 2): fee and invoice line ([web](https://werkbank-tools.github.io/tools/go-analogziffern-begr-ndungs-helfer-6-abs-2/))
- `kfz_werkstatt_stundensatz_teile_kalkulator`: Workshop quote: labor rate, parts markup and VAT ([web](https://werkbank-tools.github.io/tools/kfz-werkstatt-stundensatz-teile-kalkulator/))
- `speisekarten_wareneinsatz_7_19_rechner`: Menu pricing from food cost (7% / 19%) ([web](https://werkbank-tools.github.io/tools/speisekarten-kalkulation-wareneinsatz-7-19-rechner/))
- `reisekosten_verpflegungsmehraufwand_rechner`: Travel meal allowance (Verpflegungsmehraufwand) ([web](https://werkbank-tools.github.io/tools/reisekosten-verpflegungsmehraufwand-2026-2027-rechner/))
- `reverse_charge_13b_ustg_rechnungspruefer`: Reverse charge (§ 13b UStG): who owes the VAT? ([web](https://werkbank-tools.github.io/tools/reverse-charge-13b-ustg-rechnungs-pr-fer/))
- `eu_ai_act_art50_classifier`: EU AI Act Art. 50: which transparency duty applies? ([web](https://werkbank-tools.github.io/tools/eu-ai-act-art50-classifier/))
- `eu_cra_scope_enisa_timer`: Cyber Resilience Act: 24h / 72h reporting deadlines ([web](https://werkbank-tools.github.io/tools/eu-cra-scope-enisa-timer/))
- `eu_pay_transparency_gap`: EU pay transparency: the 5% gender pay gap test ([web](https://werkbank-tools.github.io/tools/eu-pay-transparency-gap/))
- `de_erechnung_masterdata_preflight`: E-invoice duty by date: €800k threshold and transition ([web](https://werkbank-tools.github.io/tools/de-erechnung-masterdata-preflight/))
- `de_us_statutory_deadline_fristen`: Deadline calculator (§§ 187–193 BGB) ([web](https://werkbank-tools.github.io/tools/de-us-statutory-deadline-fristen/))
- `brand_locked_chart_social_card_renderer`: Social card maker with a contrast check ([web](https://werkbank-tools.github.io/tools/brand_locked_chart_social_card_renderer/))
- `pdf_table_form_strict_json_extractor`: Table total check: do the rows add up? ([web](https://werkbank-tools.github.io/tools/pdf_table_form_strict_json_extractor/))
- `email_dns_spf_dkim_dmarc_preflight_bot`: SPF and DMARC record check ([web](https://werkbank-tools.github.io/tools/email_dns_spf_dkim_dmarc_preflight_bot/))
- `sepa_girocode_gs1_barcode_print_preflight_bot`: GiroCode (EPC QR) payload builder ([web](https://werkbank-tools.github.io/tools/sepa_girocode_gs1_barcode_print_preflight_bot/))
- `clean_page_to_json_price_diff_watcher`: Price change check with alert threshold ([web](https://werkbank-tools.github.io/tools/clean_page_to_json_price_diff_watcher/))
- `agent_ffmpeg_media_micro_processor`: Loudness target check (LUFS) for podcasts and video ([web](https://werkbank-tools.github.io/tools/agent_ffmpeg_media_micro_processor/))
- `construction_cutlist_concrete_takeoff_bot`: Concrete volume calculator with waste ([web](https://werkbank-tools.github.io/tools/construction_cutlist_concrete_takeoff_bot/))
- `multi_carrier_dim_weight_landed_cost_bot`: Shipping: billable weight and landed cost ([web](https://werkbank-tools.github.io/tools/multi_carrier_dim_weight_landed_cost_bot/))
- `audited_excel_compiler`: Excel (.xlsx) builder with live formulas ([web](https://werkbank-tools.github.io/tools/audited-excel-compiler/))
- `docx_redline_engine`: Contract redline: Word file with tracked changes ([web](https://werkbank-tools.github.io/tools/docx-redline-engine/))
- `de_2027_bbg_lohnnebenkosten_bot`: Social security caps 2027 (BBG): which base applies? ([web](https://werkbank-tools.github.io/tools/de-2027-bbg-lohnnebenkosten-bot/))
- `publisher_bot_readiness_x402_auditor`: robots.txt check: may this crawler fetch this page? ([web](https://werkbank-tools.github.io/tools/publisher-bot-readiness-x402-auditor/))
- `foia_ifg_statutory_deadline_exemption_bot`: FOIA / IFG response deadline ([web](https://werkbank-tools.github.io/tools/foia-ifg-statutory-deadline-exemption-bot/))
- `de_nebenkosten_us_security_deposit_checker`: Utility statement / deposit deadline check ([web](https://werkbank-tools.github.io/tools/de-nebenkosten-us-security-deposit-checker/))
- `public_works_prevailing_wage_zoning_far_bot`: Site coverage (GRZ / GFZ) and prevailing wage check ([web](https://werkbank-tools.github.io/tools/public-works-prevailing-wage-zoning-far-bot/))
- `retention_closeout_audit`: California public works: retention release check ([web](https://werkbank-tools.github.io/tools/retention-closeout-audit/))
- `us_2027_wage_floor`: US minimum wage and exempt salary floor, Jan 1, 2027 ([web](https://werkbank-tools.github.io/tools/us-2027-wage-floor/))

### Core tools (21, offline)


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

- **0.6.0**: adds 45 deterministic Twin-Door tools (German and US rules for 2026/2027: Minijob 2027 cost, Pendlerpauschale, Verzugszins § 288 BGB, GoBD retention, Reverse charge § 13b, IBAN/BIC/USt-IdNr, GOÄ/EBM 2027, EU AI Act Art. 50, CRA reporting timer, EU pay gap, US backup withholding, 1099-K vs NEC, US 2027 wage floors, Excel and Word redline builders and more). They run on the werkbank-bots runtime (Cloudflare Workers, free plan); every result links its free web page. The 21 core tools are unchanged. npm 0.6.0 is pending; the hosted server already serves all 66.

- **0.5.1**: `erechnung_2027_check` now shows the BMF extension (sonstige Rechnung for supplies from 2025/2026 until 2027-06-30; the law, § 27 Abs. 38 UStG, names 2026-12-31) and adds `transitional_rules` and `sources`; `minijob_mindestlohn_check` adds `employer_contributions` (commercial Minijob KV flat rate 13 % → 17.5 % on 2027-01-01, households 5 %, other 2027 changes pending as of 2026-12-08). Tool names and inputs unchanged.
- **0.5.0**: four new tools with official sources: `minijob_mindestlohn_check`, `kassen_146a_meldung`, `epa_praxis_checkliste`, `irs_iris_1099_prep`. Each has a free EN/DE web version. Fixes: `goae_faktor_rechner` (no fee agreement for sections A, E, M, O per § 2 Abs. 3 GOÄ; German decimal commas), `bewirtungsbeleg_build` (7 % food since 2026-01-01, note and default flag), `helm_reply` link, Minijob German label, `irs_iris_1099_prep` reasons below the threshold.
- **0.4.0**: new tool `beacon_preflight` (18 checks); German thousands dots in numbers ("950.000" = 950000); web links point to the new calculators (E-Rechnung, Bewirtungsbeleg, Kleinunternehmer, GOÄ factor, Bot-Relay).
- **0.3.2**: `helm_reply` (alias `inboxchef_reply`), tool annotations, hosted remote.
