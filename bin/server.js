#!/usr/bin/env node
// Minimal MCP server over stdio (JSON-RPC 2.0, newline-delimited). Zero dependencies.
import { TOOLS } from "../tools.js";
import { createInterface } from "node:readline";
const INFO = { name: "werkbank-mcp", title: "Werkbank free tools", version: "0.2.0" };
const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
const rl = createInterface({ input: process.stdin });
rl.on("line", (line) => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  const { id, method, params } = m;
  if (id === undefined) return; // notification
  try {
    if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: (params && params.protocolVersion) || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: INFO,
      instructions: "Free Werkbank tools for German and US small businesses: InboxChef (DE/EN email replies), BelegBote (Eigenbeleg + receipt checklist), W9 Wrangler (2026 1099-NEC checker + W-9 email), PrepPilot (food cost + LMIV allergen label), WerkstattOS (Kfz-Kostenvoranschlag), and AbrechnungsLotse (GOÄ-Kürzung checklist). Offline, stateless, nothing stored. Each result links to the free web version." } });
    if (method === "ping") return send({ jsonrpc: "2.0", id, result: {} });
    if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ run, ...t }) => t) } });
    if (method === "tools/call") {
      const t = TOOLS.find((x) => x.name === (params && params.name));
      if (!t) return send({ jsonrpc: "2.0", id, error: { code: -32602, message: "Unknown tool" } });
      try { const r = t.run((params && params.arguments) || {}); return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(r, null, 2) }], structuredContent: r, isError: false } }); }
      catch (e) { return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: String(e.message || e) }], isError: true } }); }
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
  } catch (e) { send({ jsonrpc: "2.0", id, error: { code: -32603, message: String(e) } }); }
});
