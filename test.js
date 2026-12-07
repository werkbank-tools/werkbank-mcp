import { spawn } from "node:child_process";
const p = spawn(process.execPath, ["bin/server.js"]); let buf = ""; const got = [];
p.stdout.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { got.push(JSON.parse(buf.slice(0, i))); buf = buf.slice(i + 1); } });
const w = (m) => p.stdin.write(JSON.stringify(m) + "\n");
w({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } });
w({ jsonrpc: "2.0", method: "notifications/initialized" });
w({ jsonrpc: "2.0", id: 2, method: "tools/list" });
w({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "inboxchef_reply", arguments: { intent: "move", formality: "sie", recipient_name: "Frau Müller", topic: "Projektabstimmung", alternative: "Dienstag 10 Uhr oder Mittwoch 14 Uhr", reason: "ein Kundentermin" } } });
w({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "eigenbeleg_build", arguments: { date: "2026-12-04", amount_gross: "12,50", payee: "Parkhaus Zentrum", payment_method: "Bar", reason: "Kein Beleg erhältlich (z. B. Parkautomat, Trinkgeld)", purpose: "Parken beim Kundentermin", issuer: "Muster GmbH" } } });
w({ jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "missing_receipts_checklist", arguments: {} } });
w({ jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "nec_1099_check", arguments: { amount_usd: 2400, paid_for: "med", payee_type: "corp" } } });
w({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "nec_1099_check", arguments: { amount_usd: 2400, paid_for: "svc", payee_type: "ind" } } });
setTimeout(() => {
  p.kill();
  const tools = got[1] && got[1].result && got[1].result.tools;
  const med = got[5] && got[5].result && got[5].result.structuredContent;
  const nec = got[6] && got[6].result && got[6].result.structuredContent;
  const ok = got.length >= 6 && tools && tools.length === 9
    && !got[2].result.isError && got[3].result.structuredContent.missing_fields.length === 0
    && med && String(med.form).includes("1099-MISC") && med.verdict.includes("Likely yes")
    && nec && nec.verdict === "Likely yes" && String(nec.form).includes("1099-NEC");
  console.log(JSON.stringify({ n: got.length, tools: tools && tools.map((t) => t.name), med, nec_verdict: nec && nec.verdict }, null, 1).slice(0, 2500));
  console.log(ok ? "PASS" : "FAIL");
  process.exit(ok ? 0 : 1);
}, 1000);
