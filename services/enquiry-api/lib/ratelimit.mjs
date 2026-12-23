/**
 * Rate limiting — identical algorithm to the constellation API route:
 * 6 enquiries per IP per 30-minute window, in-memory, map-growth guard.
 * Single instance behaviour preserved; a multi-instance deployment should
 * move this window into a shared store (see README).
 */
const WINDOW_MS = 30 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map();

export function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) return true;
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

export function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (fwd) return String(fwd).split(",")[0].trim();
  return req.headers["x-real-ip"] ?? "local";
}
