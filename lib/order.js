// Server-side order logic shared by the PayPal and Razorpay routes.
// The price is always worked out here from data/prices.js, never taken from the browser.
import { byId } from "../app/catalog";
import { PRICES } from "../data/prices";
import { convert, chargeCurrency } from "./currency";
import { getRates } from "./rates";

export async function quote(id, gateway, viewing) {
  const item = byId[id];
  const inr = PRICES[id];
  if (!item || !inr || item.sold) return { error: "This piece is not available to buy here. Please use the Etsy button." };
  let currency = gateway === "razorpay" && viewing === "INR" ? "INR" : chargeCurrency(gateway, viewing);
  const { rates } = await getRates();
  let amount = convert(inr, currency, rates);
  if (!amount) {
    currency = gateway === "razorpay" ? "INR" : "USD";
    amount = convert(inr, currency, rates);
  }
  if (!amount) return { error: "Prices are being updated. Please try again in a minute." };
  return { item, inr, currency, amount };
}

// Shipping details sent by the checkout form, trimmed and length-limited.
const FIELDS = ["name", "email", "phone", "line1", "line2", "city", "state", "postal", "country", "note"];
export function cleanBuyer(b = {}) {
  const out = {};
  for (const f of FIELDS) out[f] = String(b[f] ?? "").trim().slice(0, f === "note" ? 500 : 120);
  out.country = out.country.toUpperCase().slice(0, 2);
  const missing = ["name", "email", "line1", "city", "postal", "country"].filter((f) => !out[f]);
  if (missing.length) return { error: "Please fill in your name, email and full shipping address." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(out.email)) return { error: "Please check your email address." };
  return { buyer: out };
}

export function addressText(b) {
  return [b.name, b.line1, b.line2, [b.city, b.state, b.postal].filter(Boolean).join(", "), b.country, b.phone && `Phone: ${b.phone}`, `Email: ${b.email}`]
    .filter(Boolean)
    .join("\n");
}

// Optional: email the shop about each paid order (set RESEND_API_KEY in Vercel to turn on).
// PayPal and Razorpay also send their own payment emails to the shop.
export async function notifyShop({ gateway, paymentId, item, amount, currency, buyer }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const to = process.env.ORDER_EMAIL_TO || "threadanddesignart@gmail.com";
  const text = [
    `New website order (${gateway})`,
    "",
    `Item: ${item.pageTitle}`,
    `Listing: https://www.etsy.com/listing/${item.id}  (remove it from Etsy if it was the only piece)`,
    `Paid: ${amount} ${currency}`,
    `Payment ID: ${paymentId}`,
    "",
    "Ship to:",
    addressText(buyer),
    buyer.note ? `\nNote from buyer: ${buyer.note}` : "",
  ].join("\n");
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ORDER_EMAIL_FROM || "Thread and Design Art <onboarding@resend.dev>",
        to: [to],
        reply_to: buyer.email,
        subject: `New order: ${item.pageTitle}`,
        text,
      }),
    });
  } catch (e) {
    console.error("order email failed", e);
  }
}
