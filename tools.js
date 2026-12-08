// Werkbank Free Tools MCP (v0.5.1) — 21 offline, stateless tools for AI agents.
// Pure functions: no network calls, no accounts, nothing stored.

const BASE = "https://werkbank-tools.github.io/startup-test-pages/";
const UTM = "utm_source=mcp&utm_medium=agent&utm_campaign=handlanger";
const link = (rel, extra = "") => BASE + rel + "?" + (extra ? extra + "&" : "") + UTM;

const PAGE_IC_DE = "de/helm/antwort-vorlagen-generator.html";
const PAGE_IC_US = "us/helm/email-reply-generator.html";
const PAGE_EB = "de/belegbote/eigenbeleg-generator.html";
const PAGE_ER = "de/belegbote/e-rechnung-2027-pflicht-checker.html";
const PAGE_BW = "de/belegbote/bewirtungsbeleg-generator.html";
const PAGE_W9 = "us/w9wrangler/1099-checker-and-w9-request.html";
const PAGE_PP = "de/preppilot/allergen-etikett-food-cost-rechner.html";
const PAGE_KVA = "de/werkstattos/kostenvoranschlag-generator.html";
const PAGE_KU = "de/werkstattos/kleinunternehmer-grenzen-rechner.html";
const PAGE_AL = "de/abrechnungslotse/goae-kuerzung-checkliste.html";
const PAGE_GF = "de/abrechnungslotse/goae-faktor-rechner.html";
const PAGE_BR = "us/bot-relay/handoff-and-gate-builder.html";

const qDE = (t) => "„" + t + "“";
const dfmtDE = (x) => { const p = String(x || "").split("-"); return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : ""; };
const numDE = (v) => {
  if (typeof v === "number") return isFinite(v) ? v : 0;
  let s = String(v || "").trim().replace(/[€\s]/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); // German thousands dot: "950.000" = 950000
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
};
const numUS = (v) => { if (typeof v === "number") return isFinite(v) ? v : 0; const n = parseFloat(String(v || "").replace(/[$,\s]/g, "")); return isFinite(n) ? n : 0; };
const eurDE = (n) => (isFinite(n) ? n : 0).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
const r2 = (n) => Math.round((isFinite(n) ? n : 0) * 100) / 100;

// ─── 1. Helm (DE + EN) ──────────────────────────────────────────────────
const SC_DE = {
  cancel: {
    n: "Termin absagen",
    s: (v) => "Absage: " + (v.topic || "unser Termin"),
    b: (v, f) => (f
      ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nleider muss ich unseren Termin" + (v.topic ? " " + qDE(v.topic) : "") + " absagen" + (v.reason ? ", da " + v.reason + " dazwischengekommen ist" : "") + ". Das tut mir leid.\n\n" + (v.alt ? "Passt Ihnen alternativ " + v.alt + "?" : "Ich melde mich mit einem neuen Terminvorschlag, sobald ich klarer sehe.") + "\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\nich muss unseren Termin" + (v.topic ? " " + qDE(v.topic) : "") + " leider absagen" + (v.reason ? ", weil " + v.reason + " dazwischengekommen ist" : "") + ". Sorry!\n\n" + (v.alt ? "Ginge stattdessen " + v.alt + "?" : "Ich schicke dir bald einen neuen Vorschlag.") + "\n\nViele Grüße\n") + (v.me || "")
  },
  move: {
    n: "Meeting verschieben",
    s: (v) => "Neuer Termin: " + (v.topic || "unser Meeting"),
    b: (v, f) => (f
      ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nkönnen wir " + (v.topic ? qDE(v.topic) : "unser Meeting") + " verschieben?" + (v.reason ? " Bei mir ist " + v.reason + " dazwischengekommen." : "") + "\n\nIch könnte " + (v.alt || "[zwei Alternativtermine]") + ". Wenn beides nicht passt, nennen Sie mir gern zwei Zeiten, die Ihnen besser liegen.\n\nDanke für Ihr Verständnis und freundliche Grüße\n"
      : "Hallo " + (v.rn || "…") + ",\n\nkönnen wir " + (v.topic ? qDE(v.topic) : "unser Meeting") + " verschieben?" + (v.reason ? " Bei mir ist " + v.reason + " dazwischengekommen." : "") + "\n\nIch könnte " + (v.alt || "[zwei Alternativtermine]") + ". Sonst schick mir einfach zwei Zeiten, die dir passen.\n\nDanke dir und viele Grüße\n") + (v.me || "")
  },
  decline: {
    n: "Höflich absagen (Anfrage/Angebot)",
    s: (v) => "Re: " + (v.topic || "Ihre Anfrage"),
    b: (v, f) => (f
      ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nvielen Dank für Ihre Nachricht" + (v.topic ? " zu " + qDE(v.topic) : "") + " und das Interesse. Nach reiflicher Überlegung muss ich absagen" + (v.reason ? ": " + v.reason + "." : ".") + "\n\nIch wünsche Ihnen viel Erfolg und melde mich gern, wenn sich die Lage ändert.\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\ndanke dir für die Nachricht" + (v.topic ? " zu " + qDE(v.topic) : "") + "! Ich muss diesmal leider absagen" + (v.reason ? ": " + v.reason + "." : ".") + "\n\nViel Erfolg damit, und gern ein andermal.\n\nViele Grüße\n") + (v.me || "")
  },
  follow: {
    n: "Nachfassen ohne Antwort",
    s: (v) => "Kurze Nachfrage: " + (v.topic || "meine letzte E-Mail"),
    b: (v, f) => (f
      ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nich wollte kurz nachfragen" + (v.topic ? " zu " + qDE(v.topic) : "") + ". Haben Sie schon Gelegenheit gehabt, einen Blick darauf zu werfen?\n\nWenn es gerade nicht passt, ist das völlig in Ordnung. Eine kurze Rückmeldung hilft mir bei der Planung.\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\nkurze Nachfrage" + (v.topic ? " zu " + qDE(v.topic) : "") + ": Bist du schon dazu gekommen?\n\nKein Stress, eine kurze Rückmeldung hilft mir nur beim Planen.\n\nViele Grüße\n") + (v.me || "")
  },
  confirm: {
    n: "Termin bestätigen",
    s: (v) => "Bestätigt: " + (v.topic || "unser Termin"),
    b: (v, f) => (f
      ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nhiermit bestätige ich " + (v.topic ? qDE(v.topic) : "unseren Termin") + (v.alt ? " am " + v.alt : "") + ". Ich freue mich auf das Gespräch.\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\npasst, " + (v.topic ? qDE(v.topic) : "unser Termin") + (v.alt ? " am " + v.alt : "") + " steht. Bis dann!\n\nViele Grüße\n") + (v.me || "")
  }
};

const SC_EN = {
  cancel: {
    n: "Cancel a meeting",
    s: (v) => "Need to cancel: " + (v.topic || "our meeting"),
    b: (v, f) => (f
      ? "Dear " + (v.rn || "…") + ",\n\nUnfortunately I need to cancel " + (v.topic ? '"' + v.topic + '"' : "our meeting") + (v.reason ? " because " + v.reason : "") + ". My apologies for the short notice.\n\n" + (v.alt ? "Would " + v.alt + " work for you instead?" : "I will follow up with a new time shortly.") + "\n\nBest regards,\n"
      : "Hi " + (v.rn || "…") + ",\n\nI have to cancel " + (v.topic ? '"' + v.topic + '"' : "our meeting") + (v.reason ? ", " + v.reason : "") + ". Sorry about that!\n\n" + (v.alt ? "Could we do " + v.alt + " instead?" : "I'll send a new time soon.") + "\n\nThanks,\n") + (v.me || "")
  },
  move: {
    n: "Reschedule a meeting",
    s: (v) => "New time for " + (v.topic || "our meeting") + "?",
    b: (v, f) => (f
      ? "Dear " + (v.rn || "…") + ",\n\nWould it be possible to move " + (v.topic ? '"' + v.topic + '"' : "our meeting") + "?" + (v.reason ? " Unfortunately " + v.reason + "." : "") + "\n\nI could do " + (v.alt || "[two alternative times]") + ". If neither works, please suggest two times that suit you better.\n\nThank you for your flexibility.\n\nBest regards,\n"
      : "Hi " + (v.rn || "…") + ",\n\nCan we move " + (v.topic ? '"' + v.topic + '"' : "our meeting") + "?" + (v.reason ? " " + v.reason.charAt(0).toUpperCase() + v.reason.slice(1) + "." : "") + "\n\nI could do " + (v.alt || "[two alternative times]") + ". Otherwise just send me two times that work for you.\n\nThanks!\n") + (v.me || "")
  },
  decline: {
    n: "Politely decline",
    s: (v) => "Re: " + (v.topic || "your request"),
    b: (v, f) => (f
      ? "Dear " + (v.rn || "…") + ",\n\nThank you for reaching out" + (v.topic ? ' about "' + v.topic + '"' : "") + ". After careful thought, I have to decline" + (v.reason ? ": " + v.reason + "." : ".") + "\n\nI wish you every success and would be glad to reconnect if circumstances change.\n\nBest regards,\n"
      : "Hi " + (v.rn || "…") + ",\n\nThanks so much for thinking of me" + (v.topic ? ' for "' + v.topic + '"' : "") + ". I'm going to pass this time" + (v.reason ? ": " + v.reason + "." : ".") + "\n\nGood luck with it, and let's stay in touch.\n\nBest,\n") + (v.me || "")
  },
  follow: {
    n: "Follow up (no reply)",
    s: (v) => "Quick follow-up: " + (v.topic || "my last email"),
    b: (v, f) => (f
      ? "Dear " + (v.rn || "…") + ",\n\nI wanted to follow up" + (v.topic ? ' on "' + v.topic + '"' : " on my previous email") + ". Have you had a chance to take a look?\n\nIf now isn't a good time, no problem at all. A short reply helps me plan.\n\nBest regards,\n"
      : "Hi " + (v.rn || "…") + ",\n\nJust bumping this" + (v.topic ? ' ("' + v.topic + '")' : "") + ". Any thoughts?\n\nNo rush, a quick yes or no helps me plan.\n\nThanks,\n") + (v.me || "")
  },
  confirm: {
    n: "Confirm a meeting",
    s: (v) => "Confirmed: " + (v.topic || "our meeting"),
    b: (v, f) => (f
      ? "Dear " + (v.rn || "…") + ",\n\nThis confirms " + (v.topic ? '"' + v.topic + '"' : "our meeting") + (v.alt ? " on " + v.alt : "") + ". I look forward to speaking with you.\n\nBest regards,\n"
      : "Hi " + (v.rn || "…") + ",\n\nConfirmed: " + (v.topic ? '"' + v.topic + '"' : "our meeting") + (v.alt ? " on " + v.alt : "") + ". See you then!\n\nBest,\n") + (v.me || "")
  }
};

export function inboxchefReply(a = {}) {
  const lang = String(a.language || "de").toLowerCase() === "en" ? "en" : "de";
  const SC = lang === "en" ? SC_EN : SC_DE;
  const s = SC[a.intent];
  if (!s) throw new Error("intent must be one of: " + Object.keys(SC).join(", "));
  const v = {
    rn: (a.recipient_name || "").trim(),
    me: (a.sender_name || "").trim(),
    topic: (a.topic || "").trim(),
    alt: (a.alternative || "").trim(),
    reason: (a.reason || "").trim()
  };
  const fIn = String(a.formality || (lang === "en" ? "formal" : "sie")).toLowerCase();
  const formal = !(fIn === "du" || fIn === "casual");
  return {
    language: lang,
    situation: s.n,
    subject: s.s(v),
    body: s.b(v, formal),
    formality: lang === "en" ? (formal ? "formal" : "casual") : (formal ? "Sie" : "du"),
    note: lang === "en"
      ? "Templates are suggestions. Read and adjust before sending."
      : "Hinweis: Die Vorlagen sind Vorschläge. Bitte vor dem Senden lesen und anpassen.",
    human_tool: link(lang === "en" ? PAGE_IC_US : PAGE_IC_DE, "s=" + a.intent)
  };
}

// ─── 2. BelegBote (Eigenbeleg, Checklist, E-Rechnung 2027, Bewirtungsbeleg) ──
const PAY = ["Bar", "Karte", "Überweisung", "PayPal", "Sonstige"];
const WHY = ["Originalbeleg verloren", "Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)", "Beleg unleserlich"];
const EB_NOTE = "Hinweis: Hilfsmittel ohne Gewähr, keine Steuerberatung. Der erzeugte Eigenbeleg ersetzt keine steuerliche Prüfung und keinen Originalbeleg, soweit dieser noch beschafft werden kann. Eigenbelege sind eine Ausnahme und berechtigen in der Regel nicht zum Vorsteuerabzug. Klären Sie die Verwendung mit Ihrer Steuerberatung.";

export function eigenbelegBuild(a = {}) {
  const amt = numDE(a.amount_gross);
  const pay = PAY.includes(a.payment_method) ? a.payment_method : "Sonstige";
  const why = WHY.includes(a.reason) ? a.reason : WHY[0];
  const today = new Date().toISOString().slice(0, 10);
  const fields = {
    "Aussteller": a.issuer || "—",
    "Datum der Ausgabe": dfmtDE(a.date) || "—",
    "Betrag (brutto)": amt ? eurDE(amt) : "—",
    "Zahlungsempfänger": a.payee || "—",
    "Zahlungsart": pay,
    "Gegenstand / Zweck": a.purpose || "—",
    "Grund für Eigenbeleg": why
  };
  const missing = Object.entries(fields).filter(([, v]) => v === "—").map(([k]) => k);
  const text = "Eigenbeleg (Ersatzbeleg)\n\n" + Object.entries(fields).map(([k, v]) => k + ": " + v).join("\n") +
    "\n\nIch bestätige die Richtigkeit der Angaben.\n\nErstellt am " + dfmtDE(today) + " · Unterschrift: ____________________\n\nErstellt mit dem kostenlosen Eigenbeleg-Generator von BelegBote";
  return {
    fields,
    missing_fields: missing,
    document_text: text,
    warning: amt > 250 ? "Hinweis: Bei höheren Beträgen lieber beim Verkäufer eine Rechnungskopie anfordern. Eigenbelege sind eine Ausnahme und berechtigen in der Regel nicht zum Vorsteuerabzug." : "",
    sign_reminder: "Unterschreiben nicht vergessen.",
    note: EB_NOTE,
    human_tool: link(PAGE_EB)
  };
}

export function missingReceiptsChecklist() {
  return {
    checklist: [
      "Kontoauszüge des Monats heruntergeladen",
      "Jede Abbuchung hat einen Beleg (Rechnung oder Quittung)",
      "Online-Rechnungen aus Portalen geladen (z. B. Telefon, Software, Shops)",
      "Bewirtungsbelege mit Anlass und Teilnehmern ergänzt",
      "Fehlende Rechnungen beim Verkäufer angefragt",
      "Nur wo nichts mehr geht: Eigenbeleg erstellt und unterschrieben",
      "Alles an das Steuerbüro übermittelt (z. B. per Upload)"
    ],
    note: EB_NOTE,
    human_tool: link(PAGE_EB)
  };
}

const ER_SOURCES = [
  "§ 14 UStG: https://www.gesetze-im-internet.de/ustg_1980/__14.html",
  "§ 27 Abs. 38 UStG (Übergangsregelungen, Gesetz nennt 31.12.2026): https://www.gesetze-im-internet.de/ustg_1980/__27.html",
  "BMF: Fragen und Antworten zur E-Rechnung (u. a. 30.06.2027): https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html",
  "DStV: E-Rechnung, Mehr Klarheit durch das BMF (BMF-Schreiben vom 03.12.2026): https://www.dstv.de/artikel-pool/tb-001-27-hs-e-rechnung-bmf-schafft-klarheit"
];
const ER_NOTE = "Hinweis: Allgemeine Information zur E-Rechnungspflicht in Deutschland (EN 16931 / XRechnung 3.0 / ZUGFeRD 2.x), keine Steuer- oder Rechtsberatung. Prüfen Sie Sonderfälle (z. B. Kleinbetragsrechnungen bis 250 €, steuerfreie Umsätze, Kleinunternehmer) mit Ihrer Steuerberatung.";

export function erechnung2027Check(a = {}) {
  const turnover = numDE(a.prior_year_turnover_eur);
  const b2b = a.b2b !== false;
  const klein = Boolean(a.kleinunternehmer_19);
  const amount = a.invoice_amount_gross_eur !== undefined ? numDE(a.invoice_amount_gross_eur) : null;
  const publicSector = Boolean(a.public_sector_buyer);

  const receiveMandatory = b2b;
  let sendStatus, sendDeadline, reason, transitional = "";
  if (!b2b) {
    sendStatus = "Keine E-Rechnungspflicht (B2C)";
    sendDeadline = "Nicht betroffen";
    reason = "Die deutsche B2B-E-Rechnungspflicht gilt für Umsätze zwischen inländischen Unternehmen (B2B), nicht für Privatkunden (B2C).";
  } else if (publicSector) {
    sendStatus = "Sofort pflichtig (B2G / XRechnung)";
    sendDeadline = "Bereits aktiv";
    reason = "Für öffentliche Auftraggeber ist XRechnung (mit Leitweg-ID, BT-10) bereits vorgeschrieben.";
  } else if (klein) {
    sendStatus = "Empfang pflichtig · Versand meist ausgenommen (§ 19 UStG)";
    sendDeadline = "Empfang seit 01.01.2025 aktiv";
    reason = "Kleinunternehmer nach § 19 UStG müssen B2B-E-Rechnungen empfangen können, sind aber von der Ausstellungspflicht grundsätzlich ausgenommen (Ausnahmen prüfen).";
  } else if (amount !== null && amount > 0 && amount <= 250) {
    sendStatus = "Kleinbetragsrechnung (<= 250 € brutto) — Ausnahme";
    sendDeadline = "Ausnahme nach § 33 UStDV";
    reason = "Kleinbetragsrechnungen bis 250 € brutto dürfen weiterhin als sonstige Rechnung (z. B. PDF oder Papier) ausgestellt werden.";
  } else if (turnover > 800000) {
    sendStatus = "E-Rechnungspflicht für Umsätze ab 01.01.2027";
    sendDeadline = "01.01.2027";
    transitional = "Für Umsätze aus 2025 und 2026: sonstige Rechnung (Papier immer, PDF mit Zustimmung des Empfängers) noch bis 30.06.2027, laut BMF. Das Gesetz (§ 27 Abs. 38 UStG) nennt 31.12.2026. Maßgeblich ist, wann die Leistung ausgeführt wurde, nicht, wann die Rechnung geschrieben wird.";
    reason = "Für Umsätze ab 01.01.2027 müssen B2B-Rechnungen im EN-16931-Format (XRechnung oder ZUGFeRD) gesendet werden, weil der Vorjahresumsatz über 800.000 € liegt. Für Umsätze aus 2025 und 2026 gilt eine Sonderregel: Laut BMF darf dafür noch bis 30.06.2027 eine sonstige Rechnung (Papier immer, PDF mit Zustimmung des Empfängers) ausgestellt und übermittelt werden. Maßgeblich ist, wann die Leistung ausgeführt wurde, nicht, wann die Rechnung geschrieben wird. Das Gesetz selbst nennt für diese Rechnungen den 31.12.2026.";
  } else {
    sendStatus = "Empfang jetzt pflichtig · Versand spätestens ab 01.01.2028";
    sendDeadline = "01.01.2028";
    transitional = "Umsätze aus 2027: Papier oder (mit Zustimmung des Empfängers) PDF noch bis 31.12.2027. Umsätze aus 2025 und 2026: sonstige Rechnung noch bis 30.06.2027, laut BMF.";
    reason = "Empfang ist seit 01.01.2025 Pflicht. Bei höchstens 800.000 € Vorjahresumsatz dürfen für Umsätze aus 2027 noch bis 31.12.2027 Papier oder (mit Zustimmung des Empfängers) ein PDF geschickt werden; ab 01.01.2028 ist die E-Rechnung für alle inländischen B2B-Unternehmen Pflicht. Für Umsätze aus 2025 und 2026 gilt das ohnehin: Laut BMF darf dafür noch bis 30.06.2027 eine sonstige Rechnung ausgestellt und übermittelt werden.";
  }

  // Optional EN 16931 mandatory Business Term field check
  let fieldCheck = null;
  if (a.invoice_fields && typeof a.invoice_fields === "object") {
    const f = a.invoice_fields;
    const req = [
      ["BT-1", "Rechnungsnummer (invoice_number)", Boolean(f.invoice_number)],
      ["BT-2", "Ausstellungsdatum (issue_date)", Boolean(f.issue_date)],
      ["BT-3", "Rechnungsart-Code 380/381/384 (type_code)", Boolean(f.type_code)],
      ["BT-5", "Währungscode z. B. EUR (currency)", Boolean(f.currency)],
      ["BT-27", "Verkäufername (seller_name)", Boolean(f.seller_name)],
      ["BT-31/32", "USt-IdNr. oder Steuernummer (seller_tax_id)", Boolean(f.seller_tax_id)],
      ["BT-34", "Elektronische Adresse Verkäufer (seller_email)", Boolean(f.seller_email)],
      ["BT-44", "Käufername (buyer_name)", Boolean(f.buyer_name)],
      ...(publicSector ? [["BT-10", "Leitweg-ID / Käuferreferenz (buyer_reference)", Boolean(f.buyer_reference)]] : [])
    ];
    const missing = req.filter(([, , ok]) => !ok).map(([bt, label]) => `${bt}: ${label}`);
    fieldCheck = { checked: req.length, missing_count: missing.length, valid_core_fields: missing.length === 0, missing };
  }

  return {
    receive_mandatory_now: receiveMandatory,
    send_status: sendStatus,
    send_deadline: sendDeadline,
    reason,
    transitional_rules: transitional,
    sources: ER_SOURCES,
    recommended_formats: ["ZUGFeRD 2.x (EN 16931 — PDF + eingebettetes XML, ideal für B2B)", "XRechnung 3.0 (reines XML, Pflicht für öffentliche Auftraggeber)"],
    en16931_field_check: fieldCheck,
    note: ER_NOTE,
    human_tool: link(PAGE_ER)
  };
}

const BW_VAT_NOTE = "Seit 01.01.2026 gilt für Speisen in der Gastronomie 7 % (§ 12 Abs. 2 Nr. 15 UStG), für Getränke weiterhin 19 %. Bei gemischten Rechnungen die Netto-, Steuer- und Bruttobeträge aus der Restaurantrechnung übernehmen; maßgeblich ist der Kassenbeleg.";
const BW_NOTE = "Hinweis: Hilfsmittel ohne Gewähr, keine Steuerberatung. Bewirtungskosten sind nach § 4 Abs. 5 Nr. 2 EStG zu 70 % als Betriebsausgabe abzugsfähig (30 % nicht abzugsfähig); die Vorsteuer ist bei ordnungsgemäßer Rechnung in der Regel zu 100 % abziehbar. Original-Kassenbon anheften und unterschreiben.";

export function bewirtungsbelegBuild(a = {}) {
  const net = numDE(a.amount_net_eur);
  const vatRate = Number(a.vat_percent) === 7 ? 7 : 19;
  const vatAssumed = a.vat_percent == null || a.vat_percent === "";
  const grossIn = numDE(a.amount_gross_eur);
  const tip = numDE(a.tip_eur);
  const baseNet = net > 0 ? net : (grossIn > 0 ? r2(grossIn / (1 + vatRate / 100)) : 0);
  const vat = net > 0 ? r2(baseNet * (vatRate / 100)) : r2(grossIn - baseNet);
  const gross = grossIn > 0 ? grossIn : r2(baseNet + vat);
  const totalWithTip = r2(gross + tip);
  const deductible70 = r2((baseNet + tip) * 0.7);
  const nonDeductible30 = r2((baseNet + tip) * 0.3);

  const attendees = Array.isArray(a.attendees) ? a.attendees.filter(Boolean).join(", ") : String(a.attendees || "—");
  const fields = {
    "Datum der Bewirtung": dfmtDE(a.date) || "—",
    "Ort / Restaurant": a.restaurant || "—",
    "Bewirtete Personen (Name, Firma)": attendees || "—",
    "Bewirtende Person": a.host || "—",
    "Konkreter geschäftlicher Anlass": a.occasion || "—",
    "Rechnungsbetrag netto": baseNet ? eurDE(baseNet) : "—",
    ["USt. (" + vatRate + " %)"]: vat ? eurDE(vat) : "—",
    "Rechnungsbetrag brutto": gross ? eurDE(gross) : "—",
    "Trinkgeld (optional)": tip ? eurDE(tip) : "0,00 €",
    "Gesamtbetrag inkl. Trinkgeld": totalWithTip ? eurDE(totalWithTip) : "—"
  };
  const missing = ["Datum der Bewirtung", "Ort / Restaurant", "Bewirtete Personen (Name, Firma)", "Konkreter geschäftlicher Anlass", "Rechnungsbetrag brutto"]
    .filter((k) => fields[k] === "—");

  const text = "Bewirtungsbeleg (Angaben nach § 4 Abs. 5 Nr. 2 EStG)\n\n" +
    Object.entries(fields).map(([k, v]) => k + ": " + v).join("\n") +
    "\nUSt.-Satz: " + BW_VAT_NOTE + "\n" +
    "\nSteuerliche Aufteilung (Orientierung):\n" +
    "- 70 % abzugsfähige Betriebsausgabe (netto + Trinkgeld): " + eurDE(deductible70) + "\n" +
    "- 30 % nicht abzugsfähiger Anteil: " + eurDE(nonDeductible30) + "\n" +
    "- Vorsteuer (100 %, sofern vorsteuerabzugsberechtigt): " + eurDE(vat) + "\n\n" +
    "Original-Restaurantrechnung fest anheften.\nDatum, Ort: ____________________ · Unterschrift: ____________________\n" +
    "Erstellt mit dem kostenlosen Bewirtungsbeleg-Generator von BelegBote";

  return {
    fields,
    tax_split: { net_eur: baseNet, vat_eur: vat, gross_eur: gross, tip_eur: tip, total_eur: totalWithTip, deductible_70_eur: deductible70, non_deductible_30_eur: nonDeductible30, input_vat_100_eur: vat },
    vat_percent_used: vatRate,
    vat_rate_assumed_default: vatAssumed,
    vat_note: (vatAssumed ? "Es wurde kein vat_percent übergeben: Standard 19 % angenommen. " : "") + BW_VAT_NOTE,
    missing_fields: missing,
    over_250_notice: gross > 250 ? "Über 250 € brutto: Rechnung muss vollständige Pflichtangaben inkl. Namen/Anschrift des bewirtenden Unternehmens enthalten." : "",
    document_text: text,
    note: BW_NOTE,
    human_tool: link(PAGE_BW)
  };
}

// ─── 3. W9 Wrangler (US 2026 1099-NEC, Batch Screener, Penalty & W-9 Email) ──
const W9_NOTE = "General information, not tax advice. Based on the IRS Instructions for Forms 1099-MISC and 1099-NEC (rev. 12/2026) and IRS Information Return Penalties for returns due in 2027. Do not pass SSNs or EINs.";

function nextBizDate(y, m, d) {
  const x = new Date(Date.UTC(y, m, d));
  while (x.getUTCDay() === 0 || x.getUTCDay() === 6) x.setUTCDate(x.getUTCDate() + 1);
  return x.toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function nec1099Check(a = {}) {
  const TH = 2000;
  const YEAR = 2026;
  const amount = numUS(a.amount_usd);
  const pay = a.payment_method || "direct";
  const payeeType = a.payee_type || "ind";
  const svc = a.paid_for || "svc";
  const biz = a.in_course_of_business === false || a.in_course_of_business === "n" ? "n" : "y";

  let verdict, reason, form = "none";
  if (biz === "n") {
    verdict = "Probably not";
    reason = "Personal payments are not reported on Form 1099-NEC.";
  } else if (pay === "card") {
    verdict = "Probably not on a 1099-NEC";
    reason = "Payments by card or through a payment app or network are generally reported by the payment company on Form 1099-K, not by you on a 1099-NEC.";
  } else if (svc === "goods") {
    verdict = "Probably not on a 1099-NEC";
    reason = "Form 1099-NEC is for services (it can include parts and materials used in a service). Pure merchandise purchases usually are not reported on it.";
  } else if (svc === "med") {
    verdict = amount >= TH ? "Likely yes, on Form 1099-MISC" : "Not yet";
    reason = "Medical and health care payments of $2,000 or more are reported on Form 1099-MISC, box 6, not on Form 1099-NEC. This applies even when the provider is a corporation." + (amount >= TH ? "" : " You paid under the $2,000 threshold so far.");
  } else if (payeeType === "corp" && svc === "svc") {
    verdict = "Usually not";
    reason = "Payments to corporations are generally not reported on Form 1099-NEC. Exceptions include attorneys' fees (Form 1099-NEC) and medical and health care payments (Form 1099-MISC). Get a W-9 anyway: it confirms the tax classification.";
  } else if (payeeType === "corp" && svc === "legal") {
    verdict = amount >= TH ? "Likely yes" : "Not yet";
    reason = "Payments to attorneys are reportable even if the firm is a corporation. Threshold for 2026 payments: $2,000.";
  } else if (amount >= TH) {
    verdict = "Likely yes";
    reason = "You paid $" + amount.toLocaleString("en-US") + " in 2026, which meets the $2,000 threshold for payments made in 2026. File Form 1099-NEC and send the recipient copy.";
  } else {
    verdict = "Not yet";
    reason = "You are under the $2,000 threshold for 2026 payments. Keep the W-9 on file: if payments reach $2,000 by Dec 31, 2026, you will need to file.";
  }

  const due = nextBizDate(YEAR + 1, 0, 31); // Mon, February 1, 2027 (Jan 31, 2027 is a Sunday)
  if (svc === "med" && biz === "y" && pay !== "card") form = "1099-MISC (box 6)";
  else if (pay === "card" && biz === "y") form = "1099-K (filed by the payment company)";
  else if (verdict === "Likely yes" || (verdict === "Not yet" && biz === "y" && pay !== "card" && svc !== "goods" && !(payeeType === "corp" && svc === "svc"))) form = "1099-NEC";
  const w9 = { what: "Collect W-9s from every contractor", due: "Before you pay them (best practice)" };
  const deadlines = form.startsWith("1099-K") || form === "none" ? [w9] : form.startsWith("1099-MISC") ? [
    w9,
    { what: "File Form 1099-MISC with the IRS", due: "February 28 on paper, or March 31 electronically (moved to the next business day when it falls on a weekend). Check the IRS instructions for the recipient-copy date." }
  ] : [
    w9,
    { what: "Send Copy B of Form 1099-NEC to the contractor", due },
    { what: "File Form 1099-NEC with the IRS", due },
    { what: "E-file required if you file 10 or more information returns in total", due: "Same deadline" }
  ];
  return {
    tax_year: YEAR,
    threshold_usd: TH,
    verdict,
    form,
    reason,
    deadlines,
    note: W9_NOTE,
    human_tool: link(PAGE_W9)
  };
}

export function nec1099BatchCheck(a = {}) {
  const list = Array.isArray(a.contractors) ? a.contractors : [];
  if (!list.length) throw new Error("contractors array with at least one item is required");
  const results = list.map((c, idx) => {
    const res = nec1099Check(c);
    const amt = numUS(c.amount_usd);
    const missingW9 = Boolean(c.missing_w9);
    const backupWithholding = missingW9 && res.verdict.startsWith("Likely yes") ? r2(amt * 0.24) : 0;
    return {
      label: c.label || `Contractor #${idx + 1}`,
      amount_usd: amt,
      verdict: res.verdict,
      form: res.form,
      reason: res.reason,
      missing_w9: missingW9,
      backup_withholding_24pct_usd: backupWithholding
    };
  });
  const needCount = results.filter((r) => r.verdict.startsWith("Likely yes")).length;
  const totalBackup = r2(results.reduce((s, r) => s + r.backup_withholding_24pct_usd, 0));
  // IRS 2027 information return penalties (per form; separate for IRS filing and recipient statement)
  const penalties2027 = {
    within_30_days_per_form_usd: 60,
    day_31_to_aug_1_per_form_usd: 130,
    after_aug_1_per_form_usd: 340,
    intentional_disregard_per_form_usd: 690,
    estimated_if_all_late_30d_irs_only_usd: needCount * 60,
    estimated_if_all_unfiled_after_aug1_irs_only_usd: needCount * 340,
    note_two_penalties: "IRS filing and recipient copy carry separate penalties; missing both can double the per-contractor exposure."
  };
  return {
    tax_year: 2026,
    deadline: nextBizDate(2027, 0, 31),
    total_screened: results.length,
    likely_need_1099_count: needCount,
    efile_required: needCount >= 10,
    total_backup_withholding_24pct_usd: totalBackup,
    penalties_due_2027: penalties2027,
    contractors: results,
    note: W9_NOTE,
    human_tool: link(PAGE_W9)
  };
}

export function w9RequestEmail(a = {}) {
  const me = (a.business_name || "").trim() || "[Your business]";
  const c = (a.contractor_first_name || "").trim() || "there";
  let by = "[date]";
  if (a.reply_by) {
    const d = new Date(String(a.reply_by).trim() + "T12:00:00Z");
    by = isNaN(d.getTime()) ? String(a.reply_by).trim() : d.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
  }
  const subject = "Quick request: Form W-9 for " + me;
  const body = "Hi " + c + ",\n\nThanks again for your work with " + me + " this year. To prepare our year-end tax forms, could you send us a completed Form W-9 by " + by + "?\n\nYou can download the current form here: https://www.irs.gov/pub/irs-pdf/fw9.pdf\n\nBecause the W-9 includes your taxpayer ID number, please do not send it as a regular email attachment. [Tell them your secure option, e.g. an encrypted upload link or a phone call.]\n\nIf you already sent one this year and nothing changed, just let me know.\n\nThank you!\n" + (me === "[Your business]" ? "" : me);
  return {
    subject,
    body,
    irs_w9_pdf: "https://www.irs.gov/pub/irs-pdf/fw9.pdf",
    note: W9_NOTE,
    human_tool: link(PAGE_W9)
  };
}

// ─── 4. PrepPilot (DE Food Cost + LMIV Allergen Label) ───────────────────────
const LMIV_ALLERGENS = [
  "Glutenhaltiges Getreide", "Krebstiere", "Eier", "Fisch", "Erdnüsse", "Soja",
  "Milch (inkl. Laktose)", "Schalenfrüchte (Nüsse)", "Sellerie", "Senf", "Sesam",
  "Schwefeldioxid/Sulfite", "Lupinen", "Weichtiere"
];
const PP_NOTE = "Hinweis: Hilfsmittel ohne Gewähr, keine Rechtsberatung. Prüfen Sie alle Pflichtangaben für Ihr Produkt (z. B. Nährwertdeklaration, Anschrift, Los-Kennzeichnung) mit Ihrer Lebensmittelüberwachung.";

function normalizeAllergens(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const item of list) {
    if (typeof item === "number" && item >= 0 && item < LMIV_ALLERGENS.length) out.push(LMIV_ALLERGENS[item]);
    else if (typeof item === "string" && item.trim()) {
      const s = item.trim();
      const match = LMIV_ALLERGENS.find((x) => x.toLowerCase() === s.toLowerCase() || x.toLowerCase().includes(s.toLowerCase()));
      out.push(match || s);
    }
  }
  return [...new Set(out)];
}

export function foodCostCalc(a = {}) {
  const ings = Array.isArray(a.ingredients) ? a.ingredients : [];
  if (!ings.length) throw new Error("ingredients array with at least one item is required");
  const portions = Math.max(1, Math.round(numDE(a.portions) || 1));
  let totalG = 0, totalCost = 0;
  const allergenSet = new Set();
  for (const x of ings) {
    const g = numDE(x.grams);
    const p = numDE(x.price_per_kg_eur);
    totalG += g;
    totalCost += (g / 1000) * p;
    for (const al of normalizeAllergens(x.allergens)) allergenSet.add(al);
  }
  const costPerPortion = totalCost / portions;
  const gramsPerPortion = Math.round(totalG / portions);
  const grossPrice = numDE(a.selling_price_gross_eur);
  const vatPct = Number(a.vat_percent) === 19 ? 19 : 7;
  const vat = vatPct / 100;
  const netPrice = grossPrice > 0 ? grossPrice / (1 + vat) : 0;
  const foodCostPct = netPrice > 0 ? Math.round((costPerPortion / netPrice) * 1000) / 10 : null;
  const targetPct = numDE(a.target_food_cost_percent);
  const suggestedGross = targetPct > 0 ? r2((costPerPortion / (targetPct / 100)) * (1 + vat)) : null;

  return {
    dish_name: a.dish_name || "Gericht",
    portions,
    total_cost_eur: r2(totalCost),
    cost_per_portion_eur: r2(costPerPortion),
    cost_per_portion_formatted: eurDE(costPerPortion),
    grams_per_portion: gramsPerPortion,
    vat_percent: vatPct,
    selling_price_gross_eur: grossPrice || null,
    selling_price_net_eur: netPrice ? r2(netPrice) : null,
    food_cost_percent: foodCostPct,
    suggested_gross_price_eur: suggestedGross,
    allergens_present: [...allergenSet],
    note: PP_NOTE,
    human_tool: link(PAGE_PP)
  };
}

export function allergenLabelText(a = {}) {
  const ings = Array.isArray(a.ingredients) ? a.ingredients : [];
  if (!ings.length) throw new Error("ingredients array with at least one item is required");
  const portions = Math.max(1, Math.round(numDE(a.portions) || 1));
  let totalG = 0;
  const normalized = ings.filter((x) => x && x.name).map((x) => {
    const g = numDE(x.grams);
    totalG += g;
    return { name: String(x.name).trim(), g, allergens: normalizeAllergens(x.allergens) };
  }).sort((x, y) => y.g - x.g);

  const used = new Set();
  const listText = normalized.map((x) => {
    if (x.allergens.length) {
      x.allergens.forEach((al) => used.add(al));
      return x.name.toUpperCase();
    }
    return x.name;
  }).join(", ");

  const contains = [...used];
  const perG = Math.round(totalG / portions);
  const useBy = a.use_by_date ? dfmtDE(a.use_by_date) : "__.__.____";
  const storage = (a.storage || "").trim() || "Gekühlt bei max. +7 °C lagern.";
  const maker = (a.maker || "").trim();
  const title = (a.dish_name || "").trim() || "Name des Gerichts";

  const lines = [
    title,
    "Zutaten: " + (listText || "—"),
    ...(contains.length ? ["Enthält: " + contains.join(", ")] : []),
    "Nettofüllmenge: " + perG + " g",
    "Zu verbrauchen bis: " + useBy,
    storage,
    ...(maker ? [maker] : []),
    "Erstellt mit dem kostenlosen Etikett-Rechner von PrepPilot"
  ];
  return {
    dish_name: title,
    ingredients_lmiv: listText,
    allergens_highlighted_uppercase: true,
    contains_allergens: contains,
    net_weight_grams: perG,
    label_text: lines.join("\n"),
    note: PP_NOTE,
    human_tool: link(PAGE_PP)
  };
}

// ─── 5. WerkstattOS (Kfz-KVA + § 19 UStG Kleinunternehmer 2025/2026) ─────────
const KVA_PRESETS = {
  bremsen: [
    { kind: "Teil", desc: "Bremsbelagsatz vorne (Beispielwert)", qty: 1, unit: "Stk.", price: 49 },
    { kind: "Teil", desc: "Bremsscheiben vorne, Paar (Beispielwert)", qty: 1, unit: "Stk.", price: 89 },
    { kind: "Arbeit", desc: "Bremsen vorne wechseln (Beispielwert)", qty: 1.5, unit: "Std.", price: 95 }
  ],
  inspektion: [
    { kind: "Teil", desc: "Motoröl 5W-30 (Beispielwert)", qty: 5, unit: "L", price: 9 },
    { kind: "Teil", desc: "Ölfilter (Beispielwert)", qty: 1, unit: "Stk.", price: 12 },
    { kind: "Arbeit", desc: "Inspektion inkl. Ölwechsel (Beispielwert)", qty: 1.2, unit: "Std.", price: 95 }
  ],
  reifen: [
    { kind: "Teil", desc: "Ventile / Ausgleichsgewichte nach Bedarf (Beispielwert)", qty: 4, unit: "Stk.", price: 3 },
    { kind: "Arbeit", desc: "Räder wechseln, montieren und wuchten (Beispielwert)", qty: 0.8, unit: "Std.", price: 95 }
  ],
  huau: [{ kind: "Arbeit", desc: "HU-/AU-Check, ohne Mängelbeseitigung (Beispielwert)", qty: 0.8, unit: "Std.", price: 95 }],
  batterie: [
    { kind: "Teil", desc: "Starterbatterie 12 V (Beispielwert)", qty: 1, unit: "Stk.", price: 119 },
    { kind: "Arbeit", desc: "Batterie tauschen und Steuergeräte prüfen (Beispielwert)", qty: 0.4, unit: "Std.", price: 95 }
  ],
  fehler: [{ kind: "Arbeit", desc: "Fehlerspeicher auslesen und Protokoll (Beispielwert)", qty: 0.3, unit: "Std.", price: 95 }]
};
const KVA_NOTE = "Hinweis: Hilfsmittel ohne Gewähr, keine Rechtsberatung. Der erzeugte Kostenvoranschlag ist ein Entwurf und wird erst nach Ihrer Prüfung und Übersendung verbindlich. Vorlagenpreise sind Beispielwerte, keine Marktpreise, und müssen von der Werkstatt geprüft werden.";

export function kfzKvaBuild(a = {}) {
  const items = Array.isArray(a.items) && a.items.length ? a.items : (a.preset && KVA_PRESETS[a.preset] ? KVA_PRESETS[a.preset] : null);
  if (!items) throw new Error("Provide items[] or preset (" + Object.keys(KVA_PRESETS).join(", ") + ")");
  let net = 0;
  const rows = items.map((r) => {
    const qty = numDE(r.qty ?? 1);
    const price = numDE(r.unit_price_net_eur ?? r.price ?? 0);
    const sum = r2(qty * price);
    net += sum;
    return { kind: r.kind === "Arbeit" ? "Arbeit" : "Teil", desc: String(r.desc || "—"), qty, unit: String(r.unit || (r.kind === "Arbeit" ? "Std." : "Stk.")), unit_price_net_eur: price, line_total_net_eur: sum };
  });
  net = r2(net);
  const klein = Boolean(a.kleinunternehmer_19);
  const vat = klein ? 0 : r2(net * 0.19);
  const gross = r2(net + vat);
  const today = new Date();
  const iso = (x) => x.toISOString().slice(0, 10);
  const dateStr = dfmtDE(a.date || iso(today));
  const validStr = dfmtDE(a.valid_until || iso(new Date(today.getTime() + 14 * 86400000)));
  const binding = a.binding_type === "verbindlich";
  const typeText = binding ? "Verbindlicher Kostenvoranschlag (Festpreis für den beschriebenen Umfang)" : "Unverbindlicher Kostenvoranschlag. Sollten sich die Kosten wesentlich erhöhen, informieren wir Sie vorher.";
  const workshop = a.workshop_name || "Ihre Werkstatt";
  const customer = a.customer_name || "Kunde";
  const docLines = [
    workshop + (a.workshop_address ? " · " + a.workshop_address : "") + (a.workshop_contact ? " · " + a.workshop_contact : ""),
    "Kostenvoranschlag " + (a.kva_number || "") + " · Datum: " + dateStr + " · Gültig bis: " + validStr,
    "Kunde: " + customer,
    "Fahrzeug: " + (a.vehicle || "—") + " · Kennzeichen: " + (a.license_plate || "—") + (a.vin ? " · FIN: " + a.vin : "") + (a.mileage_km ? " · km-Stand: " + a.mileage_km : ""),
    "",
    ...rows.map((r) => `- [${r.kind}] ${r.desc}: ${r.qty} ${r.unit} × ${eurDE(r.unit_price_net_eur)} = ${eurDE(r.line_total_net_eur)}`),
    "",
    ...(klein ? ["Summe: " + eurDE(net), "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.", "Gesamt: " + eurDE(gross)] : ["Summe netto: " + eurDE(net), "zzgl. 19 % USt.: " + eurDE(vat), "Gesamt brutto: " + eurDE(gross)]),
    "",
    typeText,
    ...(a.customer_note ? [a.customer_note] : []),
    "Auftrag erteilt: ____________________ (Datum, Unterschrift Kunde)",
    "Erstellt mit dem kostenlosen KVA-Generator von WerkstattOS"
  ];
  const waVeh = ((a.vehicle || "") + (a.license_plate ? ", Kennzeichen " + a.license_plate : "")).replace(/^, /, "") || "—";
  const waText = "Hallo " + (a.customer_name || "") + ", hier ist unser Kostenvoranschlag für Ihr Fahrzeug " + waVeh + ":\n" +
    rows.map((r) => "• " + r.desc + " (" + r.qty + " " + r.unit + ")").join("\n") + "\n" +
    (klein ? "Gesamt: " + eurDE(gross) + ". Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.\n" : "Gesamt: " + eurDE(gross) + " inkl. 19 % USt.\n") +
    "Bitte antworten Sie mit OK zur Freigabe.\n" + (a.workshop_name || "");
  return { totals: { net_eur: net, vat_eur: vat, gross_eur: gross, kleinunternehmer_19: klein }, items: rows, document_text: docLines.join("\n"), whatsapp_text: waText, note: KVA_NOTE, human_tool: link(PAGE_KVA) };
}

const KU_NOTE = "Hinweis: Allgemeine Information zur Kleinunternehmerregelung nach § 19 UStG (Reform ab 01.01.2025: 25.000 € Vorjahr / 100.000 € laufendes Jahr, jeweils netto), keine Steuerberatung. Klären Sie Sonderfälle mit Ihrer Steuerberatung.";

export function kleinunternehmerCheck(a = {}) {
  const prevNet = numDE(a.prior_year_net_eur);
  const currNet = numDE(a.current_year_net_eur);
  const isNew = Boolean(a.founded_this_year);
  const LIMIT_PREV = 25000;
  const LIMIT_CURR = 100000;

  let eligible, status, reason, headroom;
  if (isNew) {
    eligible = currNet <= LIMIT_PREV;
    status = eligible ? "Kleinunternehmer (Gründungsjahr)" : "Regelbesteuerung ab Überschreiten von 25.000 €";
    headroom = Math.max(0, r2(LIMIT_PREV - currNet));
    reason = eligible
      ? `Im Gründungsjahr starten Sie seit 2025 automatisch als Kleinunternehmer bis ${eurDE(LIMIT_PREV)} Nettoumsatz. Noch ${eurDE(headroom)} Spielraum.`
      : `Im Gründungsjahr führt der Umsatz, mit dem ${eurDE(LIMIT_PREV)} netto überschritten werden, sofort zur Regelbesteuerung (vorherige Umsätze bleiben steuerfrei).`;
  } else if (prevNet > LIMIT_PREV) {
    eligible = false;
    status = "Keine Kleinunternehmerregelung (Vorjahr > 25.000 € netto)";
    headroom = 0;
    reason = `Ihr Vorjahresumsatz (${eurDE(prevNet)} netto) liegt über der Grenze von ${eurDE(LIMIT_PREV)} netto nach § 19 UStG. Im laufenden Jahr gilt Regelbesteuerung (19 % / 7 % USt.).`;
  } else if (currNet > LIMIT_CURR) {
    eligible = false;
    status = "Sofortiger Wechsel zur Regelbesteuerung (> 100.000 € netto)";
    headroom = 0;
    reason = `Bereits der Umsatz, mit dem ${eurDE(LIMIT_CURR)} netto im laufenden Jahr überschritten werden, unterliegt sofort der Regelbesteuerung.`;
  } else {
    eligible = true;
    status = "Kleinunternehmer nach § 19 UStG möglich";
    headroom = r2(LIMIT_CURR - currNet);
    reason = `Vorjahr (${eurDE(prevNet)} <= 25.000 € netto) und laufendes Jahr (${eurDE(currNet)} <= 100.000 € netto) erfüllen beide Grenzen. Verbleibender Spielraum im laufenden Jahr: ${eurDE(headroom)} netto.`;
  }
  return {
    eligible,
    status,
    reason,
    thresholds_net_eur: { prior_year: LIMIT_PREV, current_year: LIMIT_CURR, founding_year: LIMIT_PREV },
    remaining_headroom_net_eur: headroom,
    invoice_note: eligible ? "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Steuerbefreiung für Kleinunternehmer)." : "Umsatzsteuer (19 % bzw. 7 %) auf Rechnungen ausweisen.",
    note: KU_NOTE,
    human_tool: link(PAGE_KU)
  };
}

// ─── 6. AbrechnungsLotse (GOÄ-Kürzung Checkliste + GOÄ-Faktor-Rechner) ───────
const GOAE_CATS = {
  faktor: { title: "Steigerungsfaktor über dem Schwellenwert nicht anerkannt", letter_ref: "die Begründung des erhöhten Steigerungsfaktors", checks: ["Welche Leistungsart? Persönliche Leistungen: Schwellenwert 2,3, Höchstsatz 3,5. Medizinisch-technische Leistungen (Abschnitte A, E, O): 1,8 bzw. 2,5. Labor (Abschnitt M): 1,15 bzw. 1,3.", "Liegt für jede Leistung über dem Schwellenwert eine schriftliche Begründung auf der Rechnung vor (§ 12 Abs. 3 GOÄ)?", "Ist die Begründung auf die einzelne Leistung und diesen Patienten bezogen, verständlich und nachvollziehbar, statt eines pauschalen Textbausteins?", "Nennt sie Kriterien aus § 5 Abs. 2 GOÄ: Schwierigkeit, Zeitaufwand oder Umstände bei der Ausführung?", "Liegt der Faktor über dem Höchstsatz? Dann ist eine vor der Leistung getroffene schriftliche Honorarvereinbarung nötig (§ 2 GOÄ).", "Ist die Begründung in der Dokumentation nachvollziehbar, falls eine nähere Erläuterung verlangt wird?"] },
  analog: { title: "Analogbewertung beanstandet", letter_ref: "die analoge Bewertung", checks: ["Ist die Leistung wirklich nicht im Gebührenverzeichnis enthalten (Voraussetzung für eine Analogbewertung nach § 6 Abs. 2 GOÄ)?", "Ist die analoge Position nach Art, Kosten- und Zeitaufwand gleichwertig?", "Steht auf der Rechnung der Hinweis „entsprechend“ sowie Nummer und Bezeichnung der als gleichwertig erachteten Leistung (§ 12 Abs. 4 GOÄ)?", "Wurden die Empfehlungen der Bundesärztekammer zu Analogbewertungen geprüft?"] },
  ausschluss: { title: "Nebeneinander nicht berechnungsfähig / Zielleistung", letter_ref: "die gesonderte Berechnung der Leistungen", checks: ["Bestimmungen und Abrechnungsausschlüsse im Gebührenverzeichnis zu den betroffenen Nummern geprüft?", "Ist eine Leistung methodisch notwendiger Bestandteil einer anderen (Zielleistungsprinzip, § 4 Abs. 2a GOÄ)? Dann ist sie nicht gesondert berechnungsfähig.", "Wurden die Leistungen in getrennten Sitzungen erbracht? Dann Uhrzeiten bzw. Sitzungen dokumentieren und auf der Rechnung kenntlich machen.", "Gibt es eine selbstständige Indikation für die zusätzliche Leistung, und ist sie dokumentiert?"] },
  notwendig: { title: "Medizinische Notwendigkeit bestritten", letter_ref: "die medizinische Notwendigkeit der Behandlung", checks: ["Erstattung ist eine Frage zwischen Patient und Versicherung. Die Rechnung der Praxis bleibt davon grundsätzlich unberührt.", "Ist die Indikation (Befund, Diagnose, Begründung der Maßnahme) in der Dokumentation klar festgehalten?", "Kann eine kurze ärztliche Stellungnahme dem Patienten helfen, Widerspruch bei der Versicherung einzulegen?", "Hinweis für Patienten: Bei Streit mit der PKV gibt es den kostenlosen Ombudsmann Private Kranken- und Pflegeversicherung."] },
  form: { title: "Formale Mängel der Rechnung (§ 12 GOÄ)", letter_ref: "die formalen Angaben der Rechnung", checks: ["Datum der Erbringung jeder Leistung angegeben?", "Nummer und Bezeichnung jeder Leistung, bei zeitabhängigen Leistungen die Mindestdauer?", "Betrag und Steigerungssatz je Leistung?", "Bei stationären Leistungen die Minderung nach § 6a GOÄ berücksichtigt?", "Bei Auslagen Betrag und Art; bei Einzelbeträgen über 25,56 € Beleg oder Nachweis beigefügt?", "Begründungen über dem Schwellenwert und Kennzeichnung von Analogpositionen vorhanden?"] },
  tarif: { title: "Leistung vom Tarif nicht gedeckt", letter_ref: "den Umfang Ihres Tarifs", checks: ["Das ist kein Abrechnungsfehler: Umfang der Erstattung regelt der Versicherungsvertrag des Patienten.", "Wusste die Praxis vorher, dass die Kostenübernahme nicht gesichert ist? Dann ist vor der Behandlung eine Kosteninformation in Textform nötig (§ 630c Abs. 3 BGB).", "Patient auf die Möglichkeit hinweisen, vorab eine Kostenzusage bei der Versicherung einzuholen.", "Für künftige Fälle: Standard-Hinweis zur wirtschaftlichen Aufklärung im Praxisablauf verankern."] }
};
const AL_NOTE = "Hinweis: Allgemeine Information zur GOÄ in der gültigen Fassung, keine Rechtsberatung und keine medizinische Beratung. Keine Patientendaten eingeben. Verbindliche Auskünfte geben Ärztekammer, Abrechnungsstelle oder eine Rechtsberatung.";

export function goaeKuerzungCheck(a = {}) {
  const key = a.reason || "faktor";
  const cat = GOAE_CATS[key];
  if (!cat) throw new Error("reason must be one of: " + Object.keys(GOAE_CATS).join(", "));
  const letter = "Sehr geehrte/r [Name],\n\nIhre private Krankenversicherung hat die Erstattung unserer Rechnung vom [Datum] mit Hinweis auf " + cat.letter_ref + " gekürzt.\n\nWir haben die Rechnung geprüft. [Ergebnis der Prüfung: z. B. Die Begründung nach § 12 Abs. 3 GOÄ ist auf der Rechnung angegeben und bezieht sich auf … / Wir haben die Rechnung korrigiert, die neue Fassung liegt bei.]\n\nGern stellen wir Ihnen für Ihren Widerspruch bei der Versicherung eine kurze ärztliche Stellungnahme zur Verfügung. Bei anhaltenden Meinungsverschiedenheiten mit Ihrer Versicherung können Sie sich kostenlos an den Ombudsmann Private Kranken- und Pflegeversicherung wenden.\n\nMit freundlichen Grüßen\n[Praxis]";
  return { reason: key, title: cat.title, checklist: cat.checks, patient_letter_template: letter, note: AL_NOTE, human_tool: link(PAGE_AL, "c=" + key) };
}

const GOAE_TIERS = {
  persoenlich: { label: "Persönliche ärztliche Leistung", schwellenwert: 2.3, hoechstsatz: 3.5 },
  technisch: { label: "Medizinisch-technische Leistung (Abschnitte A, E, O)", schwellenwert: 1.8, hoechstsatz: 2.5 },
  labor: { label: "Laborleistung (Abschnitt M)", schwellenwert: 1.15, hoechstsatz: 1.3 }
};
const GOAE_PUNKTWERT_EUR = 0.0582873; // 5,82873 Cent (§ 5 Abs. 1 GOÄ)

export function goaeFaktorRechner(a = {}) {
  const points = numDE(a.punktzahl);
  if (points <= 0) throw new Error("punktzahl must be a positive number");
  const tierKey = GOAE_TIERS[a.leistungsart] ? a.leistungsart : "persoenlich";
  const tier = GOAE_TIERS[tierKey];
  const factor = numDE(a.faktor || tier.schwellenwert);
  const einfach = r2(points * GOAE_PUNKTWERT_EUR);
  const betrag = r2(points * GOAE_PUNKTWERT_EUR * factor);
  const schwellenBetrag = r2(points * GOAE_PUNKTWERT_EUR * tier.schwellenwert);
  const hoechstBetrag = r2(points * GOAE_PUNKTWERT_EUR * tier.hoechstsatz);
  const dec = (n) => String(n).replace(".", ","); // German decimal comma in German text
  let requirement;
  let faktorZulaessig = true;
  let honorarvereinbarungMoeglich = false;
  if (factor > tier.hoechstsatz) {
    if (tierKey === "persoenlich") {
      honorarvereinbarungMoeglich = true;
      requirement = `Faktor ${dec(factor)} liegt über dem Höchstsatz (${dec(tier.hoechstsatz)}): vorab schriftliche Honorarvereinbarung nach § 2 GOÄ erforderlich.`;
    } else {
      // § 2 Abs. 3 GOÄ: no fee agreement for sections A, E, M and O
      faktorZulaessig = false;
      requirement = `Faktor ${dec(factor)} liegt über dem Höchstsatz (${dec(tier.hoechstsatz)}): nicht zulässig. Für Leistungen der Abschnitte A, E, M und O ist eine abweichende Honorarvereinbarung ausgeschlossen (§ 2 Abs. 3 GOÄ); berechnet werden kann höchstens der Höchstsatz.`;
    }
  } else if (factor > tier.schwellenwert) {
    requirement = `Faktor ${dec(factor)} liegt über dem Schwellenwert (${dec(tier.schwellenwert)}): patienten- und leistungsbezogene schriftliche Begründung auf der Rechnung erforderlich (§ 12 Abs. 3 / § 5 Abs. 2 GOÄ).`;
  } else {
    requirement = `Faktor ${dec(factor)} liegt bis zum Regelhöchstsatz/Schwellenwert (${dec(tier.schwellenwert)}): keine besondere Begründungspflicht nach § 12 Abs. 3 GOÄ.`;
  }
  return {
    leistungsart: tier.label,
    punktzahl: points,
    punktwert_cent: 5.82873,
    faktor: factor,
    einfachsatz_eur: einfach,
    betrag_eur: betrag,
    betrag_formatted: eurDE(betrag),
    schwellenwert: tier.schwellenwert,
    schwellenwert_eur: schwellenBetrag,
    hoechstsatz: tier.hoechstsatz,
    hoechstsatz_eur: hoechstBetrag,
    faktor_zulaessig: faktorZulaessig,
    honorarvereinbarung_moeglich: honorarvereinbarungMoeglich,
    requirement,
    note: AL_NOTE,
    human_tool: link(PAGE_GF)
  };
}

// ─── 7. Werkbank Bot-Relay (Universal Multi-Bot Handoff & Approval Gate) ─────
const BR_NOTE = "Free, stateless multi-agent handoff & safety-gate helper by Werkbank. Nothing is stored or sent to a server.";

export function botHandoffPack(a = {}) {
  const goal = String(a.goal || "").trim();
  if (!goal) throw new Error("goal is required");
  const from = String(a.from_agent || "Agent A").trim();
  const to = String(a.to_agent || "Agent B").trim();
  const done = Array.isArray(a.done) ? a.done.filter(Boolean) : [];
  const open = Array.isArray(a.open_items) ? a.open_items.filter(Boolean) : [];
  const constraints = Array.isArray(a.constraints) ? a.constraints.filter(Boolean) : [];
  const forbidden = Array.isArray(a.forbidden_actions) ? a.forbidden_actions.filter(Boolean) : ["Do not publish, send, pay, or delete without explicit human approval"];
  const evidence = Array.isArray(a.evidence_urls) ? a.evidence_urls.filter(Boolean) : [];
  const stopCond = String(a.stop_condition || "Return verified output and wait for human review.").trim();
  const traceId = "wb-" + new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);

  const missingWarnings = [];
  if (!open.length) missingWarnings.push("No open_items specified — downstream agent may duplicate completed work.");
  if (!constraints.length) missingWarnings.push("No constraints specified — risk of policy or scope drift.");
  if (!evidence.length) missingWarnings.push("No evidence_urls/paths attached — downstream agent must re-verify facts.");

  const md = [
    `# Multi-Bot Handoff Contract (${traceId})`,
    `**From:** ${from} -> **To:** ${to}`,
    `**Goal:** ${goal}`,
    "",
    "## Completed (do not redo)",
    ...(done.length ? done.map((x) => `- [x] ${x}`) : ["- None yet"]),
    "",
    "## Next Actions",
    ...(open.length ? open.map((x) => `- [ ] ${x}`) : ["- Define next concrete step before acting"]),
    "",
    "## Constraints & Assumptions",
    ...(constraints.length ? constraints.map((x) => `- ${x}`) : ["- Follow existing repo and style conventions"]),
    "",
    "## Forbidden Without Human Approval",
    ...forbidden.map((x) => `- NO: ${x}`),
    "",
    "## Evidence & Source Links",
    ...(evidence.length ? evidence.map((x) => `- ${x}`) : ["- None attached"]),
    "",
    `## Stop Condition`,
    stopCond
  ].join("\n");

  return {
    trace_id: traceId,
    from_agent: from,
    to_agent: to,
    handoff_markdown: md,
    estimated_tokens: Math.ceil(md.length / 4),
    dilution_warnings: missingWarnings,
    note: BR_NOTE,
    human_tool: link(PAGE_BR)
  };
}

const HIGH_RISK_ACTIONS = new Set(["publish", "send_email", "post_social", "git_push", "spend_money", "delete_data"]);

export function botGateCheck(a = {}) {
  const action = String(a.action_type || "read_only").toLowerCase();
  const reversible = a.reversible !== false;
  const external = Boolean(a.touches_external_users);
  const approved = Boolean(a.has_human_approval);
  const pii = Boolean(a.contains_pii);
  const summary = String(a.action_summary || action).trim();

  const reasons = [];
  if (pii && external) reasons.push("Action exposes PII/sensitive data to an external target.");
  if (HIGH_RISK_ACTIONS.has(action) && !approved) reasons.push(`Action '${action}' requires explicit human approval.`);
  if (!reversible && !approved) reasons.push("Action is irreversible and lacks human approval.");
  if (external && !approved) reasons.push("Action affects external users or public state without approval.");

  let decision;
  if (pii && external) decision = "BLOCK";
  else if (reasons.length > 0) decision = "HOLD_FOR_HUMAN";
  else decision = "ALLOW";

  return {
    decision,
    action_type: action,
    action_summary: summary,
    reasons: reasons.length ? reasons : ["Low-risk or explicitly human-approved action."],
    required_next_step: decision === "BLOCK"
      ? "Strip all PII/sensitive data before retrying."
      : decision === "HOLD_FOR_HUMAN"
        ? "Present exact diff/preview to the human owner and wait for explicit approval."
        : "Safe to execute.",
    note: BR_NOTE,
    human_tool: link(PAGE_BR)
  };
}


// ─── 17. Beacon preflight (v0.4.0): 18 local checks for a social post draft ──────────────
// Same R1–R18 rules as the free web tool: https://werkbank-tools.github.io/suite.html#beacon
const SLOP_WORDS = ['delve', 'game-changer', 'game changer', 'revolutionize', 'revolutionise', 'synergy', 'unlock the power', 'unlock your', 'in today\'s fast-paced', 'fast-paced world', 'leverage', 'elevate', 'unleash', 'tapestry', 'seamless', 'cutting-edge', 'next-level', 'supercharge', 'empower', 'harness the power', 'embark', 'navigate the', 'landscape', 'paradigm', 'thrilled to', 'excited to announce', 'in the realm of', 'testament to', 'look no further', 'dive into', 'deep dive', 'robust', 'holistic', 'transformative', 'bahnbrechend', 'revolutionär', 'nahtlos', 'ganzheitlich', 'in der heutigen schnelllebigen', 'tauchen sie ein', 'auf das nächste level', 'entfesseln'];
const HYPE = ['best ever', 'the best', '#1', 'number one', 'guaranteed', '100%', 'never before', 'world-class', 'world class', 'unbeatable', 'der beste', 'die beste', 'garantiert', 'weltklasse', 'einzigartig'];
const BAIT_X = ['link in bio', 'link in der bio', 'like and share', 'like & share', 'please rt', 'retweet', 'rt if', 'comment below', 'drop a comment', 'tag a friend', 'smash that', 'follow for more', 'kommentier', 'teilt das', 'teile das', 'markiere'];
const CTA = ['try', 'open', 'read', 'get', 'start', 'see', 'check', 'grab', 'join', 'book', 'download', 'use', 'testen', 'ausprobieren', 'öffnen', 'lesen', 'starten', 'holen', 'sichern', 'anmelden', 'nutzen', 'probier', 'link'];
const DE_HINT = /\b(und|der|die|das|nicht|mit|für|ist|sie|ihr|wir|auch|kostenlos|jetzt|eine?|zum|zur|bei|ohne)\b|[äöüß]/gi;
const EN_HINT = /\b(the|and|with|for|is|you|your|we|our|free|now|without|this|that|to|of)\b/gi;
const PLAT = {
    x: { name: 'X', max: 280, tags: [0, 2] },
    instagram: { name: 'Instagram', max: 2200, tags: [3, 5] },
    linkedin: { name: 'LinkedIn', max: 3000, tags: [0, 3] },
    facebook: { name: 'Facebook', max: 5000, tags: [0, 2] }
  };
function scoreDraftLocal(txt, o) {
    o = o || {};
    var p = PLAT[o.platform] || PLAT.x, pk = PLAT[o.platform] ? o.platform : 'x';
    var t = String(txt || '').trim(), low = t.toLowerCase();
    var lines = t.split(/\n+/).filter(function (l) { return l.trim(); });
    var urls = t.match(/https?:\/\/[^\s)]+/g) || [];
    var tags = t.match(/#[\wäöüÄÖÜß]+/g) || [];
    var emoji = t.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu) || [];
    var words = t.split(/\s+/).filter(Boolean);
    var sentences = t.split(/[.!?]+\s/).filter(function (s) { return s.trim(); });
    var alt = String(o.alt || '').trim(), kw = String(o.keyword || '').trim().toLowerCase();
    var deN = (t.match(DE_HINT) || []).length, enN = (t.match(EN_HINT) || []).length;
    var lang = o.lang && o.lang !== 'auto' ? o.lang : (deN > enN ? 'de' : 'en');
    var R = [];
    function rule(id, name, pts, ok, fix, na) { R.push({ id: id, name: name, pts: pts, ok: !!ok, na: !!na, fix: fix }); }
    rule('R1', 'Length fits ' + p.name, 10, t.length >= 40 && t.length <= p.max, t.length < 40 ? 'Too short (' + t.length + ' chars). Add one concrete proof point.' : 'Too long for ' + p.name + ' (' + t.length + '/' + p.max + ' chars). Cut it down.');
    var hook = ((lines[0] || '').split(/(?<=[.!?])\s/)[0] || '');
    rule('R2', 'Hook: first line is short and specific', 8, hook.length > 0 && hook.length <= 120 && !/^(in today|hey everyone|hi all|we are (so )?(thrilled|excited)|i'?m (so )?(thrilled|excited)|big news|exciting news)/i.test(hook), 'Open with one short, concrete line (under 120 chars), not a generic opener.');
    var hasLink = urls.length > 0 || /link in (bio|der bio)/i.test(t);
    rule('R3', 'Points to a tool or page', 8, hasLink, pk === 'instagram' ? 'Add "Link in Bio" so people know where to go.' : 'Add the link to the tool or page.');
    var linkOk = pk === 'instagram' ? !urls.length : true;
    rule('R4', 'Link style fits ' + p.name, 5, linkOk, 'Instagram captions do not make links clickable. Say "Link in Bio" instead of pasting the URL.', !hasLink);
    var utmBad = urls.filter(function (u) { var q = u.toLowerCase(); return !(/utm_source=/.test(q) && /utm_medium=/.test(q) && /utm_campaign=/.test(q)) || u !== u.toLowerCase(); });
    rule('R5', 'Link has complete lowercase UTM tags', 4, !utmBad.length, 'Add utm_source, utm_medium and utm_campaign (lowercase) so you can see what the post brought in.', !urls.length);
    var uniq = {}; tags.forEach(function (h) { uniq[h.toLowerCase()] = 1; });
    var tagOk = tags.length >= p.tags[0] && tags.length <= p.tags[1] && Object.keys(uniq).length === tags.length;
    rule('R6', 'Hashtags: ' + p.tags[0] + '–' + p.tags[1] + ' for ' + p.name, 8, tagOk, 'Use ' + p.tags[0] + '–' + p.tags[1] + ' hashtags on ' + p.name + ' (you have ' + tags.length + '), no repeats.');
    var altOk = alt.length >= 60 && alt.length <= 250 && !/#/.test(alt);
    rule('R7', 'Image alt text 60–250 chars, no hashtags', 5, altOk, alt ? 'Alt text should be a plain description of 60–250 characters (now ' + alt.length + '), without hashtags.' : 'Add alt text for the image (60–250 characters).', !o.hasImage && !alt);
    var kwOk = kw ? (pk === 'instagram' ? lines.slice(0, 2).join(' ').toLowerCase().indexOf(kw) !== -1 : low.indexOf(kw) !== -1) : true;
    rule('R8', 'Keyword ' + (pk === 'instagram' ? 'in the first 2 lines' : 'in the text'), 6, kwOk, 'Put "' + kw + '" ' + (pk === 'instagram' ? 'in the first two lines.' : 'in the post.'), !kw);
    var bait = pk === 'x' ? BAIT_X.filter(function (w) { return low.indexOf(w) !== -1; }) : BAIT_X.slice(2).filter(function (w) { return low.indexOf(w) !== -1; });
    rule('R9', 'No engagement bait', 6, !bait.length, 'Remove: ' + bait.join(', ') + '. Platforms push these posts down.');
    var slop = SLOP_WORDS.filter(function (w) { return low.indexOf(w) !== -1; });
    rule('R10', 'No AI slop words', 12, !slop.length, 'Replace with plain words: ' + slop.join(', ') + '.');
    var quotes = t.match(/[„“"][^„“"]{3,}[“”"]/g) || [];
    rule('R11', 'Quotes are real and checked', 3, !quotes.length || o.quotesChecked, 'You quote someone (' + quotes.length + 'x). Only post quotes you can source word for word.', !quotes.length);
    rule('R12', 'Concrete proof: a number, price or time', 7, /\d/.test(t), 'Add a number: a price, a time saved, a count, a date.');
    var hype = HYPE.filter(function (w) { return low.indexOf(w) !== -1; });
    rule('R13', 'No hype or unprovable claims', 5, !hype.length, 'Drop claims you cannot prove: ' + hype.join(', ') + '.');
    var avg = sentences.length ? words.length / sentences.length : words.length;
    var wall = lines.some(function (l) { return l.length > 300; });
    rule('R14', 'Easy to read: short sentences, no wall of text', 4, avg <= 25 && !wall, wall ? 'Break the long paragraph into short lines.' : 'Sentences average ' + Math.round(avg) + ' words. Aim for 25 or fewer.');
    var emoMax = pk === 'instagram' ? 5 : 3;
    rule('R15', 'Emoji: ' + emoMax + ' or fewer', 3, emoji.length <= emoMax, 'Use at most ' + emoMax + ' emoji (you have ' + emoji.length + ').');
    var mixed = deN >= 3 && enN >= 3 && Math.min(deN, enN) / Math.max(deN, enN) > 0.45;
    var langOk = o.lang && o.lang !== 'auto' ? (o.lang === 'de' ? deN >= enN : enN >= deN) && !mixed : !mixed;
    rule('R16', 'One language per post', 3, langOk, 'Mixed German and English. Post one language per version (the AI rewrite makes both).');
    var caps = (t.match(/\b[A-ZÄÖÜ]{4,}\b/g) || []).filter(function (w) { return ['HTML', 'UTM', 'GOÄ', 'USA', 'NASA', 'JSON', 'HTTP', 'HTTPS', 'MWST', 'USTG', 'ESTG', 'BFSG'].indexOf(w) === -1; });
    rule('R17', 'No shouting: caps and !!!', 3, caps.length <= 1 && !/!{2,}|\?{2,}/.test(t), 'Calm the caps (' + caps.join(', ') + ') and the repeated !!! or ???.');
    var hasCta = CTA.some(function (w) { return new RegExp('\\b' + w, 'i').test(t); });
    rule('R18', 'One clear next step (call to action)', 5, hasCta, 'End with one clear step, e.g. "Try it free:" or "Jetzt kostenlos testen".');
    var lost = 0, max = 0;
    R.forEach(function (r) { if (r.na) return; max += r.pts; if (!r.ok) lost += r.pts; });
    var score = max ? Math.round(100 * (max - lost) / max) : 0;
    var fails = R.filter(function (r) { return !r.na && !r.ok; }).sort(function (a, b) { return b.pts - a.pts; });
    var notes = fails.map(function (r) { return '✗ ' + r.id + ' ' + r.name + ': ' + r.fix; });
    R.forEach(function (r) { if (r.na) notes.push('– ' + r.id + ' ' + r.name + ': not applicable'); else if (r.ok) notes.push('✓ ' + r.id + ' ' + r.name); });
    var nApp = R.filter(function (r) { return !r.na; }).length;
    if (!fails.length) notes.unshift('All ' + nApp + ' checks that apply passed (of 18). Ready to publish.');
    return { score: Math.max(0, Math.min(100, score)), notes: notes, rules: R, fails: fails, top3: fails.slice(0, 3), lang: lang, platform: pk };
  }

const BEACON_LINK = "https://werkbank-tools.github.io/suite.html?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger#beacon";
export function beaconPreflight(a = {}) {
  const text = String(a.text || "").trim();
  if (!text) throw new Error("text is required");
  const platform = ["x", "instagram", "linkedin", "facebook"].includes(String(a.platform || "x").toLowerCase()) ? String(a.platform || "x").toLowerCase() : "x";
  const alt = String(a.alt || "");
  const r = scoreDraftLocal(text, { platform, lang: a.language === "de" || a.language === "en" ? a.language : "auto", keyword: a.keyword, alt, hasImage: Boolean(a.has_image || alt), quotesChecked: Boolean(a.quotes_checked) });
  const applicable = r.rules.filter((x) => !x.na);
  return {
    score: r.score,
    platform: r.platform,
    detected_language: r.lang,
    checks_applicable: applicable.length,
    checks_passed: applicable.filter((x) => x.ok).length,
    ready_to_publish: r.fails.length === 0,
    top_fixes: r.top3.map((x) => ({ rule: x.id, name: x.name, points: x.pts, fix: x.fix })),
    rules: r.rules.map((x) => ({ rule: x.id, name: x.name, status: x.na ? "not_applicable" : x.ok ? "pass" : "fail", points: x.pts, fix: x.ok || x.na ? undefined : x.fix })),
    note: "Rule-based writing check, not a guarantee of reach. Runs locally; nothing is stored or sent.",
    human_tool: BEACON_LINK
  };
}

// ─── Exported MCP Tool Registry (21 tools) ───────────────────────────────────
// ─── v0.5.0: four new free tools (Dec 8, 2026). Every figure cites an official source. ───
const PAGE_MJ = "de/werkzeuge/minijob-mindestlohn-check-2027.html";
const PAGE_KA = "de/werkzeuge/kassen-meldung-146a-helfer.html";
const PAGE_EP = "de/werkzeuge/epa-praxis-checkliste.html";
const PAGE_IR = "us/tools/irs-iris-1099-prep.html";
const pick = (lang, en, de) => (lang === "de" ? de : en);

// Minijob: MiLoV5 § 1 (13.90 / 14.60 EUR), § 8 (1a) SGB IV (minimum wage × 130 ÷ 3, rounded up), § 8 (1b), § 20 (2) SGB IV.
const MJ_YEARS = { 2026: { mw: 13.9, lim: 603 }, 2027: { mw: 14.6, lim: 633 } };
const MJ_SOURCES = ["MiLoV5 § 1: https://www.gesetze-im-internet.de/milov5/BJNR10C0A0025.html", "§ 8 SGB IV: https://www.gesetze-im-internet.de/sgb_4/__8.html", "§ 20 SGB IV: https://www.gesetze-im-internet.de/sgb_4/__20.html", "Minijob-Zentrale: https://magazin.minijob-zentrale.de/minijob-grenze-2027/", "Minijob-Zentrale, 25.11.2026 (Pauschalbeitrag KV 17,5 % ab 01.01.2027): https://magazin.minijob-zentrale.de/minijob-pauschalbeitrag-zur-krankenversicherung-2027/"];
export function minijobMindestlohnCheck(a = {}) {
  const lang = a.language === "en" ? "en" : "de";
  const year = String(a.year || "2027") === "2026" ? 2026 : 2027;
  const y = MJ_YEARS[year];
  const w = numDE(a.hourly_wage_eur), h = numDE(a.hours);
  const hm = a.hours_per === "week" ? (h * 13) / 3 : h;
  const pay = r2(w * hm);
  const annual = a.planned_annual_eur != null && a.planned_annual_eur !== "" ? numDE(a.planned_annual_eur) : r2(pay * 12);
  const status = pay <= y.lim && annual <= y.lim * 12 ? "minijob" : pay <= 2000 ? "uebergangsbereich" : "regular";
  const statusLabel = pick(lang,
    { minijob: "Minijob", uebergangsbereich: "transition zone (Midijob)", regular: "regular employment" }[status],
    { minijob: "Minijob (geringfügige Beschäftigung)", uebergangsbereich: "Übergangsbereich (Midijob)", regular: "reguläre sozialversicherungspflichtige Beschäftigung" }[status]);
  return {
    year, minimum_wage_eur: y.mw, limit_month_eur: y.lim, limit_year_eur: y.lim * 12, max_in_exception_month_eur: y.lim * 2,
    hourly_wage_eur: w, monthly_hours: r2(hm), monthly_pay_eur: pay, annual_pay_eur: r2(annual),
    meets_minimum_wage: w >= y.mw, shortfall_per_hour_eur: r2(Math.max(0, y.mw - w)),
    max_hours_per_month: w > 0 ? Math.floor((y.lim / w) * 10) / 10 : null,
    status,
    status_label: statusLabel,
    summary: pick(lang,
      `${year}: minimum wage ${y.mw.toFixed(2)} EUR/h (${w >= y.mw ? "met" : "NOT met"}); pay ${pay.toFixed(2)} EUR/month vs. limit ${y.lim} EUR; status: ${statusLabel}.`,
      `${year}: Mindestlohn ${eurDE(y.mw)}/Std. (${w >= y.mw ? "erreicht" : "NICHT erreicht"}); Verdienst ${eurDE(pay)}/Monat bei Grenze ${eurDE(y.lim)}; Einordnung: ${statusLabel}.`),
    exception_rule: pick(lang, "Unforeseeable overrun allowed in up to 2 calendar months within 12 months, up to 2 × the limit (§ 8 (1b) SGB IV).", "Unvorhersehbares Überschreiten in bis zu 2 Kalendermonaten innerhalb von 12 Monaten bis zum Doppelten der Grenze zulässig (§ 8 Abs. 1b SGB IV)."),
    employer_contributions: year === 2027 ? {
      commercial_minijob_kv_flat_rate_percent: 17.5,
      commercial_minijob_kv_flat_rate_until_2026_percent: 13,
      household_minijob_kv_flat_rate_percent: 5,
      effective: "2027-01-01",
      other_contribution_changes: "pending",
      as_of: "2026-12-08",
      text: pick(lang,
        "The employer's flat-rate health insurance contribution (Pauschalbeitrag KV) for commercial Minijobs rises from 13% to 17.5% on 2027-01-01; for private households it stays at 5%. Further changes to contributions are still in the legislative process (pending, as of 2026-12-08). Source: Minijob-Zentrale.",
        "Der Pauschalbeitrag zur Krankenversicherung für gewerbliche Minijobs steigt zum 01.01.2027 von 13 % auf 17,5 %; im Privathaushalt bleibt er bei 5 %. Weitere Änderungen bei den Abgaben sind noch im Gesetzgebungsverfahren (offen, Stand 08.12.2026). Quelle: Minijob-Zentrale.")
    } : null,
    sources: MJ_SOURCES,
    note: pick(lang, "General information, not legal advice. Exceptions to the minimum wage: § 22 MiLoG.", "Allgemeine Information, keine Rechtsberatung. Ausnahmen vom Mindestlohn: § 22 MiLoG."),
    human_tool: link(PAGE_MJ, "lang=" + lang)
  };
}

// § 146a (4) AO: one month after purchase/retirement; systems bought before 1 Jul 2025 due 31 Jul 2025 (BMF 28.06.2024).
const KA_ART = ["Computergestützte/PC-Kassensysteme", "Tablet-/App-Kassen-Systeme", "Elektronische Registrierkassen", "Taxameter", "Wegstreckenzähler"];
const KA_BAU = ["keine Angabe", "SD-Karte", "USB-Stick", "Cloud"];
function kaPlusMonth(iso) {
  const [Y, M, D] = String(iso).split("-").map(Number);
  let y = Y, m = M + 1; if (m > 12) { m = 1; y++; }
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const dt = new Date(Date.UTC(y, m - 1, Math.min(D, last)));
  if (dt.getUTCDay() === 6) dt.setUTCDate(dt.getUTCDate() + 2); else if (dt.getUTCDay() === 0) dt.setUTCDate(dt.getUTCDate() + 1);
  return dt.toISOString().slice(0, 10);
}
export function kassen146aMeldung(a = {}) {
  const lang = a.language === "en" ? "en" : "de";
  const systems = Array.isArray(a.systems) ? a.systems : [];
  const out = systems.map((s, i) => {
    const issues = [], deadlines = [];
    const tse = String(s.tse_serial || "").replace(/\s/g, "");
    if (tse && !/^[0-9A-Fa-f]{64}$/.test(tse)) issues.push(pick(lang, "TSE serial must be 64 hex characters (0-9, A-F).", "TSE-Seriennummer muss 64 Hex-Zeichen haben (0-9, A-F)."));
    if (s.bsi_certification_id && !/^\d{4}-\d{4}$/.test(String(s.bsi_certification_id).trim())) issues.push(pick(lang, "BSI certification ID format NNNN-YYYY.", "BSI-Zertifizierungs-ID im Format NNNN-YYYY."));
    const p = s.purchase_date, r = s.retirement_date;
    if (!p) issues.push(pick(lang, "Purchase date missing.", "Anschaffungsdatum fehlt."));
    else if (p < "2025-07-01") {
      if (r && r < "2025-07-01" && !s.already_reported) deadlines.push(pick(lang, "Retired before 1 Jul 2025 and never reported: no notification needed.", "Vor dem 01.07.2025 außer Betrieb und nie gemeldet: keine Mitteilung nötig."));
      else deadlines.push(pick(lang, "Initial notification was due by 2025-07-31" + (s.already_reported ? " (reported)." : " (overdue if not yet reported)."), "Erstmitteilung war bis 31.07.2025 fällig" + (s.already_reported ? " (gemeldet)." : " (überfällig, falls noch nicht gemeldet).")));
    } else deadlines.push(pick(lang, "Report purchase by " + kaPlusMonth(p) + ".", "Anschaffung melden bis " + dfmtDE(kaPlusMonth(p)) + "."));
    if (r && !(p && p < "2025-07-01" && r < "2025-07-01" && !s.already_reported)) deadlines.push(pick(lang, "Report retirement by " + kaPlusMonth(r) + " (list all other systems of the location again).", "Außerbetriebnahme melden bis " + dfmtDE(kaPlusMonth(r)) + " (alle übrigen Systeme erneut aufführen)."));
    return {
      system: i + 1,
      elster_fields: {
        "Art des elektronischen Aufzeichnungssystems": KA_ART[+s.type_index || 0], "Software des elektronischen Aufzeichnungssystems": s.software || "", "Software-Version": s.software_version || "",
        "Seriennummer des elektronischen Aufzeichnungssystems": s.serial_number || "", "Hersteller": s.manufacturer || "", "Modell": s.model || "",
        "Anschaffung": dfmtDE(p), "Inbetriebnahme": dfmtDE(s.first_use_date), "Außerbetriebnahme": dfmtDE(r), "Grund der Außerbetriebnahme": s.retirement_reason || "",
        "Seriennummer der TSE": tse.toUpperCase(), "BSI-Zertifizierungs-ID": String(s.bsi_certification_id || "").trim(), "Inbetriebnahme / Aktivierung der TSE": dfmtDE(s.tse_activation_date), "Art / Bauform der TSE": KA_BAU[s.tse_form_index == null ? 1 : +s.tse_form_index] || KA_BAU[1]
      },
      deadlines, issues
    };
  });
  return {
    form: "Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Absatz 4 AO)", location: a.location_name || "", tax_number: a.tax_number || "",
    "Anzahl der zugeordneten elektronischen Aufzeichnungssysteme": systems.filter((s) => !s.retirement_date).length,
    systems: out,
    rules: pick(lang, "One notification per location listing all its systems (Bruttomethode). Deadline one month after purchase or retirement (§ 146a (4) AO); weekend moves to Monday, public holidays also move it (§ 108 (3) AO, not calculated). Submit only via ELSTER or ERiC.", "Eine Mitteilung je Betriebsstätte mit allen Systemen (Bruttomethode). Frist ein Monat nach Anschaffung oder Außerbetriebnahme (§ 146a Abs. 4 AO); Wochenende verschiebt auf Montag, auch Feiertage (§ 108 Abs. 3 AO, nicht berechnet). Übermittlung nur über ELSTER oder ERiC."),
    sources: ["§ 146a AO: https://www.gesetze-im-internet.de/ao_1977/__146a.html", "BMF 28.06.2024: https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Weitere_Steuerthemen/Abgabenordnung/2024-06-28-mitteilungsverpflichtung-nach-AO.html", "ELSTER: https://www.elster.de/eportal/formulare-leistungen/alleformulare/aufzeichnung146a"],
    note: pick(lang, "General information, not tax advice. This tool submits nothing.", "Allgemeine Information, keine Steuerberatung. Das Tool übermittelt nichts."),
    human_tool: link(PAGE_KA, "lang=" + lang)
  };
}

// ePA duties for practices: § 347, § 353, § 341 (6) SGB V; gematik; BMG; KBV.
const EP_ITEMS = [
  ["tech1", "ePA module in the practice software (PVS) installed and active", "ePA-Modul im PVS installiert und aktiv", "gematik; BMG"],
  ["tech2", "Proof of ePA components given to the KV/KZV (else 1% fee cut)", "Ausstattungsnachweis an KV/KZV erbracht (sonst 1 % Kürzung)", "§ 341 Abs. 6 SGB V"],
  ["acc1", "Team knows: eGK gives 90 days of access by default", "Team weiß: eGK gibt standardmäßig 90 Tage Zugriff", "BMG; gematik"],
  ["acc2", "Objections checked before upload", "Widersprüche vor dem Hochladen geprüft", "§ 353 SGB V; § 347 Abs. 1 S. 2 Nr. 2 SGB V"],
  ["fill1", "Lab results uploaded", "Laborbefunde eingestellt", "§ 347 Abs. 2 Nr. 1 SGB V"],
  ["fill2", "Imaging reports uploaded", "Befundberichte bildgebende Diagnostik eingestellt", "§ 347 Abs. 2 Nr. 2 SGB V"],
  ["fill3", "Procedure reports uploaded", "Befundberichte aus Maßnahmen eingestellt", "§ 347 Abs. 2 Nr. 3 SGB V"],
  ["fill4", "Electronic doctor's letters uploaded", "eArztbriefe eingestellt", "§ 347 Abs. 2 Nr. 4 SGB V"],
  ["info1", "Patients told which data are stored", "Patienten informiert, welche Daten eingestellt werden", "§ 347 Abs. 3 S. 2 SGB V"],
  ["info2", "Objections recorded in the documentation", "Widersprüche in der Dokumentation protokolliert", "§ 347 Abs. 3 S. 3 SGB V"],
  ["sens1", "Right to object explained before sensitive data (STI, mental illness, abortion)", "Hinweis auf Widerspruchsrecht vor sensiblen Daten (STI, psychische Erkrankungen, Schwangerschaftsabbruch)", "§ 347 Abs. 1 S. 4-5 SGB V"],
  ["sens2", "Genetic results only with explicit written/electronic consent", "Genetische Befunde nur mit ausdrücklicher schriftlicher/elektronischer Einwilligung", "§ 347 Abs. 1 S. 3 SGB V; § 353 Abs. 3 SGB V"]
];
export function epaPraxisCheckliste(a = {}) {
  const lang = a.language === "en" ? "en" : "de";
  const done = new Set(Array.isArray(a.done) ? a.done : []);
  const open = EP_ITEMS.filter((x) => !done.has(x[0])).map((x) => ({ id: x[0], item: lang === "en" ? x[1] : x[2], legal_basis: x[3] }));
  return {
    done: EP_ITEMS.length - open.length, total: EP_ITEMS.length, open,
    key_dates: pick(lang, "Mandatory use and filling since 2025-10-01 (BMG). Medication plan expected nationwide from 2027-01-01 per gematik timeline (KBV). EBM pay for ePA filling ends 2026-12-31 (KBV).", "Nutzungs- und Befüllungspflicht seit 01.10.2025 (BMG). Medikationsplan laut gematik-Zeitplan voraussichtlich ab 01.01.2027 (KBV). EBM-Vergütung der Befüllung endet 31.12.2026 (KBV)."),
    private_only: a.patients === "pkv" ? pick(lang, "§ 347 SGB V applies to statutory (contract) care; for private patients ePA access is on request only (gematik).", "§ 347 SGB V gilt für die vertragsärztliche Versorgung; bei Privatversicherten Zugriff nur auf Anfrage (gematik).") : undefined,
    sources: ["gematik: https://www.gematik.de/anwendungen/epa-fuer-alle/praxen", "BMG: https://www.bundesgesundheitsministerium.de/themen/digitalisierung/elektronische-patientenakte/epa-fuer-alle.html", "§ 347 SGB V: https://www.gesetze-im-internet.de/sgb_5/__347.html", "KBV: https://www.kbv.de/html/epa.php"],
    note: pick(lang, "General information, not legal advice.", "Allgemeine Information, keine Rechtsberatung."),
    human_tool: link(PAGE_EP, "lang=" + lang)
  };
}

// IRS IRIS 1099 prep, tax year 2026: Instructions for Forms 1099-MISC and 1099-NEC (Rev. 12/2026).
export function irsIris1099Prep(a = {}) {
  const payees = Array.isArray(a.payees) ? a.payees : [];
  let nNec = 0, nMisc = 0;
  const rows = payees.map((p, i) => {
    const corp = !!p.is_corporation, why = [], warn = [];
    let nec = false, misc = false;
    const v = (k) => numUS(p[k]);
    if (v("nec_box4_withheld_usd") > 0) { nec = true; why.push("NEC box 4 backup withholding: file regardless of amount"); }
    if (v("nec_box1a_usd") >= 2000) { if (corp && !p.legal_services) warn.push("Box 1a payments to corporations are generally not reportable, except attorney fees."); else { nec = true; why.push("NEC box 1a >= $2,000"); } }
    const m = (k, th, lab, corpOk) => { const x = v(k); if (x <= 0) return; if (corp && !corpOk) { warn.push(lab + ": payments to corporations generally not reportable."); return; } if (x >= th) { misc = true; why.push(lab + " >= $" + th.toLocaleString("en-US")); } };
    m("misc_box1_rents_usd", 2000, "MISC box 1", false); m("misc_box2_royalties_usd", 10, "MISC box 2", false); m("misc_box3_other_usd", 2000, "MISC box 3", false); m("misc_box6_medical_usd", 2000, "MISC box 6", true); m("misc_box10_attorney_gross_usd", 600, "MISC box 10", true);
    if (v("misc_box4_withheld_usd") > 0) { misc = true; why.push("MISC box 4 backup withholding: file regardless of amount"); }
    if (!nec && !misc) why.push(corp
      ? "No 1099 for this payee based on the amounts given: corporations are generally not reportable (exceptions: attorney fees, medical payments) and no backup withholding was entered."
      : "No 1099 for this payee based on the amounts given: below the 2026 thresholds (NEC box 1a $2,000; MISC rents and other income $2,000, royalties $10, medical $2,000, attorney $600) and no backup withholding.");
    if (nec) nNec++; if (misc) nMisc++;
    return { payee: p.label || "Payee " + (i + 1), forms: [nec ? "1099-NEC" : null, misc ? "1099-MISC" : null].filter(Boolean), why, warnings: warn };
  });
  const total = nNec + nMisc + Math.max(0, Math.floor(numUS(a.other_information_returns)));
  return {
    tax_year: 2026, payees: rows, forms_1099_nec: nNec, forms_1099_misc: nMisc, total_information_returns: total,
    e_file_required: total >= 10,
    due_dates_2027: { "1099-NEC to IRS and recipients": "Mon, Feb 1, 2027", "1099-MISC to recipients": "Mon, Feb 1, 2027", "1099-MISC to recipients (boxes 8, 10)": "Tue, Feb 16, 2027", "1099-MISC to IRS, e-filed": "Wed, Mar 31, 2027", "1099-MISC to IRS, paper": "Mon, Mar 1, 2027" },
    iris_checklist: ["IRIS Transmitter Control Code (TCC)", "Payer name, TIN, separate address fields", "Recipient name, TIN from Form W-9, street/city/state/ZIP", "Use the IRIS CSV template from the Taxpayer Portal (Upload CSV with Form Data, FAQ #8)", "Download and send payee copies by the deadline"],
    sources: ["https://www.irs.gov/instructions/i1099mec", "https://www.irs.gov/filing/e-file-information-returns-with-iris", "https://www.irs.gov/businesses/small-businesses-self-employed/a-guide-to-information-returns"],
    note: "Not tax advice; file via IRS IRIS. Do not pass SSNs or EINs to this tool.",
    human_tool: link(PAGE_IR)
  };
}

export const TOOLS = [
  {
    name: "helm_reply",
    title: "Helm: Business email reply template (DE & EN)",
    description: "Write a short, polite German or English business email reply (cancel, reschedule, politely decline, follow up, confirm; Sie/du or formal/casual). Free, deterministic, nothing stored.",
    inputSchema: { type: "object", properties: { intent: { type: "string", enum: Object.keys(SC_DE) }, language: { type: "string", enum: ["de", "en"], default: "de" }, formality: { type: "string", enum: ["sie", "du", "formal", "casual"], default: "sie" }, recipient_name: { type: "string" }, sender_name: { type: "string" }, topic: { type: "string" }, alternative: { type: "string" }, reason: { type: "string" } }, required: ["intent"] },
    run: inboxchefReply
  },
  {
    name: "eigenbeleg_build",
    title: "BelegBote: Eigenbeleg (German substitute receipt)",
    description: "Create a German Eigenbeleg (Ersatzbeleg) when a receipt was lost, unreadable, or unavailable. Returns required fields, missing-field check, and printable text. No tax advice.",
    inputSchema: { type: "object", properties: { date: { type: "string" }, amount_gross: { type: ["number", "string"] }, payee: { type: "string" }, payment_method: { type: "string", enum: PAY }, reason: { type: "string", enum: WHY }, purpose: { type: "string" }, issuer: { type: "string" } }, required: ["date", "amount_gross", "payee", "purpose"] },
    run: eigenbelegBuild
  },
  {
    name: "missing_receipts_checklist",
    title: "BelegBote: monthly missing-receipts check",
    description: "German monthly checklist to ensure every bank debit has a receipt before sending documents to the Steuerbüro.",
    inputSchema: { type: "object", properties: {} },
    run: missingReceiptsChecklist
  },
  {
    name: "erechnung_2027_check",
    title: "BelegBote: German E-Rechnung 2027 mandate & EN 16931 validator",
    description: "Check whether a German B2B business must send or receive e-invoices (XRechnung 3.0 / ZUGFeRD 2.x, EN 16931) under the Jan 1, 2027 (>800k EUR) and Jan 1, 2028 mandates, and optionally validate mandatory EN 16931 Business Terms (BT-1..BT-44).",
    inputSchema: { type: "object", properties: { prior_year_turnover_eur: { type: ["number", "string"], description: "Prior-year turnover in EUR" }, b2b: { type: "boolean", default: true }, kleinunternehmer_19: { type: "boolean", default: false }, invoice_amount_gross_eur: { type: ["number", "string"] }, public_sector_buyer: { type: "boolean", default: false }, invoice_fields: { type: "object", properties: { invoice_number: { type: "string" }, issue_date: { type: "string" }, type_code: { type: "string" }, currency: { type: "string" }, seller_name: { type: "string" }, seller_tax_id: { type: "string" }, seller_email: { type: "string" }, buyer_name: { type: "string" }, buyer_reference: { type: "string" } } } }, required: ["prior_year_turnover_eur"] },
    run: erechnung2027Check
  },
  {
    name: "bewirtungsbeleg_build",
    title: "BelegBote: German Bewirtungsbeleg (70/30 meal receipt)",
    description: "Build a German business-meal receipt (Bewirtungsbeleg) with exact 70% deductible / 30% non-deductible tax split (§ 4 Abs. 5 Nr. 2 EStG), 100% Vorsteuer note, missing-field check, and printable text.",
    inputSchema: { type: "object", properties: { date: { type: "string" }, restaurant: { type: "string" }, attendees: { type: ["array", "string"] }, host: { type: "string" }, occasion: { type: "string" }, amount_gross_eur: { type: ["number", "string"] }, amount_net_eur: { type: ["number", "string"] }, vat_percent: { type: "number", enum: [7, 19], default: 19, description: "VAT rate on the bill: 7 for food in restaurants since 2026-01-01, 19 for drinks (and before 2026). Mixed bills: use the amounts from the restaurant receipt." }, tip_eur: { type: ["number", "string"] } }, required: ["date", "restaurant", "occasion"] },
    run: bewirtungsbelegBuild
  },
  {
    name: "nec_1099_check",
    title: "W9 Wrangler: 2026 1099-NEC checker (US)",
    description: "Check which IRS form a US contractor payment likely needs for 2026: Form 1099-NEC (services, attorneys) or Form 1099-MISC box 6 (medical and health care payments, even to corporations). $2,000 threshold; NEC due Feb 1, 2027. General info, not tax advice. Never pass SSNs/EINs.",
    inputSchema: { type: "object", properties: { amount_usd: { type: ["number", "string"] }, payment_method: { type: "string", enum: ["direct", "card"], default: "direct" }, payee_type: { type: "string", enum: ["ind", "part", "corp"], default: "ind" }, paid_for: { type: "string", enum: ["svc", "legal", "med", "goods"], default: "svc" }, in_course_of_business: { type: "boolean", default: true } }, required: ["amount_usd"] },
    run: nec1099Check
  },
  {
    name: "nec_1099_batch_check",
    title: "W9 Wrangler: Batch 2026 1099-NEC screener & IRS 2027 penalty calculator",
    description: "Screen a list of US contractors in one call for 2026 Form 1099-NEC (or 1099-MISC for medical payments) filing ($2,000 threshold, NEC due Feb 1, 2027), 10+ e-file rule, 24% backup withholding for missing W-9s, and IRS 2027 late-filing penalty tiers ($60/$130/$340/$690). Never pass SSNs/EINs.",
    inputSchema: { type: "object", properties: { contractors: { type: "array", items: { type: "object", properties: { label: { type: "string" }, amount_usd: { type: ["number", "string"] }, payment_method: { type: "string", enum: ["direct", "card"] }, payee_type: { type: "string", enum: ["ind", "part", "corp"] }, paid_for: { type: "string", enum: ["svc", "legal", "med", "goods"] }, in_course_of_business: { type: "boolean" }, missing_w9: { type: "boolean" } }, required: ["amount_usd"] } } }, required: ["contractors"] },
    run: nec1099BatchCheck
  },
  {
    name: "w9_request_email",
    title: "W9 Wrangler: W-9 request email (US)",
    description: "Generate a polite W-9 request email with the official IRS fw9.pdf link and a reminder not to send SSNs/EINs as plain email attachments.",
    inputSchema: { type: "object", properties: { business_name: { type: "string" }, contractor_first_name: { type: "string" }, reply_by: { type: "string" } } },
    run: w9RequestEmail
  },
  {
    name: "food_cost_calc",
    title: "PrepPilot: food cost & portion calculator (DE)",
    description: "Calculate cost per portion (Wareneinsatz), net weight, food-cost %, optional target gross price, and LMIV allergens for German meal-prep/catering recipes.",
    inputSchema: { type: "object", properties: { dish_name: { type: "string" }, portions: { type: "number", default: 10 }, selling_price_gross_eur: { type: ["number", "string"] }, vat_percent: { type: "number", enum: [7, 19], default: 7 }, target_food_cost_percent: { type: ["number", "string"] }, ingredients: { type: "array", items: { type: "object", properties: { name: { type: "string" }, grams: { type: ["number", "string"] }, price_per_kg_eur: { type: ["number", "string"] }, allergens: { type: "array", items: { type: ["string", "number"] } } }, required: ["name", "grams", "price_per_kg_eur"] } } }, required: ["ingredients"] },
    run: foodCostCalc
  },
  {
    name: "allergen_label_text",
    title: "PrepPilot: LMIV allergen label text (DE)",
    description: "Build a German LMIV ingredient list sorted by weight descending with allergens highlighted, Enthält summary, net weight, use-by date, and storage note.",
    inputSchema: { type: "object", properties: { dish_name: { type: "string" }, portions: { type: "number", default: 10 }, use_by_date: { type: "string" }, storage: { type: "string" }, maker: { type: "string" }, ingredients: { type: "array", items: { type: "object", properties: { name: { type: "string" }, grams: { type: ["number", "string"] }, allergens: { type: "array", items: { type: ["string", "number"] } } }, required: ["name", "grams"] } } }, required: ["ingredients"] },
    run: allergenLabelText
  },
  {
    name: "kfz_kva_build",
    title: "WerkstattOS: Kfz-Kostenvoranschlag builder (DE)",
    description: "Build a German car-workshop cost estimate (KVA) with 19% VAT or Kleinunternehmer (§ 19 UStG), 6 job presets or custom items, and WhatsApp approval text.",
    inputSchema: { type: "object", properties: { workshop_name: { type: "string" }, workshop_address: { type: "string" }, workshop_contact: { type: "string" }, customer_name: { type: "string" }, vehicle: { type: "string" }, license_plate: { type: "string" }, vin: { type: "string" }, mileage_km: { type: ["number", "string"] }, kva_number: { type: "string" }, date: { type: "string" }, valid_until: { type: "string" }, binding_type: { type: "string", enum: ["unverbindlich", "verbindlich"] }, kleinunternehmer_19: { type: "boolean" }, customer_note: { type: "string" }, preset: { type: "string", enum: Object.keys(KVA_PRESETS) }, items: { type: "array", items: { type: "object", properties: { kind: { type: "string", enum: ["Teil", "Arbeit"] }, desc: { type: "string" }, qty: { type: ["number", "string"] }, unit: { type: "string" }, unit_price_net_eur: { type: ["number", "string"] } }, required: ["desc", "qty", "unit_price_net_eur"] } } } },
    run: kfzKvaBuild
  },
  {
    name: "kleinunternehmer_check",
    title: "WerkstattOS: German § 19 UStG Kleinunternehmer 2025/2026 checker",
    description: "Check German Kleinunternehmer eligibility under the reformed § 19 UStG thresholds (25,000 EUR net prior year / 100,000 EUR net current year, plus founding-year rule) and calculate remaining net headroom.",
    inputSchema: { type: "object", properties: { prior_year_net_eur: { type: ["number", "string"], description: "Prior calendar year net turnover in EUR" }, current_year_net_eur: { type: ["number", "string"], description: "Current year net turnover so far in EUR" }, founded_this_year: { type: "boolean", default: false } }, required: ["current_year_net_eur"] },
    run: kleinunternehmerCheck
  },
  {
    name: "goae_kuerzung_check",
    title: "AbrechnungsLotse: GOÄ-Kürzung checklist (DE)",
    description: "Return an ordered German GOÄ-Kürzung checklist and patient cover letter block by reason (faktor, analog, ausschluss, notwendig, form, tarif). No patient data, no legal advice.",
    inputSchema: { type: "object", properties: { reason: { type: "string", enum: Object.keys(GOAE_CATS), default: "faktor" } }, required: ["reason"] },
    run: goaeKuerzungCheck
  },
  {
    name: "goae_faktor_rechner",
    title: "AbrechnungsLotse: GOÄ-Schwellenwert & Faktor calculator (DE)",
    description: "Calculate exact German GOÄ fee (Punktzahl × 5.82873 Cent × Faktor) across personal (2.3/3.5), technical A/E/O (1.8/2.5), and lab M (1.15/1.3) tiers and flag § 12 Abs. 3 / § 2 GOÄ requirements (no fee agreement for sections A, E, M, O: § 2 Abs. 3 GOÄ). Pure math, no patient data.",
    inputSchema: { type: "object", properties: { punktzahl: { type: ["number", "string"], description: "GOÄ Punktzahl" }, faktor: { type: ["number", "string"], description: "Steigerungsfaktor, e.g. 2.3 or 3.5" }, leistungsart: { type: "string", enum: ["persoenlich", "technisch", "labor"], default: "persoenlich" } }, required: ["punktzahl"] },
    run: goaeFaktorRechner
  },
  {
    name: "bot_handoff_pack",
    title: "Werkbank Bot-Relay: Multi-bot handoff contract builder",
    description: "Package a compact, zero-dilution multi-agent handoff contract (Markdown + trace ID + missing-context warnings) when passing a task from one AI bot (e.g. Claude, Cursor, Codex, Grok) to another without losing constraints, evidence, or approval boundaries.",
    inputSchema: { type: "object", properties: { from_agent: { type: "string" }, to_agent: { type: "string" }, goal: { type: "string" }, done: { type: "array", items: { type: "string" } }, open_items: { type: "array", items: { type: "string" } }, constraints: { type: "array", items: { type: "string" } }, forbidden_actions: { type: "array", items: { type: "string" } }, evidence_urls: { type: "array", items: { type: "string" } }, stop_condition: { type: "string" } }, required: ["goal"] },
    run: botHandoffPack
  },
  {
    name: "bot_gate_check",
    title: "Werkbank Bot-Relay: Multi-bot action approval gate",
    description: "Deterministic safety gate for autonomous or multi-bot workflows. Evaluates a proposed action (publish, send_email, post_social, git_push, spend_money, delete_data, read_only) and returns ALLOW, HOLD_FOR_HUMAN, or BLOCK with explicit reasons.",
    inputSchema: { type: "object", properties: { action_type: { type: "string", enum: ["read_only", "publish", "send_email", "post_social", "git_push", "spend_money", "delete_data"] }, action_summary: { type: "string" }, reversible: { type: "boolean", default: true }, touches_external_users: { type: "boolean", default: false }, has_human_approval: { type: "boolean", default: false }, contains_pii: { type: "boolean", default: false } }, required: ["action_type"] },
    run: botGateCheck
  },
  {
    name: "beacon_preflight",
    title: "Beacon: social post preflight (18 checks, score 0-100)",
    description: "Score a draft social post (X, Instagram, LinkedIn, Facebook; English or German) 0-100 with 18 deterministic checks R1-R18: length, hook, link and UTM, hashtags, alt text, keyword, engagement bait, AI-slop words, quotes, proof number, hype claims, readability, emoji, one language, shouting, call to action. Returns the biggest fixes first. Free, offline, nothing stored.",
    inputSchema: { type: "object", properties: { text: { type: "string", description: "The draft post text" }, platform: { type: "string", enum: ["x", "instagram", "linkedin", "facebook"], default: "x" }, language: { type: "string", enum: ["auto", "en", "de"], default: "auto" }, keyword: { type: "string", description: "Optional keyword that should appear (first 2 lines on Instagram)" }, alt: { type: "string", description: "Optional image alt text (60-250 chars)" }, has_image: { type: "boolean" }, quotes_checked: { type: "boolean", description: "Set true if any quoted words were verified word for word" } }, required: ["text"] },
    run: beaconPreflight
  },
  {
    name: "minijob_mindestlohn_check",
    title: "Werkbank: Minijob & minimum wage check 2026/2027 (DE)",
    description: "Check a German Minijob against the minimum wage (MiLoV5: 13.90 EUR in 2026, 14.60 EUR in 2027) and the Minijob earnings limit (603 / 633 EUR per month, § 8 SGB IV), with max hours, yearly limit, transition zone and the 2-month exception rule. Official sources cited.",
    inputSchema: { type: "object", properties: { year: { type: "string", enum: ["2026", "2027"], default: "2027" }, hourly_wage_eur: { type: ["number", "string"] }, hours: { type: ["number", "string"] }, hours_per: { type: "string", enum: ["month", "week"], default: "month" }, planned_annual_eur: { type: ["number", "string"] }, language: { type: "string", enum: ["de", "en"], default: "de" } }, required: ["hourly_wage_eur", "hours"] },
    run: minijobMindestlohnCheck
  },
  {
    name: "kassen_146a_meldung",
    title: "Werkbank: § 146a AO cash register (TSE) notification helper (DE)",
    description: "Prepare the German § 146a (4) AO notification of electronic cash registers and TSEs for the ELSTER form: deadlines (one month after purchase or retirement; systems bought before 1 Jul 2025 were due 31 Jul 2025), TSE serial and BSI ID checks, and the ELSTER field names filled in. Submits nothing.",
    inputSchema: { type: "object", properties: { tax_number: { type: "string" }, location_name: { type: "string" }, language: { type: "string", enum: ["de", "en"], default: "de" }, systems: { type: "array", items: { type: "object", properties: { type_index: { type: "integer", minimum: 0, maximum: 4 }, software: { type: "string" }, software_version: { type: "string" }, serial_number: { type: "string" }, manufacturer: { type: "string" }, model: { type: "string" }, purchase_date: { type: "string", description: "YYYY-MM-DD" }, first_use_date: { type: "string" }, retirement_date: { type: "string" }, retirement_reason: { type: "string" }, tse_serial: { type: "string" }, bsi_certification_id: { type: "string" }, tse_activation_date: { type: "string" }, tse_form_index: { type: "integer", minimum: 0, maximum: 3 }, already_reported: { type: "boolean" } } } } }, required: ["systems"] },
    run: kassen146aMeldung
  },
  {
    name: "epa_praxis_checkliste",
    title: "Werkbank: ePA duties checklist for German practices (DE)",
    description: "Return open items of the German electronic patient record (ePA) duties for medical practices since 1 Oct 2025, each with its legal basis (§ 347, § 353, § 341 (6) SGB V; gematik; BMG; KBV). Pass the ids already done. No patient data.",
    inputSchema: { type: "object", properties: { done: { type: "array", items: { type: "string", enum: ["tech1", "tech2", "acc1", "acc2", "fill1", "fill2", "fill3", "fill4", "info1", "info2", "sens1", "sens2"] } }, patients: { type: "string", enum: ["gkv", "pkv"], default: "gkv" }, language: { type: "string", enum: ["de", "en"], default: "de" } } },
    run: epaPraxisCheckliste
  },
  {
    name: "irs_iris_1099_prep",
    title: "Werkbank: IRS IRIS 1099-NEC/MISC prep, tax year 2026 (US)",
    description: "Decide which payees need Form 1099-NEC or 1099-MISC for 2026 payments ($2,000 NEC box 1a and MISC boxes 1/3/6; $10 royalties; $600 attorney gross proceeds; any backup withholding; corporation exemptions), the 10-return e-file rule, 2027 due dates and an IRIS field checklist. Not tax advice; file via IRS IRIS. Do not pass SSNs or EINs.",
    inputSchema: { type: "object", properties: { other_information_returns: { type: "integer", default: 0 }, payees: { type: "array", items: { type: "object", properties: { label: { type: "string" }, is_corporation: { type: "boolean" }, legal_services: { type: "boolean" }, nec_box1a_usd: { type: ["number", "string"] }, nec_box4_withheld_usd: { type: ["number", "string"] }, misc_box1_rents_usd: { type: ["number", "string"] }, misc_box2_royalties_usd: { type: ["number", "string"] }, misc_box3_other_usd: { type: ["number", "string"] }, misc_box6_medical_usd: { type: ["number", "string"] }, misc_box10_attorney_gross_usd: { type: ["number", "string"] }, misc_box4_withheld_usd: { type: ["number", "string"] } } } } }, required: ["payees"] },
    run: irsIris1099Prep
  }
];

// ─── Annotations and aliases (v0.3.2) ─────────────────────────────────────────
// Every tool is a pure, local calculation: no network, no storage, no side effects.
for (const t of TOOLS) {
  t.annotations = { title: t.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
}
// Old tool names keep working for clients that cached them (not listed in tools/list).
export const TOOL_ALIASES = { inboxchef_reply: "helm_reply" };
export function findTool(name) {
  const n = TOOL_ALIASES[name] || name;
  return TOOLS.find((x) => x.name === n);
}
