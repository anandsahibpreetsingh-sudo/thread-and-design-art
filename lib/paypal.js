// PayPal Orders API (server only). PAYPAL_ENV=sandbox for testing, live for real payments.
const base = () =>
  (process.env.PAYPAL_ENV || "live") === "sandbox" ? "https://api-m.sandbox.paypal.com" : "https://api-m.paypal.com";

async function token() {
  const id = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error("PayPal keys are not set");
  const res = await fetch(`${base()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal auth failed: ${data.error_description || res.status}`);
  return data.access_token;
}

// What went wrong, without the buyer's name and address that PayPal's full answer contains.
export const paypalProblem = (r) =>
  JSON.stringify({ status: r.status, name: r.data?.name, issues: r.data?.details?.map?.((d) => d.issue), id: r.data?.debug_id });

export async function paypal(path, body, method = "POST") {
  const t = await token();
  const res = await fetch(`${base()}${path}`, {
    method,
    headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json", Prefer: "return=representation" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}
