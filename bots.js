// Werkbank Twin-Door bots (v0.6.0): 45 deterministic tools hosted on the werkbank-bots runtime (Cloudflare Workers, free plan).
// Each call is forwarded to https://werkbank-bots.ksystemnotifications.workers.dev/run/<slug>. Stateless: inputs are never stored.
export const BOTS_URL = "https://werkbank-bots.ksystemnotifications.workers.dev";
const RAW = [
 {
  "name": "e_rechnung_2027_validator",
  "slug": "e-rechnung-2027-validator",
  "title": "Werkbank: E-Rechnung 2027: does the e-invoice mandate apply to you?",
  "description": "Enter last year's revenue to see when German B2B e-invoicing (XRechnung / ZUGFeRD) becomes mandatory for you. Optionally paste invoice data to check required fields. Deterministic, free, no key, nothing stored. German: E-Rechnung 2027: Gilt die Pflicht für Sie?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "revenue": {
     "type": "number",
     "description": "Prior-year annual revenue in EUR to evaluate the €800,000 Jan 1, 2027 B2B e-invoicing threshold."
    },
    "payload": {
     "type": "object",
     "description": "EN 16931 invoice fields (BT-1, BT-2, BT-24, BT-31, BT-44, BT-112)."
    }
   }
  },
  "market": "DE",
  "rank": 1
 },
 {
  "name": "minijob_2027_cost_bot",
  "slug": "minijob-2027-cost-bot",
  "title": "Werkbank: Minijob cost 2026/2027: employer contributions and the earnings limit",
  "description": "Calculates the Minijob limit (€603 in 2026, €633 in 2027) and every employer contribution: health, pension, flat tax, U1, U2 and insolvency levy. Deterministic, free, no key, nothing stored. German: Minijob-Kosten 2026/2027: Arbeitgeberabgaben und Verdienstgrenze.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "year": {
     "type": "string",
     "enum": [
      "2026",
      "2027"
     ]
    },
    "monthly_wage": {
     "type": "number"
    },
    "health_insurance": {
     "type": "string",
     "enum": [
      "gkv",
      "pkv"
     ]
    },
    "rv_exempt": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "u1_applies": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "year",
    "monthly_wage",
    "health_insurance",
    "rv_exempt",
    "u1_applies"
   ]
  },
  "market": "DE",
  "rank": 2
 },
 {
  "name": "live_docs_context_bot",
  "slug": "live-docs-context-bot",
  "title": "Werkbank: Version range check: do the docs match your installed version?",
  "description": "Checks whether an installed package version satisfies a docs range (^, ~ or exact) and returns the lower and upper bound, so you and your coding agents read the right docs. Deterministic, free, no key, nothing stored. German: Versionsbereich prüfen: Passt die Doku zu Ihrer Version?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "installed_version": {
     "type": "string"
    },
    "docs_range": {
     "type": "string"
    }
   },
   "required": [
    "installed_version",
    "docs_range"
   ]
  },
  "market": "DE+US",
  "rank": 3
 },
 {
  "name": "browser_accessibility_bot",
  "slug": "browser-accessibility-bot",
  "title": "Werkbank: Color contrast check (WCAG 2.2 AA / AAA)",
  "description": "Computes the contrast ratio between a text color and a background color and shows whether it passes WCAG AA and AAA for normal or large text. Deterministic, free, no key, nothing stored. German: Farbkontrast prüfen (WCAG 2.2 AA / AAA).",
  "inputSchema": {
   "type": "object",
   "properties": {
    "foreground": {
     "type": "string"
    },
    "background": {
     "type": "string"
    },
    "text_size": {
     "type": "string",
     "enum": [
      "normal",
      "large"
     ]
    }
   },
   "required": [
    "foreground",
    "background",
    "text_size"
   ]
  },
  "market": "DE+US",
  "rank": 4
 },
 {
  "name": "us_1099_k_vs_nec_router",
  "slug": "us-1099-k-vs-nec-router",
  "title": "Werkbank: 1099-K or 1099-NEC? Which form a payment needs",
  "description": "Tells you whether a US payment to a contractor is reported on Form 1099-NEC by you or on 1099-K by the card or app processor, with the threshold that applies. Deterministic, free, no key, nothing stored. German: 1099-K oder 1099-NEC? Welches US-Formular gilt.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "payment_method": {
     "type": "string",
     "enum": [
      "card_or_app",
      "direct"
     ]
    },
    "amount_paid": {
     "type": "number"
    },
    "transactions": {
     "type": "integer",
     "minimum": 0
    },
    "payee_is_corporation": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "for_services": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "payment_method",
    "amount_paid",
    "transactions",
    "payee_is_corporation",
    "for_services"
   ]
  },
  "market": "US",
  "rank": 5
 },
 {
  "name": "bfsg_2026_access_check",
  "slug": "bfsg-2026-access-check",
  "title": "Werkbank: BFSG check: does the German Accessibility Act apply to you?",
  "description": "Checks the microenterprise exemption (fewer than 10 employees and no more than €2 million turnover or balance sheet total) and whether your products or services fall under the BFSG. Deterministic, free, no key, nothing stored. German: BFSG-Check: Gilt das Barrierefreiheitsstärkungsgesetz für Sie?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "offers": {
     "type": "string",
     "enum": [
      "products",
      "services",
      "both"
     ]
    },
    "employees": {
     "type": "integer",
     "minimum": 0
    },
    "annual_turnover": {
     "type": "number"
    },
    "balance_sheet_total": {
     "type": "number"
    },
    "covered_by_bfsg_list": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "offers",
    "employees",
    "annual_turnover",
    "balance_sheet_total",
    "covered_by_bfsg_list"
   ]
  },
  "market": "DE",
  "rank": 6
 },
 {
  "name": "us_split_year_mileage_bot",
  "slug": "us-split-year-mileage-bot",
  "title": "Werkbank: IRS mileage deduction with split-year rates",
  "description": "Applies the IRS standard mileage rate for January–June and July–December separately and returns each half's deduction and the total. Deterministic, free, no key, nothing stored. German: IRS-Kilometerpauschale mit Halbjahressätzen (USA).",
  "inputSchema": {
   "type": "object",
   "properties": {
    "purpose": {
     "type": "string",
     "enum": [
      "business",
      "charity",
      "medical"
     ]
    },
    "miles_jan_jun": {
     "type": "number"
    },
    "miles_jul_dec": {
     "type": "number"
    }
   },
   "required": [
    "purpose",
    "miles_jan_jun",
    "miles_jul_dec"
   ]
  },
  "market": "US",
  "rank": 7
 },
 {
  "name": "gastro_7_19_vat_bot",
  "slug": "gastro-7-19-vat-bot",
  "title": "Werkbank: Restaurant VAT split: 7% food, 19% drinks",
  "description": "Splits a restaurant bill into food at 7% and drinks at 19% and returns net amounts, VAT per rate and the total. Deterministic, free, no key, nothing stored. German: Gastro-Umsatzsteuer aufteilen: 7 % Speisen, 19 % Getränke.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "food_gross": {
     "type": "number"
    },
    "drinks_gross": {
     "type": "number"
    }
   },
   "required": [
    "food_gross",
    "drinks_gross"
   ]
  },
  "market": "DE",
  "rank": 8
 },
 {
  "name": "bewirtungsbeleg_70_30_bot",
  "slug": "bewirtungsbeleg-70-30-bot",
  "title": "Werkbank: Business meal receipt: the 70/30 split",
  "description": "Splits a business meal receipt into the 70% deductible and 30% non-deductible share, with full input VAT. Deterministic, free, no key, nothing stored. German: Bewirtungsbeleg: die 70/30-Aufteilung.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "gross_amount": {
     "type": "number"
    },
    "vat_rate": {
     "type": "string",
     "enum": [
      "7",
      "19"
     ]
    }
   },
   "required": [
    "gross_amount",
    "vat_rate"
   ]
  },
  "market": "DE",
  "rank": 9
 },
 {
  "name": "kleinunternehmer_s_19_bot",
  "slug": "kleinunternehmer-s-19-bot",
  "title": "Werkbank: Kleinunternehmer check (§ 19 UStG): €25,000 / €100,000",
  "description": "Checks last year's and this year's revenue against the Kleinunternehmer VAT limits and shows how much headroom you have left. Deterministic, free, no key, nothing stored. German: Kleinunternehmer-Check (§ 19 UStG): 25.000 € / 100.000 €.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "prior_year_revenue": {
     "type": "number"
    },
    "current_year_revenue": {
     "type": "number"
    }
   },
   "required": [
    "prior_year_revenue",
    "current_year_revenue"
   ]
  },
  "market": "DE",
  "rank": 10
 },
 {
  "name": "verzugszins_s_288_bgb_bot",
  "slug": "verzugszins-s-288-bgb-bot",
  "title": "Werkbank: Late payment interest (§ 288 BGB) and the €40 flat fee",
  "description": "Calculates default interest from the base rate (+5 or +9 points), the days late and the €40 flat fee between businesses. Deterministic, free, no key, nothing stored. German: Verzugszinsen (§ 288 BGB) und 40-€-Pauschale.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "principal": {
     "type": "number"
    },
    "due_date": {
     "type": "string",
     "format": "date"
    },
    "payment_date": {
     "type": "string",
     "format": "date"
    },
    "creditor": {
     "type": "string",
     "enum": [
      "consumer",
      "business"
     ]
    },
    "basiszinssatz": {
     "type": "number"
    }
   },
   "required": [
    "principal",
    "due_date",
    "payment_date",
    "creditor",
    "basiszinssatz"
   ]
  },
  "market": "DE",
  "rank": 12
 },
 {
  "name": "pendlerpauschale_2026_bot",
  "slug": "pendlerpauschale-2026-bot",
  "title": "Werkbank: Commuter allowance 2026 (Pendlerpauschale)",
  "description": "Calculates the commuter deduction at €0.38 per km from the first kilometer and applies the €4,500 cap when you don't drive your own car. Deterministic, free, no key, nothing stored. German: Pendlerpauschale 2026 berechnen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "distance_km": {
     "type": "number"
    },
    "work_days": {
     "type": "integer",
     "minimum": 0
    },
    "own_car": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "distance_km",
    "work_days",
    "own_car"
   ]
  },
  "market": "DE",
  "rank": 13
 },
 {
  "name": "goae_ebm_2027_fee_bot",
  "slug": "goae-ebm-2027-fee-bot",
  "title": "Werkbank: GOÄ fee calculator: points × factor",
  "description": "Turns GOÄ points and a multiplier into the fee and tells you when a written justification or a fee agreement is required. Deterministic, free, no key, nothing stored. German: GOÄ-Gebührenrechner: Punkte × Faktor.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "points": {
     "type": "integer",
     "minimum": 0
    },
    "factor": {
     "type": "number"
    },
    "service_type": {
     "type": "string",
     "enum": [
      "personal",
      "technical",
      "lab"
     ]
    }
   },
   "required": [
    "points",
    "factor",
    "service_type"
   ]
  },
  "market": "DE",
  "rank": 14
 },
 {
  "name": "irs_backup_withholding_missing_w9_risk",
  "slug": "irs-24-backup-withholding-missing-w-9-risk-calculator",
  "title": "Werkbank: Backup withholding (24%) when a W-9 is missing",
  "description": "Shows whether you must withhold 24% from a US payment because the contractor's TIN is missing or wrong, and the net amount to pay. Deterministic, free, no key, nothing stored. German: 24 % Backup Withholding bei fehlendem W-9 (USA).",
  "inputSchema": {
   "type": "object",
   "properties": {
    "payment_amount": {
     "type": "number"
    },
    "tin_status": {
     "type": "string",
     "enum": [
      "provided",
      "missing",
      "incorrect_b_notice"
     ]
    }
   },
   "required": [
    "payment_amount",
    "tin_status"
   ]
  },
  "market": "US",
  "rank": 17
 },
 {
  "name": "iban_bic_ust_idnr_format_validator",
  "slug": "sepa-iban-bic-ust-idnr-format-validator-mcp-web",
  "title": "Werkbank: IBAN, BIC and VAT ID format check",
  "description": "Validates the format and check digits of an IBAN, a BIC or a German VAT ID (USt-IdNr) and returns the cleaned-up value. Deterministic, free, no key, nothing stored. German: IBAN, BIC und USt-IdNr. prüfen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "kind": {
     "type": "string",
     "enum": [
      "iban",
      "bic",
      "ust_idnr"
     ]
    },
    "value": {
     "type": "string"
    }
   },
   "required": [
    "kind",
    "value"
   ]
  },
  "market": "DE+US",
  "rank": 18
 },
 {
  "name": "gobd_aufbewahrungsfristen_checker",
  "slug": "gobd-aufbewahrungsfristen-checker-6-8-10-jahre",
  "title": "Werkbank: Retention periods (GoBD): 6, 8 or 10 years?",
  "description": "Tells you how long a document must be kept under § 147 AO (8 years for accounting vouchers since 2025), when the period ends and whether you may destroy it. Deterministic, free, no key, nothing stored. German: Aufbewahrungsfristen (GoBD): 6, 8 oder 10 Jahre?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "document_type": {
     "type": "string",
     "enum": [
      "buchungsbeleg",
      "handelsbrief",
      "buch_jahresabschluss"
     ]
    },
    "document_date": {
     "type": "string",
     "format": "date"
    },
    "check_date": {
     "type": "string",
     "format": "date"
    }
   },
   "required": [
    "document_type",
    "document_date",
    "check_date"
   ]
  },
  "market": "DE",
  "rank": 19
 },
 {
  "name": "hu_au_ueberziehung_bussgeld_rechner_kfz",
  "slug": "hu-au-berziehungs-bu-geld-rechner-kfz",
  "title": "Werkbank: Overdue vehicle inspection (HU): fine and points",
  "description": "Shows the fine, points in Flensburg and whether an extended inspection is due when your vehicle's main inspection (HU) is overdue. Deterministic, free, no key, nothing stored. German: HU überzogen: Bußgeld und Punkte.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "months_overdue": {
     "type": "number"
    }
   },
   "required": [
    "months_overdue"
   ]
  },
  "market": "DE",
  "rank": 20
 },
 {
  "name": "haccp_kuehlketten_grenzwert_protokoll",
  "slug": "haccp-k-hlketten-grenzwert-protokoll-generator",
  "title": "Werkbank: Cold chain limits (HACCP): is this temperature OK?",
  "description": "Checks a measured temperature against the legal limit for minced meat, meat, poultry, offal or frozen food and returns the deviation. Deterministic, free, no key, nothing stored. German: Kühlkette (HACCP): Ist die Temperatur in Ordnung?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "product": {
     "type": "string",
     "enum": [
      "hackfleisch",
      "fleisch",
      "gefluegel",
      "innereien",
      "tiefkuehlware"
     ]
    },
    "measured_temp_c": {
     "type": "number"
    }
   },
   "required": [
    "product",
    "measured_temp_c"
   ]
  },
  "market": "DE",
  "rank": 22
 },
 {
  "name": "goae_analogziffern_begruendung_6_abs_2",
  "slug": "go-analogziffern-begr-ndungs-helfer-6-abs-2",
  "title": "Werkbank: GOÄ analog billing (§ 6 Abs. 2): fee and invoice line",
  "description": "Builds the correct invoice line for an analog GOÄ service, with fee and the required wording, and flags when a justification is needed. Deterministic, free, no key, nothing stored. German: GOÄ-Analogabrechnung (§ 6 Abs. 2): Gebühr und Rechnungszeile.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "service_description": {
     "type": "string"
    },
    "analog_nr": {
     "type": "number"
    },
    "analog_name": {
     "type": "string"
    },
    "points": {
     "type": "integer",
     "minimum": 0
    },
    "factor": {
     "type": "number"
    },
    "service_type": {
     "type": "string",
     "enum": [
      "personal",
      "technical",
      "lab"
     ]
    }
   },
   "required": [
    "service_description",
    "analog_nr",
    "analog_name",
    "points",
    "factor",
    "service_type"
   ]
  },
  "market": "DE",
  "rank": 23
 },
 {
  "name": "kfz_werkstatt_stundensatz_teile_kalkulator",
  "slug": "kfz-werkstatt-stundensatz-teile-kalkulator",
  "title": "Werkbank: Workshop quote: labor rate, parts markup and VAT",
  "description": "Calculates a repair price from labor hours, hourly rate, parts and markup, with 19% VAT and the gross total. Deterministic, free, no key, nothing stored. German: Werkstatt-Kalkulation: Stundensatz, Teileaufschlag und USt.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "labor_hours": {
     "type": "number"
    },
    "hourly_rate_net": {
     "type": "number"
    },
    "parts_net": {
     "type": "number"
    },
    "parts_markup_pct": {
     "type": "number"
    }
   },
   "required": [
    "labor_hours",
    "hourly_rate_net",
    "parts_net",
    "parts_markup_pct"
   ]
  },
  "market": "DE",
  "rank": 25
 },
 {
  "name": "speisekarten_wareneinsatz_7_19_rechner",
  "slug": "speisekarten-kalkulation-wareneinsatz-7-19-rechner",
  "title": "Werkbank: Menu pricing from food cost (7% / 19%)",
  "description": "Turns ingredient cost and a target cost share into the net menu price, the right VAT (7% food, 19% drinks) and the gross price. Deterministic, free, no key, nothing stored. German: Speisekarten-Kalkulation aus dem Wareneinsatz (7 % / 19 %).",
  "inputSchema": {
   "type": "object",
   "properties": {
    "ingredient_cost": {
     "type": "number"
    },
    "target_cost_pct": {
     "type": "number"
    },
    "item_type": {
     "type": "string",
     "enum": [
      "food",
      "drink"
     ]
    }
   },
   "required": [
    "ingredient_cost",
    "target_cost_pct",
    "item_type"
   ]
  },
  "market": "DE",
  "rank": 27
 },
 {
  "name": "reisekosten_verpflegungsmehraufwand_rechner",
  "slug": "reisekosten-verpflegungsmehraufwand-2026-2027-rechner",
  "title": "Werkbank: Travel meal allowance (Verpflegungsmehraufwand)",
  "description": "Calculates the German meal allowance (€14 / €28) for business trips and subtracts provided meals. Deterministic, free, no key, nothing stored. German: Verpflegungsmehraufwand berechnen (Reisekosten).",
  "inputSchema": {
   "type": "object",
   "properties": {
    "hours_away": {
     "type": "number"
    },
    "full_days": {
     "type": "integer",
     "minimum": 0
    },
    "travel_days": {
     "type": "integer",
     "minimum": 0
    },
    "breakfasts": {
     "type": "integer",
     "minimum": 0
    },
    "lunches": {
     "type": "integer",
     "minimum": 0
    },
    "dinners": {
     "type": "integer",
     "minimum": 0
    }
   },
   "required": [
    "hours_away",
    "full_days",
    "travel_days",
    "breakfasts",
    "lunches",
    "dinners"
   ]
  },
  "market": "DE",
  "rank": 28
 },
 {
  "name": "reverse_charge_13b_ustg_rechnungspruefer",
  "slug": "reverse-charge-13b-ustg-rechnungs-pr-fer",
  "title": "Werkbank: Reverse charge (§ 13b UStG): who owes the VAT?",
  "description": "Checks whether the recipient owes the VAT under § 13b UStG and whether the invoice is correct: no VAT shown and the required wording present. Deterministic, free, no key, nothing stored. German: Reverse-Charge (§ 13b UStG): Wer schuldet die Umsatzsteuer?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "case": {
     "type": "string",
     "enum": [
      "eu_service",
      "foreign_works",
      "construction",
      "domestic_service"
     ]
    },
    "recipient_is_business": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "builder_certificate": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "invoice_shows_vat": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "invoice_has_wording": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "case",
    "recipient_is_business",
    "builder_certificate",
    "invoice_shows_vat",
    "invoice_has_wording"
   ]
  },
  "market": "DE",
  "rank": 29
 },
 {
  "name": "eu_ai_act_art50_classifier",
  "slug": "eu-ai-act-art50-classifier",
  "title": "Werkbank: EU AI Act Art. 50: which transparency duty applies?",
  "description": "Classifies your system (chatbot, content generator, deepfake and more) and returns the Art. 50 duty, your role and whether it already applies. Deterministic, free, no key, nothing stored. German: EU AI Act Art. 50: Welche Transparenzpflicht gilt?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "system_type": {
     "type": "string",
     "enum": [
      "chatbot",
      "content_generator",
      "emotion_or_biometric",
      "deepfake",
      "public_interest_text",
      "other"
     ]
    },
    "placed_on_market": {
     "type": "string",
     "format": "date"
    },
    "check_date": {
     "type": "string",
     "format": "date"
    },
    "human_editorial_review": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "system_type",
    "placed_on_market",
    "check_date",
    "human_editorial_review"
   ]
  },
  "market": "DE+EU",
  "rank": 31
 },
 {
  "name": "eu_cra_scope_enisa_timer",
  "slug": "eu-cra-scope-enisa-timer",
  "title": "Werkbank: Cyber Resilience Act: 24h / 72h reporting deadlines",
  "description": "Calculates the CRA early warning (24 hours) and notification (72 hours) deadlines for an exploited vulnerability or a severe incident. Deterministic, free, no key, nothing stored. German: Cyber Resilience Act: Meldefristen 24 h / 72 h.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "aware_date": {
     "type": "string",
     "format": "date"
    },
    "aware_time": {
     "type": "string"
    },
    "kind": {
     "type": "string",
     "enum": [
      "vulnerability",
      "incident"
     ]
    }
   },
   "required": [
    "aware_date",
    "aware_time",
    "kind"
   ]
  },
  "market": "DE+EU",
  "rank": 32
 },
 {
  "name": "eu_pay_transparency_gap",
  "slug": "eu-pay-transparency-gap",
  "title": "Werkbank: EU pay transparency: the 5% gender pay gap test",
  "description": "Computes the gender pay gap from average pay and tells you whether a joint pay assessment is required under Directive (EU) 2023/970. Deterministic, free, no key, nothing stored. German: EU-Entgelttransparenz: der 5-%-Test.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "mean_pay_men": {
     "type": "number"
    },
    "mean_pay_women": {
     "type": "number"
    },
    "gap_justified": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "mean_pay_men",
    "mean_pay_women",
    "gap_justified"
   ]
  },
  "market": "DE+EU",
  "rank": 34
 },
 {
  "name": "de_erechnung_masterdata_preflight",
  "slug": "de-erechnung-masterdata-preflight",
  "title": "Werkbank: E-invoice duty by date: €800k threshold and transition",
  "description": "Checks for a given supply date, turnover and recipient whether you must send an e-invoice and whether you must be able to receive one. Deterministic, free, no key, nothing stored. German: E-Rechnungspflicht nach Datum: 800.000-€-Grenze und Übergang.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "supply_date": {
     "type": "string",
     "format": "date"
    },
    "prior_year_turnover": {
     "type": "number"
    },
    "recipient": {
     "type": "string",
     "enum": [
      "domestic_business",
      "consumer",
      "foreign_business"
     ]
    },
    "edi": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "supply_date",
    "prior_year_turnover",
    "recipient",
    "edi"
   ]
  },
  "market": "DE",
  "rank": 35
 },
 {
  "name": "de_us_statutory_deadline_fristen",
  "slug": "de-us-statutory-deadline-fristen",
  "title": "Werkbank: Deadline calculator (§§ 187–193 BGB)",
  "description": "Calculates a legal deadline in days, weeks or months and moves it to the next working day when it ends on a weekend or holiday. Deterministic, free, no key, nothing stored. German: Fristenrechner (§§ 187–193 BGB).",
  "inputSchema": {
   "type": "object",
   "properties": {
    "event_date": {
     "type": "string",
     "format": "date"
    },
    "unit": {
     "type": "string",
     "enum": [
      "days",
      "weeks",
      "months"
     ]
    },
    "amount": {
     "type": "integer",
     "minimum": 0
    }
   },
   "required": [
    "event_date",
    "unit",
    "amount"
   ]
  },
  "market": "DE+US",
  "rank": 37
 },
 {
  "name": "brand_locked_chart_social_card_renderer",
  "slug": "brand_locked_chart_social_card_renderer",
  "title": "Werkbank: Social card maker with a contrast check",
  "description": "Renders a branded social card (SVG) from a title and a value, and checks the color contrast before it renders. Deterministic, free, no key, nothing stored. German: Social-Card-Generator mit Kontrastprüfung.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "title": {
     "type": "string"
    },
    "value": {
     "type": "number"
    },
    "foreground": {
     "type": "string"
    },
    "background": {
     "type": "string"
    },
    "format": {
     "type": "string",
     "enum": [
      "og",
      "square"
     ]
    }
   },
   "required": [
    "title",
    "value",
    "foreground",
    "background",
    "format"
   ]
  },
  "market": "DE+US",
  "rank": 38
 },
 {
  "name": "pdf_table_form_strict_json_extractor",
  "slug": "pdf_table_form_strict_json_extractor",
  "title": "Werkbank: Table total check: do the rows add up?",
  "description": "Reads label;amount rows in German or US number format, flags bad rows and compares the computed total with the stated total. Deterministic, free, no key, nothing stored. German: Tabellensumme prüfen: Stimmen die Zeilen?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "rows_text": {
     "type": "string"
    },
    "stated_total": {
     "type": "number"
    },
    "number_format": {
     "type": "string",
     "enum": [
      "de",
      "us"
     ]
    }
   },
   "required": [
    "rows_text",
    "stated_total",
    "number_format"
   ]
  },
  "market": "DE+US",
  "rank": 39
 },
 {
  "name": "email_dns_spf_dkim_dmarc_preflight_bot",
  "slug": "email_dns_spf_dkim_dmarc_preflight_bot",
  "title": "Werkbank: SPF and DMARC record check",
  "description": "Validates your SPF and DMARC records, counts SPF DNS lookups against the limit of 10 and shows whether DMARC is enforced. Deterministic, free, no key, nothing stored. German: SPF- und DMARC-Eintrag prüfen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "spf_record": {
     "type": "string"
    },
    "dmarc_record": {
     "type": "string"
    }
   },
   "required": [
    "spf_record",
    "dmarc_record"
   ]
  },
  "market": "DE+US",
  "rank": 41
 },
 {
  "name": "sepa_girocode_gs1_barcode_print_preflight_bot",
  "slug": "sepa_girocode_gs1_barcode_print_preflight_bot",
  "title": "Werkbank: GiroCode (EPC QR) payload builder",
  "description": "Validates name, IBAN, BIC and amount and builds the EPC QR payload for a SEPA transfer that banking apps can scan. Deterministic, free, no key, nothing stored. German: GiroCode (EPC-QR) erstellen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "name": {
     "type": "string"
    },
    "iban": {
     "type": "string"
    },
    "bic": {
     "type": "string"
    },
    "amount": {
     "type": "number"
    },
    "remittance": {
     "type": "string"
    }
   },
   "required": [
    "name",
    "iban",
    "bic",
    "amount",
    "remittance"
   ]
  },
  "market": "DE+EU+US",
  "rank": 43
 },
 {
  "name": "clean_page_to_json_price_diff_watcher",
  "slug": "clean_page_to_json_price_diff_watcher",
  "title": "Werkbank: Price change check with alert threshold",
  "description": "Parses two prices in German or US format, computes the change in amount and percent and flags it when it crosses your threshold. Deterministic, free, no key, nothing stored. German: Preisänderung prüfen mit Alarmschwelle.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "old_price": {
     "type": "string"
    },
    "new_price": {
     "type": "string"
    },
    "number_format": {
     "type": "string",
     "enum": [
      "de",
      "us"
     ]
    },
    "alert_threshold_pct": {
     "type": "number"
    }
   },
   "required": [
    "old_price",
    "new_price",
    "number_format",
    "alert_threshold_pct"
   ]
  },
  "market": "DE+US",
  "rank": 44
 },
 {
  "name": "agent_ffmpeg_media_micro_processor",
  "slug": "agent_ffmpeg_media_micro_processor",
  "title": "Werkbank: Loudness target check (LUFS) for podcasts and video",
  "description": "Takes measured loudness and true peak, returns the gain needed for your target (podcast, broadcast, streaming) and whether a limiter is needed. Deterministic, free, no key, nothing stored. German: Lautheit prüfen (LUFS) für Podcasts und Video.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "measured_lufs": {
     "type": "number"
    },
    "measured_true_peak_dbtp": {
     "type": "number"
    },
    "target": {
     "type": "string",
     "enum": [
      "podcast",
      "broadcast",
      "streaming"
     ]
    }
   },
   "required": [
    "measured_lufs",
    "measured_true_peak_dbtp",
    "target"
   ]
  },
  "market": "DE+US",
  "rank": 45
 },
 {
  "name": "construction_cutlist_concrete_takeoff_bot",
  "slug": "construction_cutlist_concrete_takeoff_bot",
  "title": "Werkbank: Concrete volume calculator with waste",
  "description": "Calculates the concrete volume of a slab from length, width and depth, adds waste and rounds up to the amount to order. Deterministic, free, no key, nothing stored. German: Betonmenge berechnen mit Verschnitt.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "length_m": {
     "type": "number"
    },
    "width_m": {
     "type": "number"
    },
    "depth_m": {
     "type": "number"
    },
    "waste_pct": {
     "type": "number"
    }
   },
   "required": [
    "length_m",
    "width_m",
    "depth_m",
    "waste_pct"
   ]
  },
  "market": "DE+US",
  "rank": 47
 },
 {
  "name": "multi_carrier_dim_weight_landed_cost_bot",
  "slug": "multi_carrier_dim_weight_landed_cost_bot",
  "title": "Werkbank: Shipping: billable weight and landed cost",
  "description": "Computes dimensional weight and billable weight, then customs value, duty, import VAT and the total landed cost. Deterministic, free, no key, nothing stored. German: Versand: abrechenbares Gewicht und Gesamtkosten.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "length_cm": {
     "type": "number"
    },
    "width_cm": {
     "type": "number"
    },
    "height_cm": {
     "type": "number"
    },
    "actual_kg": {
     "type": "number"
    },
    "divisor": {
     "type": "number"
    },
    "goods_value": {
     "type": "number"
    },
    "shipping_cost": {
     "type": "number"
    },
    "duty_pct": {
     "type": "number"
    },
    "import_vat_pct": {
     "type": "number"
    }
   },
   "required": [
    "length_cm",
    "width_cm",
    "height_cm",
    "actual_kg",
    "divisor",
    "goods_value",
    "shipping_cost",
    "duty_pct",
    "import_vat_pct"
   ]
  },
  "market": "DE+EU+US",
  "rank": 49
 },
 {
  "name": "audited_excel_compiler",
  "slug": "audited-excel-compiler",
  "title": "Werkbank: Excel (.xlsx) builder with live formulas",
  "description": "Builds a real Excel workbook with live formulas from a template or your own sheet data, plus an audit of every formula. Deterministic, free, no key, nothing stored. German: Excel-Datei (.xlsx) mit echten Formeln erstellen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "preset": {
     "type": "string",
     "enum": [
      "startup_unit_economics",
      "de_us_cashflow_runway"
     ],
     "description": "Built-in audited financial model preset."
    },
    "title": {
     "type": "string",
     "description": "Workbook title."
    },
    "sheets": {
     "type": "array",
     "description": "Optional custom sheets array with name, headers, and rows containing values or live Excel formulas (=SUM, =IF, etc.)."
    },
    "audit_only": {
     "type": "boolean",
     "description": "If true, omits xlsx_base64 for compact JSON responses."
    }
   }
  },
  "market": "DE+US",
  "rank": 50
 },
 {
  "name": "docx_redline_engine",
  "slug": "docx-redline-engine",
  "title": "Werkbank: Contract redline: Word file with tracked changes",
  "description": "Compares an original and a revised text and builds a Word (.docx) file with real tracked changes, plus a word-level summary. Deterministic, free, no key, nothing stored. German: Vertragsvergleich: Word-Datei mit Änderungsverfolgung.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "original_text": {
     "type": "string",
     "description": "Baseline agreement or clause text."
    },
    "revised_text": {
     "type": "string",
     "description": "Counterparty markup or revised text."
    },
    "title": {
     "type": "string",
     "description": "Redline document title."
    },
    "author": {
     "type": "string",
     "description": "Tracked-changes author attribution."
    },
    "diff_only": {
     "type": "boolean",
     "description": "If true, omits docx_base64 for compact JSON responses."
    }
   }
  },
  "market": "DE+US",
  "rank": 51
 },
 {
  "name": "de_2027_bbg_lohnnebenkosten_bot",
  "slug": "de-2027-bbg-lohnnebenkosten-bot",
  "title": "Werkbank: Social security caps 2027 (BBG): which base applies?",
  "description": "Shows the contribution base for health, pension and unemployment insurance for a monthly salary, and whether it is above the 2027 caps. Deterministic, free, no key, nothing stored. German: Beitragsbemessungsgrenzen 2027: Welche Basis gilt?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "monthly_gross": {
     "type": "number"
    },
    "knappschaft": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "monthly_gross",
    "knappschaft"
   ]
  },
  "market": "DE",
  "rank": 52
 },
 {
  "name": "publisher_bot_readiness_x402_auditor",
  "slug": "publisher-bot-readiness-x402-auditor",
  "title": "Werkbank: robots.txt check: may this crawler fetch this page?",
  "description": "Applies RFC 9309 rules to your robots.txt and tells you whether a given crawler may fetch a path, and which rule decided it. Deterministic, free, no key, nothing stored. German: robots.txt prüfen: Darf dieser Crawler die Seite abrufen?.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "robots_txt": {
     "type": "string"
    },
    "user_agent": {
     "type": "string"
    },
    "path": {
     "type": "string"
    },
    "fetch_status": {
     "type": "string",
     "enum": [
      "ok",
      "unavailable_4xx",
      "unreachable_5xx"
     ]
    }
   },
   "required": [
    "robots_txt",
    "user_agent",
    "path",
    "fetch_status"
   ]
  },
  "market": "DE+US",
  "rank": 57
 },
 {
  "name": "foia_ifg_statutory_deadline_exemption_bot",
  "slug": "foia-ifg-statutory-deadline-exemption-bot",
  "title": "Werkbank: FOIA / IFG response deadline",
  "description": "Calculates the agency's response deadline under US FOIA (20 working days) or the German IFG (one month) and checks the exemption code. Deterministic, free, no key, nothing stored. German: Antwortfrist nach FOIA / IFG.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "regime": {
     "type": "string",
     "enum": [
      "us_foia",
      "de_ifg"
     ]
    },
    "received_date": {
     "type": "string",
     "format": "date"
    },
    "unusual_circumstances": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "exemption_code": {
     "type": "string"
    }
   },
   "required": [
    "regime",
    "received_date",
    "unusual_circumstances",
    "exemption_code"
   ]
  },
  "market": "DE+US",
  "rank": 59
 },
 {
  "name": "de_nebenkosten_us_security_deposit_checker",
  "slug": "de-nebenkosten-us-security-deposit-checker",
  "title": "Werkbank: Utility statement / deposit deadline check",
  "description": "Checks whether a German utility statement (12 months, § 556 BGB) or a US security-deposit return (CA, NY) arrived on time and whether the balance may be claimed. Deterministic, free, no key, nothing stored. German: Nebenkostenabrechnung: Frist prüfen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "jurisdiction": {
     "type": "string",
     "enum": [
      "de",
      "ca",
      "ny"
     ]
    },
    "period_end_or_moveout": {
     "type": "string",
     "format": "date"
    },
    "delivered_date": {
     "type": "string",
     "format": "date"
    },
    "balance": {
     "type": "number"
    },
    "includes_verwaltungskosten": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "jurisdiction",
    "period_end_or_moveout",
    "delivered_date",
    "balance",
    "includes_verwaltungskosten"
   ]
  },
  "market": "DE+US",
  "rank": 62
 },
 {
  "name": "public_works_prevailing_wage_zoning_far_bot",
  "slug": "public-works-prevailing-wage-zoning-far-bot",
  "title": "Werkbank: Site coverage (GRZ / GFZ) and prevailing wage check",
  "description": "Checks site coverage (GRZ, incl. the 50% overrun for garages and paths) and floor area ratio (GFZ), plus weekly prevailing-wage pay with overtime and fringe. Deterministic, free, no key, nothing stored. German: GRZ / GFZ und Tariflohn prüfen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "lot_area_m2": {
     "type": "number"
    },
    "main_footprint_m2": {
     "type": "number"
    },
    "ancillary_footprint_m2": {
     "type": "number"
    },
    "floor_area_m2": {
     "type": "number"
    },
    "grz_max": {
     "type": "number"
    },
    "gfz_max": {
     "type": "number"
    },
    "basic_rate": {
     "type": "number"
    },
    "fringe_rate": {
     "type": "number"
    },
    "hours_week": {
     "type": "number"
    }
   },
   "required": [
    "lot_area_m2",
    "main_footprint_m2",
    "ancillary_footprint_m2",
    "floor_area_m2",
    "grz_max",
    "gfz_max",
    "basic_rate",
    "fringe_rate",
    "hours_week"
   ]
  },
  "market": "DE+US",
  "rank": 63
 },
 {
  "name": "retention_closeout_audit",
  "slug": "retention-closeout-audit",
  "title": "Werkbank: California public works: retention release check",
  "description": "Checks the 5% retention cap, the release due date after completion, days late and improperly withheld amounts under the California Public Contract Code. Deterministic, free, no key, nothing stored. German: Kalifornien: Einbehalt bei öffentlichen Bauaufträgen prüfen.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "contract_price": {
     "type": "number"
    },
    "retention_withheld": {
     "type": "number"
    },
    "disputed_amount": {
     "type": "number"
    },
    "completion_date": {
     "type": "string",
     "format": "date"
    },
    "as_of_date": {
     "type": "string",
     "format": "date"
    },
    "substantially_complex": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    }
   },
   "required": [
    "contract_price",
    "retention_withheld",
    "disputed_amount",
    "completion_date",
    "as_of_date",
    "substantially_complex"
   ]
  },
  "market": "US",
  "rank": 68
 },
 {
  "name": "us_2027_wage_floor",
  "slug": "us-2027-wage-floor",
  "title": "Werkbank: US minimum wage and exempt salary floor, Jan 1, 2027",
  "description": "Checks an hourly rate or an exempt salary against the 2027 floor for California, Washington or federal law. Deterministic, free, no key, nothing stored. German: US-Mindestlohn und Exempt-Gehaltsgrenze ab 1.1.2027.",
  "inputSchema": {
   "type": "object",
   "properties": {
    "jurisdiction": {
     "type": "string",
     "enum": [
      "ca",
      "wa",
      "federal_only"
     ]
    },
    "hourly_rate": {
     "type": "number"
    },
    "exempt_claimed": {
     "type": "string",
     "enum": [
      "yes",
      "no"
     ]
    },
    "annual_salary": {
     "type": "number"
    }
   },
   "required": [
    "jurisdiction",
    "hourly_rate",
    "exempt_claimed",
    "annual_salary"
   ]
  },
  "market": "US",
  "rank": 70
 }
];
for (const t of RAW) t.annotations = { title: t.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
export const BOT_TOOLS = RAW;
