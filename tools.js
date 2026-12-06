// Same logic as the free web tools (ported 1:1 from the page scripts). Pure functions: no network, nothing stored.
const PAGE_IC = "https://werkbank-tools.github.io/startup-test-pages/de/inboxchef/antwort-vorlagen-generator.html";
const PAGE_EB = "https://werkbank-tools.github.io/startup-test-pages/de/belegbote/eigenbeleg-generator.html";
const q = (t) => "„" + t + "“";
const SC = {
  cancel: { n: "Termin absagen", s: (v) => "Absage: " + (v.topic || "unser Termin"),
    b: (v, f) => (f ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nleider muss ich unseren Termin" + (v.topic ? " " + q(v.topic) : "") + " absagen" + (v.reason ? ", da " + v.reason + " dazwischengekommen ist" : "") + ". Das tut mir leid.\n\n" + (v.alt ? "Passt Ihnen alternativ " + v.alt + "?" : "Ich melde mich mit einem neuen Terminvorschlag, sobald ich klarer sehe.") + "\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\nich muss unseren Termin" + (v.topic ? " " + q(v.topic) : "") + " leider absagen" + (v.reason ? ", weil " + v.reason + " dazwischengekommen ist" : "") + ". Sorry!\n\n" + (v.alt ? "Ginge stattdessen " + v.alt + "?" : "Ich schicke dir bald einen neuen Vorschlag.") + "\n\nViele Grüße\n") + (v.me || "") },
  move: { n: "Meeting verschieben", s: (v) => "Neuer Termin: " + (v.topic || "unser Meeting"),
    b: (v, f) => (f ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nkönnen wir " + (v.topic ? q(v.topic) : "unser Meeting") + " verschieben?" + (v.reason ? " Bei mir ist " + v.reason + " dazwischengekommen." : "") + "\n\nIch könnte " + (v.alt || "[zwei Alternativtermine]") + ". Wenn beides nicht passt, nennen Sie mir gern zwei Zeiten, die Ihnen besser liegen.\n\nDanke für Ihr Verständnis und freundliche Grüße\n"
      : "Hallo " + (v.rn || "…") + ",\n\nkönnen wir " + (v.topic ? q(v.topic) : "unser Meeting") + " verschieben?" + (v.reason ? " Bei mir ist " + v.reason + " dazwischengekommen." : "") + "\n\nIch könnte " + (v.alt || "[zwei Alternativtermine]") + ". Sonst schick mir einfach zwei Zeiten, die dir passen.\n\nDanke dir und viele Grüße\n") + (v.me || "") },
  decline: { n: "Höflich absagen (Anfrage/Angebot)", s: (v) => "Re: " + (v.topic || "Ihre Anfrage"),
    b: (v, f) => (f ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nvielen Dank für Ihre Nachricht" + (v.topic ? " zu " + q(v.topic) : "") + " und das Interesse. Nach reiflicher Überlegung muss ich absagen" + (v.reason ? ": " + v.reason + "." : ".") + "\n\nIch wünsche Ihnen viel Erfolg und melde mich gern, wenn sich die Lage ändert.\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\ndanke dir für die Nachricht" + (v.topic ? " zu " + q(v.topic) : "") + "! Ich muss diesmal leider absagen" + (v.reason ? ": " + v.reason + "." : ".") + "\n\nViel Erfolg damit, und gern ein andermal.\n\nViele Grüße\n") + (v.me || "") },
  follow: { n: "Nachfassen ohne Antwort", s: (v) => "Kurze Nachfrage: " + (v.topic || "meine letzte E-Mail"),
    b: (v, f) => (f ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nich wollte kurz nachfragen" + (v.topic ? " zu " + q(v.topic) : "") + ". Haben Sie schon Gelegenheit gehabt, einen Blick darauf zu werfen?\n\nWenn es gerade nicht passt, ist das völlig in Ordnung. Eine kurze Rückmeldung hilft mir bei der Planung.\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\nkurze Nachfrage" + (v.topic ? " zu " + q(v.topic) : "") + ": Bist du schon dazu gekommen?\n\nKein Stress, eine kurze Rückmeldung hilft mir nur beim Planen.\n\nViele Grüße\n") + (v.me || "") },
  confirm: { n: "Termin bestätigen", s: (v) => "Bestätigt: " + (v.topic || "unser Termin"),
    b: (v, f) => (f ? "Guten Tag " + (v.rn || "Frau/Herr …") + ",\n\nhiermit bestätige ich " + (v.topic ? q(v.topic) : "unseren Termin") + (v.alt ? " am " + v.alt : "") + ". Ich freue mich auf das Gespräch.\n\nMit freundlichen Grüßen\n"
      : "Hallo " + (v.rn || "…") + ",\n\npasst, " + (v.topic ? q(v.topic) : "unser Termin") + (v.alt ? " am " + v.alt : "") + " steht. Bis dann!\n\nViele Grüße\n") + (v.me || "") },
};
export function inboxchefReply(a = {}) {
  const s = SC[a.intent];
  if (!s) throw new Error("intent must be one of: " + Object.keys(SC).join(", "));
  const v = { rn: (a.recipient_name || "").trim(), me: (a.sender_name || "").trim(), topic: (a.topic || "").trim(), alt: (a.alternative || "").trim(), reason: (a.reason || "").trim() };
  const formal = (a.formality || "sie") !== "du";
  return { situation: s.n, subject: s.s(v), body: s.b(v, formal), formality: formal ? "Sie" : "du",
    note: "Hinweis: Die Vorlagen sind Vorschläge. Bitte vor dem Senden lesen und anpassen.",
    human_tool: PAGE_IC + "?s=" + a.intent + "&utm_source=mcp&utm_medium=agent&utm_campaign=handlanger" };
}
const PAY = ["Bar", "Karte", "Überweisung", "PayPal", "Sonstige"];
const WHY = ["Originalbeleg verloren", "Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)", "Beleg unleserlich"];
const EB_NOTE = "Hinweis: Hilfsmittel ohne Gewähr, keine Steuerberatung. Der erzeugte Eigenbeleg ersetzt keine steuerliche Prüfung und keinen Originalbeleg, soweit dieser noch beschafft werden kann. Eigenbelege sind eine Ausnahme und berechtigen in der Regel nicht zum Vorsteuerabzug. Klären Sie die Verwendung mit Ihrer Steuerberatung.";
const dfmt = (x) => { const p = String(x || "").split("-"); return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : ""; };
const num = (v) => { if (typeof v === "number") return v; v = String(v || "").replace(/\./g, "").replace(",", "."); const n = parseFloat(v); return isFinite(n) ? n : 0; };
export function eigenbelegBuild(a = {}) {
  const amt = num(a.amount_gross);
  const pay = PAY.includes(a.payment_method) ? a.payment_method : "Sonstige";
  const why = WHY.includes(a.reason) ? a.reason : WHY[0];
  const today = new Date().toISOString().slice(0, 10);
  const fields = { "Aussteller": a.issuer || "—", "Datum der Ausgabe": dfmt(a.date) || "—",
    "Betrag (brutto)": amt ? amt.toLocaleString("de-DE", { style: "currency", currency: "EUR" }) : "—",
    "Zahlungsempfänger": a.payee || "—", "Zahlungsart": pay, "Gegenstand / Zweck": a.purpose || "—", "Grund für Eigenbeleg": why };
  const missing = Object.entries(fields).filter(([, v]) => v === "—").map(([k]) => k);
  const text = "Eigenbeleg (Ersatzbeleg)\n\n" + Object.entries(fields).map(([k, v]) => k + ": " + v).join("\n") +
    "\n\nIch bestätige die Richtigkeit der Angaben.\n\nErstellt am " + dfmt(today) + " · Unterschrift: ____________________\n\nErstellt mit dem kostenlosen Eigenbeleg-Generator von BelegBote";
  return { fields, missing_fields: missing, document_text: text,
    warning: amt > 250 ? "Hinweis: Bei höheren Beträgen lieber beim Verkäufer eine Rechnungskopie anfordern. Eigenbelege sind eine Ausnahme und berechtigen in der Regel nicht zum Vorsteuerabzug." : "",
    sign_reminder: "Unterschreiben nicht vergessen.", note: EB_NOTE,
    human_tool: PAGE_EB + "?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger" };
}
export function missingReceiptsChecklist() {
  return { checklist: ["Kontoauszüge des Monats heruntergeladen", "Jede Abbuchung hat einen Beleg (Rechnung oder Quittung)", "Online-Rechnungen aus Portalen geladen (z. B. Telefon, Software, Shops)", "Bewirtungsbelege mit Anlass und Teilnehmern ergänzt", "Fehlende Rechnungen beim Verkäufer angefragt", "Nur wo nichts mehr geht: Eigenbeleg erstellt und unterschrieben", "Alles an das Steuerbüro übermittelt (z. B. per Upload)"],
    note: EB_NOTE, human_tool: PAGE_EB + "?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger" };
}
export const TOOLS = [
  { name: "inboxchef_reply", title: "InboxChef: German email reply template",
    description: "Write a short, polite German business email reply. Use when someone needs to cancel or confirm an appointment, postpone a meeting, politely decline a request or offer, or follow up after no answer, in German (Sie or du). Returns subject and body ready to paste. Free, deterministic, nothing stored.",
    inputSchema: { type: "object", properties: {
      intent: { type: "string", enum: Object.keys(SC), description: "cancel = Termin absagen, move = Meeting verschieben, decline = höflich absagen, follow = nachfassen, confirm = Termin bestätigen" },
      formality: { type: "string", enum: ["sie", "du"], default: "sie" },
      recipient_name: { type: "string", description: "e.g. 'Frau Müller' or 'Jonas'" }, sender_name: { type: "string" },
      topic: { type: "string", description: "what the appointment or request is about" },
      alternative: { type: "string", description: "alternative date(s), or the date for confirm" },
      reason: { type: "string", description: "short reason, phrased to fit 'da … dazwischengekommen ist'" } }, required: ["intent"] },
    run: inboxchefReply },
  { name: "eigenbeleg_build", title: "BelegBote: Eigenbeleg (German substitute receipt)",
    description: "Create a German Eigenbeleg (Ersatzbeleg) when a receipt was lost, is unreadable, or none was issued (e.g. parking meter, tip). Returns the required fields, which ones are still missing, and a plain-text document to print and sign. Tool aid only, no tax advice. Free, nothing stored.",
    inputSchema: { type: "object", properties: {
      date: { type: "string", description: "date of the expense, YYYY-MM-DD" }, amount_gross: { type: ["number", "string"], description: "gross amount in EUR" },
      payee: { type: "string" }, payment_method: { type: "string", enum: PAY }, reason: { type: "string", enum: WHY },
      purpose: { type: "string", description: "what was bought and the business purpose" }, issuer: { type: "string", description: "your name or company" } }, required: ["date", "amount_gross", "payee", "purpose"] },
    run: eigenbelegBuild },
  { name: "missing_receipts_checklist", title: "BelegBote: monthly missing-receipts check",
    description: "German monthly checklist to make sure every bank debit has a receipt before sending the month to the tax advisor (Steuerbüro).",
    inputSchema: { type: "object", properties: {} }, run: missingReceiptsChecklist },
];
