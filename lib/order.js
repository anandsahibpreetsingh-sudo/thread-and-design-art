// Server-side order logic shared by the PayPal and Razorpay routes.
// The price is always worked out here from data/prices.js, never taken from the browser.
import { parseCart, cartText, cartInr, cartTotal, cartTitle } from "./cart";
import { chargeCurrency } from "./currency";
import { getRates } from "./rates";

// cart: a listing id, or a basket of them (see lib/cart.js).
// country: the shipping country, because some pieces cost less outside the US.
export async function quote(cart, gateway, viewing, country) {
  const { lines, left } = parseCart(cart);
  if (!lines.length) return { error: "This piece is not available to buy here. Please use the Etsy button." };
  // The checkout page removes unavailable pieces itself, so this means the basket changed since the page opened.
  if (left) return { error: "Something in your basket is no longer available. Please refresh the page." };
  const inr = cartInr(lines, country);
  let currency = gateway === "razorpay" && viewing === "INR" ? "INR" : chargeCurrency(gateway, viewing);
  const { rates } = await getRates();
  let amount = cartTotal(lines, currency, rates, country);
  if (!amount) {
    currency = gateway === "razorpay" ? "INR" : "USD";
    amount = cartTotal(lines, currency, rates, country);
  }
  if (!amount) return { error: "Prices are being updated. Please try again in a minute." };
  return { lines, cart: cartText(lines), title: cartTitle(lines), inr, currency, amount };
}

// Shipping details sent by the checkout form, trimmed and length-limited.
const FIELDS = ["name", "email", "phone", "line1", "line2", "city", "state", "postal", "country", "note"];
export function cleanBuyer(b = {}) {
  const out = {};
  if (!b || typeof b !== "object") b = {};
  // Every field stays on one line, so nobody can type extra lines such as "Paid: ..." into the order email.
  for (const f of FIELDS) out[f] = String(b[f] ?? "").replace(/[\s\p{Cc}]+/gu, " ").trim().slice(0, f === "note" ? 500 : 120);
  out.country = out.country.toUpperCase().slice(0, 2);
  const missing = ["name", "email", "line1", "city", "postal", "country"].filter((f) => !out[f]);
  if (missing.length) return { error: "Please fill in your name, email and full shipping address." };
  if (!/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(out.email)) return { error: "Please check your email address." };
  return { buyer: out };
}

export function addressText(b) {
  return [b.name, b.line1, b.line2, [b.city, b.state, b.postal].filter(Boolean).join(", "), b.country, b.phone && `Phone: ${b.phone}`, `Email: ${b.email}`]
    .filter(Boolean)
    .join("\n");
}

// Compares with the address saved on the Razorpay order, which is cut at 250 characters.
const plain = (s) => String(s).replace(/[\s,]+/g, " ").trim();
export const sameAddress = (buyer, saved) => plain(addressText(buyer).slice(0, 250)) === plain(saved);

// Optional: email the shop about each paid order (set RESEND_API_KEY in Vercel to turn on).
// PayPal and Razorpay also send their own payment emails to the shop.
export async function notifyShop({ gateway, paymentId, lines, amount, currency, buyer, warnings = [] }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const to = process.env.ORDER_EMAIL_TO || "threadanddesignart@gmail.com";
  const text = [
    `New website order (${gateway})`,
    "",
    ...warnings.flatMap((w) => [`PLEASE CHECK: ${w}`, ""]),
    ...lines.flatMap((l) => [
      `Item: ${l.qty > 1 ? `${l.qty} × ` : ""}${l.item.pageTitle}`,
      `Listing: https://www.etsy.com/listing/${l.id}  (remove it from Etsy if it was the only piece)`,
    ]),
    `Paid: ${amount} ${currency}`,
    `Payment ID: ${paymentId}`,
    "",
    "Ship to:",
    addressText(buyer),
    buyer.note ? `\nNote from buyer: ${buyer.note}` : "",
  ].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      // The same payment sent twice within a day makes only one email.
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `order-${paymentId}` },
      body: JSON.stringify({
        from: process.env.ORDER_EMAIL_FROM || "Thread and Design Art <onboarding@resend.dev>",
        to: [to],
        reply_to: buyer.email,
        subject: `${warnings.length ? "CHECK FIRST - " : ""}New order: ${cartTitle(lines) || paymentId}`.slice(0, 200),
        text,
      }),
    });
    if (!res.ok) console.error("order email failed", res.status, paymentId);
  } catch (e) {
    console.error("order email failed", e);
  }
}
