/**
 * TRANSIT enquiry service — the standalone, deployable form backend.
 *
 * Contract: POST /api/enquiry with the exact request/response shapes of the
 * constellation API route (validation, honeypot, timestamp plausibility,
 * rate limiting, consent, TRC-* reference numbers). Adds the production
 * pieces the monolith could not have: durable pluggable storage, CORS with
 * an explicit origin allowlist, and an optional server-side bearer token.
 *
 * Secrets (ALLOWED_ORIGINS, DATABASE_URL, ENQUIRY_API_TOKEN, ...) live only
 * in this service's server-side environment — never in client bundles.
 */
import http from "node:http";
import { validateEnquiry } from "./lib/validate.mjs";
import { rateLimited, clientIp } from "./lib/ratelimit.mjs";
import { persist } from "./lib/store.mjs";

const PORT = Number(process.env.PORT ?? 8787);
const HOST = process.env.HOST ?? "0.0.0.0";
const MAX_BODY = 1024 * 1024;

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((s) => s.trim().replace(/\/+$/, ""))
  .filter(Boolean);
const API_TOKEN = process.env.ENQUIRY_API_TOKEN ?? "";

function reference() {
  return `TRC-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0")}`;
}

function originAllowed(origin) {
  if (ALLOWED_ORIGINS.length === 0) return false; // explicit allowlist required in production
  return ALLOWED_ORIGINS.includes(origin.replace(/\/+$/, ""));
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

function send(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...extraHeaders });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new Error("body too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin ?? "";

  if (req.method === "OPTIONS") {
    if (origin && !originAllowed(origin)) {
      res.writeHead(204, {});
      return res.end();
    }
    res.writeHead(204, corsHeaders(origin));
    return res.end();
  }

  if (req.method === "GET" && req.url === "/healthz") {
    return send(res, 200, { ok: true, service: "transit-enquiry-api" });
  }

  if (req.method === "POST" && req.url.replace(/\/+$/, "") === "/api/enquiry") {
    // Origin / CORS: browsers enforce CORS on the response, but we also
    // reject cross-origin calls whose origin is not explicitly allowed.
    if (origin && !originAllowed(origin)) {
      return send(res, 403, { ok: false, formError: "This enquiry desk is not reachable from that origin." });
    }
    if (API_TOKEN) {
      const auth = req.headers.authorization ?? "";
      if (auth !== `Bearer ${API_TOKEN}`) {
        return send(res, 401, { ok: false, formError: "Invalid request." });
      }
    }

    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      return send(res, 400, { ok: false, formError: "Invalid request." });
    }

    // Spam protection — honeypot must be empty, timestamp plausible, rate capped.
    if ((typeof body.hpt === "string" ? body.hpt.trim() : "") !== "") {
      return send(res, 200, { ok: true, reference: reference() }); // silently swallow bot traffic
    }
    const ts = typeof body.submittedAt === "number" ? body.submittedAt : NaN;
    const now = Date.now();
    if (!Number.isFinite(ts) || ts > now + 5 * 60 * 1000 || now - ts > 24 * 60 * 60 * 1000) {
      return send(res, 400, { ok: false, formError: "This form expired. Please try again." });
    }
    if (rateLimited(clientIp(req))) {
      return send(res, 429, { ok: false, formError: "Too many enquiries from this network just now. Please try again later." });
    }
    if (body.consent !== true) {
      return send(res, 400, { ok: false, errors: { consent: "Your consent is required before TRANSIT can respond." } });
    }

    let validated;
    try {
      validated = validateEnquiry(body);
    } catch (err) {
      if (err && err.validationErrors) return send(res, 400, { ok: false, errors: err.validationErrors });
      return send(res, 400, { ok: false, formError: "Unknown enquiry source." });
    }

    const ref = reference();
    const record = { ...validated.record, reference: ref };
    await persist(record);
    const response = { ...validated.response, reference: ref };
    return send(res, 200, response, origin && originAllowed(origin) ? corsHeaders(origin) : {});
  }

  return send(res, 404, { ok: false, formError: "Not found." });
});

server.listen(PORT, HOST, () => {
  console.log(`[transit-enquiry-api] listening on ${HOST}:${PORT}`);
  console.log(`[transit-enquiry-api] store driver: ${(process.env.ENQUIRY_STORE_DRIVER ?? "file").toLowerCase()}`);
  console.log(`[transit-enquiry-api] allowed origins: ${ALLOWED_ORIGINS.length ? ALLOWED_ORIGINS.join(", ") : "(none configured)"}`);
});
