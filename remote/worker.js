// Werkbank Remote MCP Server (Cloudflare Workers, free tier).
// MCP Streamable HTTP on POST /mcp and plain JSON REST on POST /api/<tool_name>.
// Zero auth, stateless. Tool inputs and outputs are never stored or logged.
// The only thing stored: per-day aggregate counts (tool name, transport, MCP client name) in D1, readable at GET /stats.
import { TOOLS as LOCAL_TOOLS, findTool as findLocal } from "../tools.js";
import { BOT_TOOLS, BOTS_URL } from "../bots.js";

// v0.6.0: 21 in-worker tools + 45 Twin-Door bots forwarded to the werkbank-bots runtime.
const TOOLS = [...LOCAL_TOOLS, ...BOT_TOOLS.map((t) => ({ ...t, remote: true }))];
const findTool = (name) => findLocal(name) || TOOLS.find((t) => t.name === name);
const SITE_TOOL = (t) => "https://werkbank-tools.github.io/tools/" + t.slug + "/?utm_source=mcp&utm_medium=agent&utm_campaign=handlanger";
async function runTool(t, args, env) {
  if (!t.remote) return t.run(args);
  const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(args || {}) };
  const res = env && env.BOTS ? await env.BOTS.fetch(new Request("https://werkbank-bots/run/" + t.slug, init)) : await fetch(BOTS_URL + "/run/" + t.slug, init);
  const out = await res.json();
  if (out && typeof out === "object") out.web_version = SITE_TOOL(t);
  return out;
}

const INFO = { name: "werkbank-mcp-remote", title: "Werkbank free tools (remote)", version: "0.6.0" };
const SITE = "https://werkbank-tools.github.io";
const NPM = "@ksystemnotifications/werkbank-mcp";
const REPO = "https://github.com/werkbank-tools/werkbank-mcp";
const REGISTRY_NAME = "io.github.werkbank-tools/werkbank-mcp";
const SUMMARY = TOOLS.length + " free stateless Werkbank tools for SI agents: German receipts (Eigenbeleg, Bewirtungsbeleg), E-Rechnung 2027, Kleinunternehmer (§ 19 UStG), GOÄ, Kfz cost estimates, LMIV allergen labels, US 1099-NEC and W-9, DE/EN email replies, agent handoff and approval gate, Minijob 2027, § 146a AO cash register notification, ePA practice checklist, IRS IRIS 1099 prep, plus 45 deterministic calculators and checkers (Minijob 2027 cost, Pendlerpauschale, Verzugszins, GoBD retention, Reverse charge, IBAN/BIC/USt-IdNr, EU AI Act Art. 50, CRA 24h/72h, EU pay gap, US backup withholding, 1099-K vs NEC, US 2027 wage floors, Excel and Word redline builders and more). Nothing stored. Every result links to the free human web version.";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer"
};
const json = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), { status, headers: { ...CORS, ...extra } });
const text = (s, type = "text/plain; charset=utf-8") => new Response(s, { headers: { ...CORS, "Content-Type": type } });
const listTools = () => TOOLS.map(({ run, remote, slug, market, rank, ...t }) => t);

// ---- Aggregate counts (free D1: per day, per tool / transport / client name; no inputs) ----
const pending = { calls: {}, via: {}, clients: {}, methods: {} };
let pendingN = 0;
function bump(group, key) {
  const k = String(key || "unknown").replace(/[^A-Za-z0-9 ._\-/]/g, "").slice(0, 40) || "unknown";
  pending[group][k] = (pending[group][k] || 0) + 1;
  pendingN++;
}
async function flush(env) {
  if (!env || !env.DB || !pendingN) return;
  const snap = JSON.parse(JSON.stringify(pending));
  for (const g of Object.keys(pending)) pending[g] = {};
  pendingN = 0;
  try {
    const day = new Date().toISOString().slice(0, 10); // UTC day
    const stmt = env.DB.prepare("INSERT INTO stats_daily (day, grp, k, n) VALUES (?, ?, ?, ?) ON CONFLICT(day, grp, k) DO UPDATE SET n = n + excluded.n");
    const batch = [];
    for (const [g, m] of Object.entries(snap)) for (const [k, v] of Object.entries(m)) batch.push(stmt.bind(day, "wb:" + g, k, v));
    if (batch.length) await env.DB.batch(batch.slice(0, 50));
  } catch { /* counting must never break a tool call */ }
}
async function stats(env, days) {
  if (!env || !env.DB) return { error: "stats_unavailable" };
  const n = Math.min(Math.max(Number(days) || 14, 1), 90);
  const since = new Date(Date.now() - (n - 1) * 86400000).toISOString().slice(0, 10);
  const { results } = await env.DB.prepare("SELECT day, grp, k, n FROM stats_daily WHERE grp LIKE 'wb:%' AND day >= ? ORDER BY day DESC").bind(since).all();
  const byDay = {}, total = {};
  for (const r of results || []) {
    const g = r.grp.slice(3);
    byDay[r.day] = byDay[r.day] || { date_utc: r.day, calls: {}, via: {}, clients: {}, methods: {} };
    byDay[r.day][g][r.k] = r.n;
    if (g === "calls") total[r.k] = (total[r.k] || 0) + r.n;
  }
  return { server: INFO, days: n, counting_since_utc: "2026-12-08", note: "Aggregate counts only (tool name, transport, MCP client name). No inputs, outputs or IP addresses are stored.", tool_calls_total: total, by_day: Object.values(byDay) };
}

// ---- Rate limits and input clipping ----
const MAX_BODY = 64 * 1024;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 60;
const GATE_RATE_MAX = 30;
const buckets = new Map();
function clientIp(request) {
  return request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() || "unknown";
}
function rateLimited(request, max = RATE_MAX) {
  const ip = clientIp(request);
  const now = Date.now();
  let b = buckets.get(ip);
  if (!b || now - b.start > RATE_WINDOW_MS) { b = { start: now, n: 0, gate: 0 }; buckets.set(ip, b); }
  b.n += 1;
  if (buckets.size > 4000) { for (const [k, v] of buckets) { if (now - v.start > RATE_WINDOW_MS) buckets.delete(k); } }
  if (b.n > max) {
    const retry = Math.ceil((RATE_WINDOW_MS - (now - b.start)) / 1000);
    return json({ error: "rate_limited", message: "Too many requests. Please slow down." }, 429, { "Retry-After": String(retry) });
  }
  return null;
}
function gateLimited(request) {
  const b = buckets.get(clientIp(request));
  if (b) b.gate = (b.gate || 0) + 1;
  return b && b.gate > GATE_RATE_MAX;
}
function clipArgs(args) {
  const out = args && typeof args === "object" && !Array.isArray(args) ? JSON.parse(JSON.stringify(args)) : {};
  const walk = (o, depth) => {
    if (depth > 5 || o == null || typeof o !== "object") return;
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === "string" && v.length > 2000) o[k] = v.slice(0, 2000);
      else if (Array.isArray(v)) { o[k] = v.slice(0, 50).map((x) => (typeof x === "string" && x.length > 2000 ? x.slice(0, 2000) : x)); o[k].forEach((x) => walk(x, depth + 1)); }
      else if (v && typeof v === "object") walk(v, depth + 1);
    }
  };
  walk(out, 0);
  return out;
}
async function readBody(request) {
  const len = Number(request.headers.get("content-length") || 0);
  if (len > MAX_BODY) return { error: true, resp: json({ error: "payload_too_large", message: "Request body is too large." }, 413) };
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY) return { error: true, resp: json({ error: "payload_too_large", message: "Request body is too large." }, 413) };
  if (buf.byteLength === 0) return { error: false, data: {} };
  try { return { error: false, data: JSON.parse(new TextDecoder().decode(buf)) }; }
  catch { return { error: true, resp: json({ error: "invalid_json", message: "Invalid JSON body." }, 400) }; }
}

// ---- MCP JSON-RPC ----
async function handleRpc(m, request, env) {
  const { id, method, params } = m || {};
  if (method) bump("methods", method);
  if (id === undefined && method && String(method).startsWith("notifications/")) return null;
  if (method === "initialize") {
    bump("clients", params && params.clientInfo && params.clientInfo.name);
    return { jsonrpc: "2.0", id, result: { protocolVersion: (params && params.protocolVersion) || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: INFO, instructions: SUMMARY } };
  }
  if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: listTools() } };
  if (method === "tools/call") {
    const t = findTool(params && params.name);
    if (!t) return { jsonrpc: "2.0", id, error: { code: -32602, message: "Unknown tool" } };
    if (t.name === "bot_gate_check" && gateLimited(request)) return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: "Too many gate checks. Please slow down." }], isError: true } };
    bump("calls", t.name); bump("via", "mcp");
    try {
      const r = await runTool(t, clipArgs((params && params.arguments) || {}), env);
      if (r && r.ok === false && t.remote) return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(r, null, 2) }], structuredContent: r, isError: true } };
      return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(r, null, 2) }], structuredContent: r, isError: false } };
    } catch (e) {
      return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: String((e && e.message) || e) }], isError: true } };
    }
  }
  return { jsonrpc: "2.0", id: id ?? null, error: { code: -32601, message: "Method not found" } };
}

function card(origin) {
  return {
    name: INFO.name, title: "Werkbank free tools", version: INFO.version, description: SUMMARY, website: SITE + "/",
    transport: { type: "streamable-http", url: origin + "/mcp" }, remotes: [{ type: "streamable-http", url: origin + "/mcp" }],
    authentication: { required: false }, packages: [{ registryType: "npm", identifier: NPM, transport: { type: "stdio" } }],
    repository: REPO, registry_name: REGISTRY_NAME, openapi: origin + "/openapi.json", llms_txt: SITE + "/llms.txt", stats: origin + "/stats",
    tools: TOOLS.map((t) => ({ name: t.name, title: t.title }))
  };
}
function llms(origin) {
  return "# Werkbank free tools (remote MCP)\n\n> " + SUMMARY + "\n\n" +
    "- MCP (streamable HTTP, no key): POST " + origin + "/mcp\n- OpenAPI: " + origin + "/openapi.json\n- REST: POST " + origin + "/api/<tool_name>\n- Server card: " + origin + "/.well-known/mcp.json\n- Usage counts: " + origin + "/stats\n- npm (stdio): npx -y " + NPM + "\n- Source: " + REPO + "\n- Web tools for people: " + SITE + "/ (llms.txt: " + SITE + "/llms.txt)\n\n## Tools\n\n" +
    TOOLS.map((t) => "- `" + t.name + "`: " + t.title + ". " + t.description).join("\n") + "\n";
}

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
      if (request.method !== "GET" && request.method !== "POST" && request.method !== "HEAD") return json({ error: "method_not_allowed" }, 405);
      const limited = rateLimited(request);
      if (limited) return limited;
      const isGet = request.method === "GET" || request.method === "HEAD";
      if (url.pathname === "/" || url.pathname === "/health") {
        if (!isGet) return json({ error: "method_not_allowed" }, 405);
        return json({ ok: true, server: INFO, endpoints: { mcp: "/mcp", tools: "/tools", openapi: "/openapi.json", rest: "/api/<tool_name>", card: "/.well-known/mcp.json", llms: "/llms.txt", stats: "/stats" }, tool_count: TOOLS.length, website: SITE + "/" });
      }
      if (url.pathname === "/tools" && isGet) return json({ tools: listTools() });
      if ((url.pathname === "/.well-known/mcp.json" || url.pathname === "/.well-known/mcp/server-card.json") && isGet) return json(card(url.origin));
      if (url.pathname === "/llms.txt" && isGet) return text(llms(url.origin));
      if (url.pathname === "/robots.txt" && isGet) return text("User-agent: *\nAllow: /\n\n# " + url.origin + "/llms.txt\n");
      if (url.pathname === "/stats" && isGet) return json(await stats(env, url.searchParams.get("days")), 200, { "Cache-Control": "public, max-age=60" });
      if (url.pathname === "/openapi.json" && isGet) {
        const paths = {};
        for (const t of TOOLS) {
          paths["/api/" + t.name] = { post: { operationId: t.name, summary: t.title || t.name, description: t.description || "", requestBody: { required: true, content: { "application/json": { schema: t.inputSchema || { type: "object" } } } }, responses: { "200": { description: "Tool JSON response" }, "429": { description: "Rate limited" } } } };
        }
        return json({ openapi: "3.1.0", info: { title: INFO.title, version: INFO.version, description: SUMMARY }, servers: [{ url: url.origin }], paths });
      }
      if (url.pathname === "/mcp" && request.method === "GET") {
        return json({ error: "use_post", message: "POST JSON-RPC to /mcp (MCP streamable HTTP). No server-initiated stream." }, 405, { Allow: "POST, OPTIONS" });
      }
      if (url.pathname === "/mcp" && request.method === "POST") {
        const body = await readBody(request);
        if (body.error) return body.resp;
        const data = body.data;
        let res;
        if (Array.isArray(data)) {
          if (data.length > 20) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Batch too large" } }, 400);
          res = (await Promise.all(data.map((m) => handleRpc(m, request, env)))).filter(Boolean);
        } else res = await handleRpc(data, request, env);
        if (ctx && pendingN) ctx.waitUntil(flush(env));
        return res === null ? new Response(null, { status: 202, headers: CORS }) : json(res);
      }
      if (url.pathname.startsWith("/api/") && request.method === "POST") {
        const t = findTool(url.pathname.slice(5));
        if (!t) return json({ error: "unknown_tool", available: TOOLS.map((x) => x.name) }, 404);
        if (t.name === "bot_gate_check" && gateLimited(request)) return json({ error: "rate_limited", message: "Too many gate checks. Please slow down." }, 429);
        const body = await readBody(request);
        if (body.error) return body.resp;
        bump("calls", t.name); bump("via", "rest");
        if (ctx) ctx.waitUntil(flush(env));
        try { return json(await runTool(t, clipArgs(body.data), env)); }
        catch (e) { return json({ error: "tool_failed", message: String((e && e.message) || "The tool could not complete that request.").slice(0, 200) }, 400); }
      }
      return json({ error: "not_found", endpoints: ["/health", "/tools", "/openapi.json", "/llms.txt", "/.well-known/mcp.json", "/stats", "POST /mcp", "POST /api/<tool_name>"] }, 404);
    } catch {
      return json({ error: "server_error", message: "Something went wrong." }, 500);
    }
  }
};
