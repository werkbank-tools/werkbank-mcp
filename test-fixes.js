// Direct unit checks for the 0.5.0 fixes (run by `npm test`).
import assert from "node:assert/strict";
import * as T from "./tools.js";

// GOÄ: no fee agreement for sections A, E, M, O (§ 2 Abs. 3 GOÄ); German decimal commas
const g = T.goaeFaktorRechner({ punktzahl: 150, faktor: "2,7", leistungsart: "technisch" });
assert.equal(g.faktor_zulaessig, false);
assert.equal(g.honorarvereinbarung_moeglich, false);
assert.match(g.requirement, /§ 2 Abs\. 3 GOÄ/);
assert.match(g.requirement, /2,7/);
assert.doesNotMatch(g.requirement, /\d\.\d/);
const gp = T.goaeFaktorRechner({ punktzahl: 150, faktor: 3.6 });
assert.equal(gp.honorarvereinbarung_moeglich, true);
assert.match(gp.requirement, /Honorarvereinbarung/);

// Bewirtungsbeleg: 7 % food since 2026-01-01, note always present, default flagged
const b7 = T.bewirtungsbelegBuild({ date: "2026-12-08", restaurant: "X", occasion: "Y", amount_gross_eur: 107, vat_percent: 7 });
assert.equal(b7.vat_percent_used, 7);
assert.equal(b7.vat_rate_assumed_default, false);
assert.equal(b7.tax_split.vat_eur, 7);
assert.match(b7.vat_note, /01\.01\.2026/);
const b19 = T.bewirtungsbelegBuild({ date: "2026-12-08", restaurant: "X", occasion: "Y", amount_gross_eur: 119 });
assert.equal(b19.vat_rate_assumed_default, true);
assert.match(b19.vat_note, /Standard 19 %/);

// helm_reply links to the Helm pages
assert.match(T.inboxchefReply({ intent: "cancel" }).human_tool, /\/de\/helm\//);
assert.match(T.inboxchefReply({ intent: "cancel", language: "en" }).human_tool, /\/us\/helm\//);

// Minijob: German label instead of the raw status code
const m = T.minijobMindestlohnCheck({ hourly_wage_eur: 14.6, hours: 40, hours_per: "month" });
assert.equal(m.status, "minijob");
assert.match(m.summary, /Einordnung: Minijob \(geringfügige Beschäftigung\)/);

// IRS prep: a "why" below the threshold
const r = T.irsIris1099Prep({ payees: [{ label: "A", nec_box1a_usd: 1500 }] });
assert.equal(r.payees[0].forms.length, 0);
assert.match(r.payees[0].why[0], /below the 2026 thresholds/);
console.log("test-fixes: PASS");
