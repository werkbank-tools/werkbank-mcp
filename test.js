import { spawn } from "node:child_process";
const p = spawn(process.execPath, ["bin/server.js"]);
let buf = "";
const got = [];
p.stdout.on("data", (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    got.push(JSON.parse(buf.slice(0, i)));
    buf = buf.slice(i + 1);
  }
});
const w = (m) => p.stdin.write(JSON.stringify(m) + "\n");

w({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "3" } } });
w({ jsonrpc: "2.0", method: "notifications/initialized" });
w({ jsonrpc: "2.0", id: 2, method: "tools/list" });
w({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "inboxchef_reply", arguments: { intent: "move", language: "de", formality: "sie", recipient_name: "Frau Müller", topic: "Projektabstimmung", alternative: "Dienstag 10 Uhr oder Mittwoch 14 Uhr", reason: "ein Kundentermin" } } });
w({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "inboxchef_reply", arguments: { intent: "decline", language: "en", formality: "formal", recipient_name: "Sarah", sender_name: "Alex", topic: "Thursday pitch", reason: "our schedule is full this quarter" } } });
w({ jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "eigenbeleg_build", arguments: { date: "2026-12-04", amount_gross: "12,50", payee: "Parkhaus Zentrum", payment_method: "Bar", reason: "Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)", purpose: "Parken beim Kundentermin", issuer: "Muster GmbH" } } });
w({ jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "missing_receipts_checklist", arguments: {} } });
w({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "nec_1099_check", arguments: { amount_usd: 2400, payment_method: "direct", payee_type: "ind", paid_for: "svc", in_course_of_business: true } } });
w({ jsonrpc: "2.0", id: 8, method: "tools/call", params: { name: "w9_request_email", arguments: { business_name: "Acme Studio LLC", contractor_first_name: "Jordan", reply_by: "2027-01-15" } } });
w({ jsonrpc: "2.0", id: 9, method: "tools/call", params: { name: "food_cost_calc", arguments: { dish_name: "Hähnchen-Curry", portions: 10, selling_price_gross_eur: "9,90", vat_percent: 7, target_food_cost_percent: 30, ingredients: [{ name: "Hähnchenbrust", grams: 1500, price_per_kg_eur: 11 }, { name: "Sahne", grams: 500, price_per_kg_eur: 4, allergens: ["Milch"] }] } } });
w({ jsonrpc: "2.0", id: 10, method: "tools/call", params: { name: "allergen_label_text", arguments: { dish_name: "Hähnchen-Curry", portions: 10, use_by_date: "2026-12-10", ingredients: [{ name: "Hähnchenbrust", grams: 1500 }, { name: "Sahne", grams: 500, allergens: ["Milch"] }] } } });
w({ jsonrpc: "2.0", id: 11, method: "tools/call", params: { name: "kfz_kva_build", arguments: { workshop_name: "Kfz Muster", customer_name: "Max Beispiel", vehicle: "VW Golf VII", license_plate: "AB-CD 123", preset: "bremsen", kleinunternehmer_19: false } } });
w({ jsonrpc: "2.0", id: 12, method: "tools/call", params: { name: "goae_kuerzung_check", arguments: { reason: "faktor" } } });
w({ jsonrpc: "2.0", id: 13, method: "tools/call", params: { name: "bot_handoff_pack", arguments: { from_agent: "researcher", to_agent: "builder", goal: "Ship v0.3.1", done: ["Wrote tools"], open_items: ["Run tests"], constraints: ["Offline only"], evidence_urls: ["https://werkbank-tools.github.io/"] } } });
w({ jsonrpc: "2.0", id: 14, method: "tools/call", params: { name: "bot_gate_check", arguments: { action_type: "publish", action_summary: "Publish npm v0.3.1", reversible: false, touches_external_users: true, has_human_approval: false } } });
w({ jsonrpc: "2.0", id: 15, method: "tools/call", params: { name: "erechnung_2027_check", arguments: { prior_year_turnover_eur: 950000, b2b: true, kleinunternehmer_19: false } } });
w({ jsonrpc: "2.0", id: 16, method: "tools/call", params: { name: "bewirtungsbeleg_build", arguments: { date: "2026-12-06", restaurant: "Gasthaus Adler", attendees: ["Anna Schmidt (Kundin)"], host: "Max Muster", occasion: "Projektbesprechung Q1", amount_gross_eur: "119,00", tip_eur: "10,00" } } });
w({ jsonrpc: "2.0", id: 17, method: "tools/call", params: { name: "nec_1099_batch_check", arguments: { contractors: [{ label: "Jordan", amount_usd: 2500, payment_method: "direct", payee_type: "ind", paid_for: "svc", missing_w9: true }, { label: "Stripe Vendor", amount_usd: 4000, payment_method: "card", payee_type: "ind", paid_for: "svc", missing_w9: false }] } } });
w({ jsonrpc: "2.0", id: 18, method: "tools/call", params: { name: "kleinunternehmer_check", arguments: { prior_year_net_eur: 22000, current_year_net_eur: 45000, founded_this_year: false } } });
w({ jsonrpc: "2.0", id: 19, method: "tools/call", params: { name: "goae_faktor_rechner", arguments: { punktzahl: 150, faktor: 3.5, leistungsart: "persoenlich" } } });
w({ jsonrpc: "2.0", id: 20, method: "tools/call", params: { name: "nec_1099_check", arguments: { amount_usd: 3000, payment_method: "direct", payee_type: "corp", paid_for: "med", in_course_of_business: true } } });
w({ jsonrpc: "2.0", id: 21, method: "tools/call", params: { name: "nec_1099_check", arguments: { amount_usd: 3000, payment_method: "direct", payee_type: "corp", paid_for: "legal", in_course_of_business: true } } });
w({ jsonrpc: "2.0", id: 22, method: "tools/call", params: { name: "nec_1099_check", arguments: { amount_usd: 3000, payment_method: "direct", payee_type: "corp", paid_for: "svc", in_course_of_business: true } } });
w({ jsonrpc: "2.0", id: 23, method: "tools/call", params: { name: "nec_1099_batch_check", arguments: { contractors: [{ label: "Dr. Clinic Inc", amount_usd: 5000, payment_method: "direct", payee_type: "corp", paid_for: "med", missing_w9: true }, { label: "Law LLP", amount_usd: 2500, payment_method: "direct", payee_type: "corp", paid_for: "legal" }] } } });

// helm_reply is the new name; inboxchef_reply (ids 3, 4) stays as an alias.
w({ jsonrpc: "2.0", id: 24, method: "tools/call", params: { name: "helm_reply", arguments: { intent: "confirm", language: "en", formality: "casual", recipient_name: "Sam", topic: "Friday call" } } });

w({ jsonrpc: "2.0", id: 28, method: "tools/call", params: { name: "erechnung_2027_check", arguments: { prior_year_turnover_eur: "950.000", b2b: true } } });
w({ jsonrpc: "2.0", id: 29, method: "tools/call", params: { name: "beacon_preflight", arguments: { text: "In today's fast-paced world, we are thrilled to unleash a game-changer! #ai #startup #growth #hustle #tech #innovation", platform: "x" } } });
w({ jsonrpc: "2.0", id: 30, method: "tools/call", params: { name: "beacon_preflight", arguments: { text: "Kostenvoranschlag in 2 Minuten.\nFür freie Werkstätten: Vorlage wählen, PDF oder WhatsApp. Jetzt kostenlos testen, Link in Bio.\n#kfzwerkstatt #werkstatt #kostenvoranschlag", platform: "instagram", keyword: "kostenvoranschlag", alt: "Screenshot des kostenlosen Kfz-Kostenvoranschlag-Generators mit einer Beispielposition Bremsen vorne." } } });
w({ jsonrpc: "2.0", id: 31, method: "tools/call", params: { name: "goae_faktor_rechner", arguments: { punktzahl: "1.500", faktor: "2,3" } } });
w({ jsonrpc: "2.0", id: 32, method: "tools/call", params: { name: "minijob_mindestlohn_check", arguments: { year: "2027", hourly_wage_eur: "14,60", hours: 43 } } });
w({ jsonrpc: "2.0", id: 33, method: "tools/call", params: { name: "kassen_146a_meldung", arguments: { language: "en", systems: [{ purchase_date: "2026-11-28", software: "Kasse X", serial_number: "A1", tse_serial: "00ff", bsi_certification_id: "0123-2024" }] } } });
w({ jsonrpc: "2.0", id: 34, method: "tools/call", params: { name: "epa_praxis_checkliste", arguments: { done: ["tech1", "tech2"], language: "en" } } });
w({ jsonrpc: "2.0", id: 35, method: "tools/call", params: { name: "irs_iris_1099_prep", arguments: { other_information_returns: 8, payees: [{ label: "A", nec_box1a_usd: 4800 }, { label: "B Inc", is_corporation: true, misc_box6_medical_usd: 3000 }] } } });

setTimeout(() => {
  p.kill();
  const byId = Object.fromEntries(got.map((g) => [g.id, g.result]));
  const checks = [
    got.length === 32,
    byId[2]?.tools?.every((t) => t.annotations?.readOnlyHint === true && t.annotations?.destructiveHint === false),
    !byId[24]?.isError && byId[24]?.structuredContent?.language === "en",
    byId[1]?.serverInfo?.version === "0.5.1",
    byId[2]?.tools?.length === 21,
    !byId[3]?.isError && byId[3]?.structuredContent?.language === "de",
    !byId[4]?.isError && byId[4]?.structuredContent?.language === "en",
    !byId[5]?.isError && byId[5]?.structuredContent?.missing_fields?.length === 0,
    !byId[6]?.isError && byId[6]?.structuredContent?.checklist?.length === 7,
    !byId[7]?.isError && byId[7]?.structuredContent?.verdict === "Likely yes",
    !byId[8]?.isError && byId[8]?.structuredContent?.subject?.includes("Acme Studio LLC"),
    !byId[9]?.isError && byId[9]?.structuredContent?.cost_per_portion_eur === 1.85,
    !byId[10]?.isError && byId[10]?.structuredContent?.ingredients_lmiv?.includes("SAHNE"),
    !byId[11]?.isError && byId[11]?.structuredContent?.totals?.net_eur === 280.5,
    !byId[12]?.isError && byId[12]?.structuredContent?.checklist?.length === 6,
    !byId[13]?.isError && Boolean(byId[13]?.structuredContent?.trace_id),
    !byId[14]?.isError && byId[14]?.structuredContent?.decision === "HOLD_FOR_HUMAN",
    !byId[15]?.isError && byId[15]?.structuredContent?.send_deadline === "01.01.2027",
    !byId[16]?.isError && byId[16]?.structuredContent?.tax_split?.deductible_70_eur === 77,
    !byId[17]?.isError && byId[17]?.structuredContent?.likely_need_1099_count === 1,
    !byId[18]?.isError && byId[18]?.structuredContent?.eligible === true,
    !byId[19]?.isError && byId[19]?.structuredContent?.betrag_eur === 30.6,
    byId[20]?.structuredContent?.form === "1099-MISC (box 6)" && /1099-MISC, box 6/.test(byId[20]?.structuredContent?.reason || ""),
    byId[21]?.structuredContent?.form === "1099-NEC" && byId[21]?.structuredContent?.verdict === "Likely yes",
    byId[22]?.structuredContent?.form === "none" && byId[22]?.structuredContent?.verdict === "Usually not",
    byId[23]?.structuredContent?.likely_need_1099_count === 2 && byId[23]?.structuredContent?.contractors?.[0]?.form === "1099-MISC (box 6)" && byId[23]?.structuredContent?.contractors?.[0]?.backup_withholding_24pct_usd === 1200,
    byId[28]?.structuredContent?.send_deadline === "01.01.2027",
    byId[29]?.structuredContent?.score === 48 && byId[29]?.structuredContent?.top_fixes?.[0]?.rule === "R10",
    byId[30]?.structuredContent?.score === 100 && byId[30]?.structuredContent?.ready_to_publish === true,
    byId[31]?.structuredContent?.punktzahl === 1500,
    byId[32]?.structuredContent?.status === "minijob" && byId[32]?.structuredContent?.limit_month_eur === 633 && byId[32]?.structuredContent?.meets_minimum_wage === true,
    byId[33]?.structuredContent?.systems?.[0]?.deadlines?.[0] === "Report purchase by 2026-12-28." && byId[33]?.structuredContent?.systems?.[0]?.issues?.length === 1,
    byId[34]?.structuredContent?.done === 2 && byId[34]?.structuredContent?.open?.length === 10,
    byId[35]?.structuredContent?.e_file_required === true && byId[35]?.structuredContent?.forms_1099_misc === 1,
    byId[7]?.structuredContent?.form === "1099-NEC" && byId[7]?.structuredContent?.deadlines?.some((d) => /February 1, 2027|Feb/.test(d.due))
  ];
  const ok = checks.every(Boolean);
  console.log("checks:", checks.map((c, i) => `${i + 1}:${c ? "ok" : "FAIL"}`).join(" "));
  console.log("tools:", byId[2]?.tools?.map((t) => t.name).join(", "));
  console.log(ok ? "PASS" : "FAIL");
  process.exit(ok ? 0 : 1);
}, 1500);
