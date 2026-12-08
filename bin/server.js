#!/usr/bin/env node
// Minimal MCP server over stdio (JSON-RPC 2.0, newline-delimited). Zero dependencies.
import { TOOLS, findTool } from "../tools.js";
import { createInterface } from "node:readline";
const INFO = { name: "werkbank-mcp", title: "Werkbank free tools", version: "0.5.1" };
const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
const rl = createInterface({ input: process.stdin });
rl.on("line", (line) => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  const { id, method, params } = m;
  if (id === undefined) return;
  try {
    if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: (params && params.protocolVersion) || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: INFO,
      instructions: "21 free offline Werkbank tools for AI agents: DE/EN email replies, German Eigenbeleg & Bewirtungsbeleg (70/30), E-Rechnung 2027 & EN 16931 validator, § 19 UStG Kleinunternehmer (25k/100k), US 2026 1099-NEC single/batch screener & IRS 2027 penalties, PrepPilot food cost & LMIV labels, WerkstattOS Kfz-KVA, AbrechnungsLotse GOÄ checklist & factor calculator, Beacon social-post preflight (18 checks), Werkbank Bot-Relay multi-agent handoff & approval gate, plus Minijob & minimum wage 2026/2027 check, § 146a AO cash register (TSE) notification helper, ePA practice checklist, and IRS IRIS 1099 prep." } });
    if (method === "ping") return send({ jsonrpc: "2.0", id, result: {} });
    if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ run, ...t }) => t) } });
    if (method === "tools/call") {
      const t = findTool(params && params.name);
      if (!t) return send({ jsonrpc: "2.0", id, error: { code: -32602, message: "Unknown tool" } });
      try { const r = t.run((params && params.arguments) || {}); return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(r, null, 2) }], structuredContent: r, isError: false } }); }
      catch (e) { return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: String(e.message || e) }], isError: true } }); }
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
  } catch (e) { send({ jsonrpc: "2.0", id, error: { code: -32603, message: String(e) } }); }
});
