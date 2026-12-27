// Shared protection for the API routes (server only): safe body reading, same-site check and rate limits.

const MB = 1024 * 1024;

// Reads a JSON object. Anything else (null, text, a list, a body over the limit) becomes null.
export async function readJson(request, maxBytes = 20 * 1024) {
  if (Number(request.headers.get("content-length")) > maxBytes) return null;
  try {
    const text = await request.text();
    if (text.length > maxBytes) return null;
    const body = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}
export const PHOTO_BODY = 4.4 * MB; // a 3 MB photo grows by a third when sent as text

// Browsers always send Origin with a POST, so another website can't use a visitor's browser to call these routes.
function sameSite(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

// Counts requests per visitor. The count lives in one server's memory, so with several servers running the
// real limit is higher. It stops simple floods; the Vercel Firewall rule in the README is the site-wide limit.
const hits = new Map();
export function overLimit(name, who, max, minutes) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, h] of hits) if (h.until < now) hits.delete(k);
  if (hits.size > 20000) hits.clear();
  const key = `${name}|${who}`;
  const h = hits.get(key);
  if (!h || h.until < now) {
    hits.set(key, { n: 1, until: now + minutes * 60000 });
    return false;
  }
  h.n += 1;
  return h.n > max;
}

// Vercel sets these headers itself, so a visitor can't fake their address there.
const visitor = (request) =>
  request.headers.get("x-real-ip") || (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";

// Returns a refusal to send back, or null when the request may go on.
export function guard(request, name, max, minutes) {
  if (request.method === "POST" && !sameSite(request)) return Response.json({ error: "Not allowed." }, { status: 403 });
  if (overLimit(name, visitor(request), max, minutes))
    return Response.json(
      { error: "Too many tries. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(minutes * 60) } }
    );
  return null;
}

// A currency code from the browser, or US dollars.
export const currencyCode = (v) => (typeof v === "string" && /^[a-z]{3}$/i.test(v) ? v.toUpperCase() : "USD");
