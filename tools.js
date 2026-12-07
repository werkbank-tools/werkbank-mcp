// Same logic as the free Werkbank web tools (ported 1:1 from the page scripts).
// Pure functions: no network calls, no accounts, nothing stored.

const BASE = "https://werkbank-tools.github.io/startup-test-pages/";
const UTM = "utm_source=mcp&utm_medium=agent&utm_campaign=handlanger";
const link = (rel, extra = "") => BASE + rel + "?" + (extra ? extra + "&" : "") + UTM;

const PAGE_IC_DE = "de/inboxchef/antwort-vorlagen-generator.html";
const PAGE_IC_US = "us/inboxchef/email-reply-generator.html";
const PAGE_EB = "de/belegbote/eigenbeleg-generator.html";
const PAGE_W9 = "us/w9wrangler/1099-checker-and-w9-request.html";
const PAGE_PP = "de/preppilot/allergen-etikett-food-cost-rechner.html";
const PAGE_KVA = "de/werkstattos/kostenvoranschlag-generator.html";
const PAGE_AL = "de/abrechnungslotse/goae-kuerzung-checkliste.html";

const qDE = (t) => "„" + t + "“";
const dfmtDE = (x) => { const p = String(x || "").split("-"); return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : ""; };
const numDE = (v) => {
  if (typeof v === "number") return isFinite(v) ? v : 0;
  let s = String(v || "").trim().replace(/[€\s]/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
};
const numUS = (v) => { if (typeof v === "number") return isFinite(v) ? v : 0; const n = parseFloat(String(v || "").replace(/[$,\s]/g, "")); return isFinite(n) ? n : 0; };
const eurDE = (n) => (isFinite(n) ? n : 0).toLocaleString("de-DE", { style: "currency", currency: "EUR" });

// ─── 1. InboxChef (DE + EN) ──────────────────────────────────────────────────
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

// ─── 2. BelegBote (DE) ───────────────────────────────────────────────────────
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

// ─── 3. W9 Wrangler (US 2026 1099-NEC + W-9 Email) ──────────────────────────
const W9_NOTE = "General information, not tax advice. Based on the IRS Instructions for Forms 1099-MISC and 1099-NEC (rev. 12/2026). Check the IRS instructions or ask your tax professional. Do not pass SSNs or EINs.";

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

  const due = nextBizDate(YEAR + 1, 0, 31); // Mon, February 1, 2027
  if (svc === "med" && biz === "y" && pay !== "card") form = "1099-MISC (box 6)";
  else if (pay === "card" && biz === "y") form = "1099-K (filed by the payment company)";
  else if (verdict === "Likely yes" || (verdict === "Not yet" && biz === "y" && pay !== "card" && svc !== "goods" && !(payeeType === "corp" && svc === "svc"))) form = "1099-NEC";
  const formLabel = form.startsWith("1099-MISC") ? "Form 1099-MISC" : form.startsWith("1099-K") ? "Form 1099-K (filed by the payment company)" : "Form 1099-NEC";
  const deadlines = form.startsWith("1099-K") || form === "none" ? [
      { what: "Collect W-9s from every contractor", due: "Before you pay them (best practice)" }
    ] : form.startsWith("1099-MISC") ? [
      { what: "Collect W-9s from every contractor", due: "Before you pay them (best practice)" },
      { what: "File Form 1099-MISC with the IRS", due: "February 28 on paper, or March 31 electronically (moved to the next business day when it falls on a weekend). Check the IRS instructions for the recipient-copy date." }
    ] : [
      { what: "Collect W-9s from every contractor", due: "Before you pay them (best practice)" },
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
    if (typeof item === "number" && item >= 0 && item < LMIV_ALLERGENS.length) {
      out.push(LMIV_ALLERGENS[item]);
    } else if (typeof item === "string" && item.trim()) {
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
  const suggestedGross = targetPct > 0 ? Math.round((costPerPortion / (targetPct / 100)) * (1 + vat) * 100) / 100 : null;

  return {
    dish_name: a.dish_name || "Gericht",
    portions,
    total_cost_eur: Math.round(totalCost * 100) / 100,
    cost_per_portion_eur: Math.round(costPerPortion * 100) / 100,
    cost_per_portion_formatted: eurDE(costPerPortion),
    grams_per_portion: gramsPerPortion,
    vat_percent: vatPct,
    selling_price_gross_eur: grossPrice || null,
    selling_price_net_eur: netPrice ? Math.round(netPrice * 100) / 100 : null,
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

// ─── 5. WerkstattOS (DE Kfz-Kostenvoranschlag) ───────────────────────────────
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
  huau: [
    { kind: "Arbeit", desc: "HU-/AU-Check, ohne Mängelbeseitigung (Beispielwert)", qty: 0.8, unit: "Std.", price: 95 }
  ],
  batterie: [
    { kind: "Teil", desc: "Starterbatterie 12 V (Beispielwert)", qty: 1, unit: "Stk.", price: 119 },
    { kind: "Arbeit", desc: "Batterie tauschen und Steuergeräte prüfen (Beispielwert)", qty: 0.4, unit: "Std.", price: 95 }
  ],
  fehler: [
    { kind: "Arbeit", desc: "Fehlerspeicher auslesen und Protokoll (Beispielwert)", qty: 0.3, unit: "Std.", price: 95 }
  ]
};
const KVA_NOTE = "Hinweis: Hilfsmittel ohne Gewähr, keine Rechtsberatung. Der erzeugte Kostenvoranschlag ist ein Entwurf und wird erst nach Ihrer Prüfung und Übersendung verbindlich. Vorlagenpreise sind Beispielwerte, keine Marktpreise, und müssen von der Werkstatt geprüft werden.";

export function kfzKvaBuild(a = {}) {
  let items = Array.isArray(a.items) && a.items.length ? a.items : (a.preset && KVA_PRESETS[a.preset] ? KVA_PRESETS[a.preset] : null);
  if (!items) throw new Error("Provide items[] or preset (" + Object.keys(KVA_PRESETS).join(", ") + ")");

  let net = 0;
  const rows = items.map((r) => {
    const qty = numDE(r.qty ?? 1);
    const price = numDE(r.unit_price_net_eur ?? r.price ?? 0);
    const sum = Math.round(qty * price * 100) / 100;
    net += sum;
    return {
      kind: r.kind === "Arbeit" ? "Arbeit" : "Teil",
      desc: String(r.desc || "—"),
      qty,
      unit: String(r.unit || (r.kind === "Arbeit" ? "Std." : "Stk.")),
      unit_price_net_eur: price,
      line_total_net_eur: sum
    };
  });
  net = Math.round(net * 100) / 100;
  const klein = Boolean(a.kleinunternehmer_19);
  const vat = klein ? 0 : Math.round(net * 0.19 * 100) / 100;
  const gross = Math.round((net + vat) * 100) / 100;

  const today = new Date();
  const iso = (x) => x.toISOString().slice(0, 10);
  const dateStr = dfmtDE(a.date || iso(today));
  const validDefault = new Date(today.getTime() + 14 * 86400000);
  const validStr = dfmtDE(a.valid_until || iso(validDefault));
  const binding = a.binding_type === "verbindlich";
  const typeText = binding
    ? "Verbindlicher Kostenvoranschlag (Festpreis für den beschriebenen Umfang)"
    : "Unverbindlicher Kostenvoranschlag. Sollten sich die Kosten wesentlich erhöhen, informieren wir Sie vorher.";

  const workshop = a.workshop_name || "Ihre Werkstatt";
  const customer = a.customer_name || "Kunde";
  const veh = a.vehicle || "—";
  const plate = a.license_plate || "—";

  const docLines = [
    workshop + (a.workshop_address ? " · " + a.workshop_address : "") + (a.workshop_contact ? " · " + a.workshop_contact : ""),
    "Kostenvoranschlag " + (a.kva_number || "") + " · Datum: " + dateStr + " · Gültig bis: " + validStr,
    "Kunde: " + customer,
    "Fahrzeug: " + veh + " · Kennzeichen: " + plate + (a.vin ? " · FIN: " + a.vin : "") + (a.mileage_km ? " · km-Stand: " + a.mileage_km : ""),
    "",
    ...rows.map((r) => `- [${r.kind}] ${r.desc}: ${r.qty} ${r.unit} × ${eurDE(r.unit_price_net_eur)} = ${eurDE(r.line_total_net_eur)}`),
    "",
    ...(klein
      ? ["Summe: " + eurDE(net), "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.", "Gesamt: " + eurDE(gross)]
      : ["Summe netto: " + eurDE(net), "zzgl. 19 % USt.: " + eurDE(vat), "Gesamt brutto: " + eurDE(gross)]),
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

  return {
    totals: { net_eur: net, vat_eur: vat, gross_eur: gross, kleinunternehmer_19: klein },
    items: rows,
    document_text: docLines.join("\n"),
    whatsapp_text: waText,
    note: KVA_NOTE,
    human_tool: link(PAGE_KVA)
  };
}

// ─── 6. AbrechnungsLotse (DE GOÄ-Kürzung Checkliste) ─────────────────────────
const GOAE_CATS = {
  faktor: {
    title: "Steigerungsfaktor über dem Schwellenwert nicht anerkannt",
    letter_ref: "die Begründung des erhöhten Steigerungsfaktors",
    checks: [
      "Welche Leistungsart? Persönliche Leistungen: Schwellenwert 2,3, Höchstsatz 3,5. Medizinisch-technische Leistungen (Abschnitte A, E, O): 1,8 bzw. 2,5. Labor (Abschnitt M): 1,15 bzw. 1,3.",
      "Liegt für jede Leistung über dem Schwellenwert eine schriftliche Begründung auf der Rechnung vor (§ 12 Abs. 3 GOÄ)?",
      "Ist die Begründung auf die einzelne Leistung und diesen Patienten bezogen, verständlich und nachvollziehbar, statt eines pauschalen Textbausteins?",
      "Nennt sie Kriterien aus § 5 Abs. 2 GOÄ: Schwierigkeit, Zeitaufwand oder Umstände bei der Ausführung?",
      "Liegt der Faktor über dem Höchstsatz? Dann ist eine vor der Leistung getroffene schriftliche Honorarvereinbarung nötig (§ 2 GOÄ).",
      "Ist die Begründung in der Dokumentation nachvollziehbar, falls eine nähere Erläuterung verlangt wird?"
    ]
  },
  analog: {
    title: "Analogbewertung beanstandet",
    letter_ref: "die analoge Bewertung",
    checks: [
      "Ist die Leistung wirklich nicht im Gebührenverzeichnis enthalten (Voraussetzung für eine Analogbewertung nach § 6 Abs. 2 GOÄ)?",
      "Ist die analoge Position nach Art, Kosten- und Zeitaufwand gleichwertig?",
      "Steht auf der Rechnung der Hinweis „entsprechend“ sowie Nummer und Bezeichnung der als gleichwertig erachteten Leistung (§ 12 Abs. 4 GOÄ)?",
      "Wurden die Empfehlungen der Bundesärztekammer zu Analogbewertungen geprüft?"
    ]
  },
  ausschluss: {
    title: "Nebeneinander nicht berechnungsfähig / Zielleistung",
    letter_ref: "die gesonderte Berechnung der Leistungen",
    checks: [
      "Bestimmungen und Abrechnungsausschlüsse im Gebührenverzeichnis zu den betroffenen Nummern geprüft?",
      "Ist eine Leistung methodisch notwendiger Bestandteil einer anderen (Zielleistungsprinzip, § 4 Abs. 2a GOÄ)? Dann ist sie nicht gesondert berechnungsfähig.",
      "Wurden die Leistungen in getrennten Sitzungen erbracht? Dann Uhrzeiten bzw. Sitzungen dokumentieren und auf der Rechnung kenntlich machen.",
      "Gibt es eine selbstständige Indikation für die zusätzliche Leistung, und ist sie dokumentiert?"
    ]
  },
  notwendig: {
    title: "Medizinische Notwendigkeit bestritten",
    letter_ref: "die medizinische Notwendigkeit der Behandlung",
    checks: [
      "Erstattung ist eine Frage zwischen Patient und Versicherung. Die Rechnung der Praxis bleibt davon grundsätzlich unberührt.",
      "Ist die Indikation (Befund, Diagnose, Begründung der Maßnahme) in der Dokumentation klar festgehalten?",
      "Kann eine kurze ärztliche Stellungnahme dem Patienten helfen, Widerspruch bei der Versicherung einzulegen?",
      "Hinweis für Patienten: Bei Streit mit der PKV gibt es den kostenlosen Ombudsmann Private Kranken- und Pflegeversicherung."
    ]
  },
  form: {
    title: "Formale Mängel der Rechnung (§ 12 GOÄ)",
    letter_ref: "die formalen Angaben der Rechnung",
    checks: [
      "Datum der Erbringung jeder Leistung angegeben?",
      "Nummer und Bezeichnung jeder Leistung, bei zeitabhängigen Leistungen die Mindestdauer?",
      "Betrag und Steigerungssatz je Leistung?",
      "Bei stationären Leistungen die Minderung nach § 6a GOÄ berücksichtigt?",
      "Bei Auslagen Betrag und Art; bei Einzelbeträgen über 25,56 € Beleg oder Nachweis beigefügt?",
      "Begründungen über dem Schwellenwert und Kennzeichnung von Analogpositionen vorhanden?"
    ]
  },
  tarif: {
    title: "Leistung vom Tarif nicht gedeckt",
    letter_ref: "den Umfang Ihres Tarifs",
    checks: [
      "Das ist kein Abrechnungsfehler: Umfang der Erstattung regelt der Versicherungsvertrag des Patienten.",
      "Wusste die Praxis vorher, dass die Kostenübernahme nicht gesichert ist? Dann ist vor der Behandlung eine Kosteninformation in Textform nötig (§ 630c Abs. 3 BGB).",
      "Patient auf die Möglichkeit hinweisen, vorab eine Kostenzusage bei der Versicherung einzuholen.",
      "Für künftige Fälle: Standard-Hinweis zur wirtschaftlichen Aufklärung im Praxisablauf verankern."
    ]
  }
};
const AL_NOTE = "Hinweis: Allgemeine Information zur GOÄ in der gültigen Fassung, keine Rechtsberatung und keine medizinische Beratung. Keine Patientendaten eingeben. Verbindliche Auskünfte geben Ärztekammer, Abrechnungsstelle oder eine Rechtsberatung.";

export function goaeKuerzungCheck(a = {}) {
  const key = a.reason || "faktor";
  const cat = GOAE_CATS[key];
  if (!cat) throw new Error("reason must be one of: " + Object.keys(GOAE_CATS).join(", "));
  const letter = "Sehr geehrte/r [Name],\n\nIhre private Krankenversicherung hat die Erstattung unserer Rechnung vom [Datum] mit Hinweis auf " + cat.letter_ref + " gekürzt.\n\nWir haben die Rechnung geprüft. [Ergebnis der Prüfung: z. B. Die Begründung nach § 12 Abs. 3 GOÄ ist auf der Rechnung angegeben und bezieht sich auf … / Wir haben die Rechnung korrigiert, die neue Fassung liegt bei.]\n\nGern stellen wir Ihnen für Ihren Widerspruch bei der Versicherung eine kurze ärztliche Stellungnahme zur Verfügung. Bei anhaltenden Meinungsverschiedenheiten mit Ihrer Versicherung können Sie sich kostenlos an den Ombudsmann Private Kranken- und Pflegeversicherung wenden.\n\nMit freundlichen Grüßen\n[Praxis]";
  return {
    reason: key,
    title: cat.title,
    checklist: cat.checks,
    patient_letter_template: letter,
    note: AL_NOTE,
    human_tool: link(PAGE_AL, "c=" + key)
  };
}

// ─── Exported MCP Tool Registry (9 tools covering all 7 Werkbank web tools) ─
export const TOOLS = [
  {
    name: "inboxchef_reply",
    title: "InboxChef: Business email reply template (DE & EN)",
    description: "Write a short, polite German or English business email reply. Use when someone needs to cancel or confirm an appointment, reschedule a meeting, politely decline a request or offer, or follow up after no reply. Supports German (Sie/du) and English (formal/casual). Free, deterministic, nothing stored.",
    inputSchema: {
      type: "object",
      properties: {
        intent: { type: "string", enum: Object.keys(SC_DE), description: "cancel, move (reschedule), decline, follow (follow up), confirm" },
        language: { type: "string", enum: ["de", "en"], default: "de", description: "de = German, en = English" },
        formality: { type: "string", enum: ["sie", "du", "formal", "casual"], default: "sie", description: "sie/formal or du/casual" },
        recipient_name: { type: "string", description: "e.g. 'Frau Müller' or 'Sarah'" },
        sender_name: { type: "string" },
        topic: { type: "string", description: "what the appointment or request is about" },
        alternative: { type: "string", description: "alternative date(s), or the date for confirm" },
        reason: { type: "string", description: "short optional reason" }
      },
      required: ["intent"]
    },
    run: inboxchefReply
  },
  {
    name: "eigenbeleg_build",
    title: "BelegBote: Eigenbeleg (German substitute receipt)",
    description: "Create a German Eigenbeleg (Ersatzbeleg) when a receipt was lost, is unreadable, or none was issued (e.g. parking meter, tip). Returns the required fields, which ones are still missing, and a plain-text document to print and sign. Tool aid only, no tax advice. Free, nothing stored.",
    inputSchema: {
      type: "object",
      properties: {
        date: { type: "string", description: "date of the expense, YYYY-MM-DD" },
        amount_gross: { type: ["number", "string"], description: "gross amount in EUR" },
        payee: { type: "string" },
        payment_method: { type: "string", enum: PAY },
        reason: { type: "string", enum: WHY },
        purpose: { type: "string", description: "what was bought and the business purpose" },
        issuer: { type: "string", description: "your name or company" }
      },
      required: ["date", "amount_gross", "payee", "purpose"]
    },
    run: eigenbelegBuild
  },
  {
    name: "missing_receipts_checklist",
    title: "BelegBote: monthly missing-receipts check",
    description: "German monthly checklist to make sure every bank debit has a receipt before sending the month to the tax advisor (Steuerbüro).",
    inputSchema: { type: "object", properties: {} },
    run: missingReceiptsChecklist
  },
  {
    name: "nec_1099_check",
    title: "W9 Wrangler: 2026 1099-NEC checker (US)",
    description: "Check whether a US contractor likely needs a Form 1099-NEC for 2026 payments under the $2,000 threshold and Feb 1, 2027 deadline. Returns verdict, reason, and deadlines. General information, not tax advice. Never pass SSNs or EINs.",
    inputSchema: {
      type: "object",
      properties: {
        amount_usd: { type: ["number", "string"], description: "Total paid to the contractor in 2026 in USD" },
        payment_method: { type: "string", enum: ["direct", "card"], default: "direct", description: "direct = check/ACH/wire/cash; card = credit/debit card, PayPal, or payment app" },
        payee_type: { type: "string", enum: ["ind", "part", "corp"], default: "ind", description: "ind = individual/sole prop/single-member LLC; part = partnership; corp = C or S corp" },
        paid_for: { type: "string", enum: ["svc", "legal", "med", "goods"], default: "svc", description: "svc = services; legal = attorney; med = medical/health care; goods = merchandise only" },
        in_course_of_business: { type: "boolean", default: true, description: "true if paid in the course of your business, false if personal" }
      },
      required: ["amount_usd"]
    },
    run: nec1099Check
  },
  {
    name: "w9_request_email",
    title: "W9 Wrangler: W-9 request email (US)",
    description: "Generate a polite, ready-to-send email requesting Form W-9 from a US contractor, including the official IRS fw9.pdf link and a reminder not to send SSNs/EINs as plain email attachments.",
    inputSchema: {
      type: "object",
      properties: {
        business_name: { type: "string", description: "Your business name, e.g. 'Acme Studio LLC'" },
        contractor_first_name: { type: "string", description: "Contractor first name, e.g. 'Jordan'" },
        reply_by: { type: "string", description: "Optional target date, YYYY-MM-DD or plain text" }
      }
    },
    run: w9RequestEmail
  },
  {
    name: "food_cost_calc",
    title: "PrepPilot: food cost & portion calculator (DE)",
    description: "Calculate cost of goods per portion (Wareneinsatz), net weight per portion, food-cost percentage, optional target selling price, and LMIV allergens for a German meal-prep or catering recipe. Pure deterministic math, nothing stored.",
    inputSchema: {
      type: "object",
      properties: {
        dish_name: { type: "string" },
        portions: { type: "number", default: 10 },
        selling_price_gross_eur: { type: ["number", "string"], description: "Gross selling price per portion in EUR" },
        vat_percent: { type: "number", enum: [7, 19], default: 7 },
        target_food_cost_percent: { type: ["number", "string"], description: "Optional target food-cost % to compute suggested gross price" },
        ingredients: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              grams: { type: ["number", "string"] },
              price_per_kg_eur: { type: ["number", "string"] },
              allergens: { type: "array", items: { type: ["string", "number"] }, description: "LMIV allergen names or indices (0..13)" }
            },
            required: ["name", "grams", "price_per_kg_eur"]
          }
        }
      },
      required: ["ingredients"]
    },
    run: foodCostCalc
  },
  {
    name: "allergen_label_text",
    title: "PrepPilot: LMIV allergen label text (DE)",
    description: "Build a German LMIV-style ingredient label with ingredients sorted by weight descending, allergens highlighted in UPPERCASE, a 'Enthält:' allergen summary, net weight per portion, use-by date, and storage note. Helper only, not legal advice.",
    inputSchema: {
      type: "object",
      properties: {
        dish_name: { type: "string" },
        portions: { type: "number", default: 10 },
        use_by_date: { type: "string", description: "YYYY-MM-DD" },
        storage: { type: "string", default: "Gekühlt bei max. +7 °C lagern." },
        maker: { type: "string", description: "Name and address of producer" },
        ingredients: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              grams: { type: ["number", "string"] },
              allergens: { type: "array", items: { type: ["string", "number"] } }
            },
            required: ["name", "grams"]
          }
        }
      },
      required: ["ingredients"]
    },
    run: allergenLabelText
  },
  {
    name: "kfz_kva_build",
    title: "WerkstattOS: Kfz-Kostenvoranschlag builder (DE)",
    description: "Build a German car-workshop cost estimate (Kfz-Kostenvoranschlag) with 19% VAT or Kleinunternehmer (§ 19 UStG), job presets (bremsen, inspektion, reifen, huau, batterie, fehler) or custom line items, plus a ready WhatsApp approval message. Preset prices are example values only.",
    inputSchema: {
      type: "object",
      properties: {
        workshop_name: { type: "string" },
        workshop_address: { type: "string" },
        workshop_contact: { type: "string" },
        customer_name: { type: "string" },
        vehicle: { type: "string", description: "Make, model, year" },
        license_plate: { type: "string" },
        vin: { type: "string" },
        mileage_km: { type: ["number", "string"] },
        kva_number: { type: "string" },
        date: { type: "string", description: "YYYY-MM-DD" },
        valid_until: { type: "string", description: "YYYY-MM-DD" },
        binding_type: { type: "string", enum: ["unverbindlich", "verbindlich"], default: "unverbindlich" },
        kleinunternehmer_19: { type: "boolean", default: false, description: "true to omit 19% VAT and add § 19 UStG note" },
        customer_note: { type: "string" },
        preset: { type: "string", enum: Object.keys(KVA_PRESETS), description: "Optional job preset with example prices" },
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              kind: { type: "string", enum: ["Teil", "Arbeit"] },
              desc: { type: "string" },
              qty: { type: ["number", "string"] },
              unit: { type: "string" },
              unit_price_net_eur: { type: ["number", "string"] }
            },
            required: ["desc", "qty", "unit_price_net_eur"]
          }
        }
      }
    },
    run: kfzKvaBuild
  },
  {
    name: "goae_kuerzung_check",
    title: "AbrechnungsLotse: GOÄ-Kürzung checklist (DE)",
    description: "Return an ordered German GOÄ checklist and customizable patient cover letter block when a private insurer (PKV) cuts a medical practice bill. Supports reasons: faktor, analog, ausschluss, notwendig, form, tarif. Checklist only, no legal advice, no patient data.",
    inputSchema: {
      type: "object",
      properties: {
        reason: { type: "string", enum: Object.keys(GOAE_CATS), default: "faktor", description: "faktor, analog, ausschluss, notwendig, form, or tarif" }
      },
      required: ["reason"]
    },
    run: goaeKuerzungCheck
  }
];
