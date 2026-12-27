// A basket written as text: "4332018119" is one piece, "4332018119:2,4647015883" is two of the first and one of the second.
// Used in checkout links (?id=... from our product pages, ?products=... from Facebook and Instagram shops)
// and stored on the payment, so both the browser and the server read baskets the same way.
import { byId } from "../app/catalog";
import { PRICES } from "../data/prices";
import { convert } from "./currency";
import { priceFor } from "./region";

const MAX_LINES = 15; // keeps the basket text within the 256 characters Razorpay and PayPal allow
const MAX_QTY = 20;

export const canBuy = (id) => Object.hasOwn(byId, id) && !!PRICES[id] && !byId[id].sold;

// Returns { lines: [{ id, item, qty }], left: how many entries were left out }.
export function parseCart(text) {
  const lines = [];
  let left = 0;
  for (const entry of String(text || "").slice(0, 2000).split(",").filter(Boolean)) {
    const [rawId, rawQty = "1"] = entry.trim().split(":");
    const id = rawId.trim();
    const qty = /^\d{1,3}$/.test(rawQty.trim()) ? Number(rawQty) : 0;
    const same = lines.find((l) => l.id === id);
    if (!canBuy(id) || qty < 1 || qty > MAX_QTY || (same && same.qty + qty > MAX_QTY) || (!same && lines.length >= MAX_LINES)) left += 1;
    else if (same) same.qty += qty;
    else lines.push({ id, item: byId[id], qty });
  }
  return { lines, left };
}

export const cartText = (lines) => lines.map((l) => (l.qty > 1 ? `${l.id}:${l.qty}` : l.id)).join(",");
// country: where the order ships to (see lib/region.js).
export const cartInr = (lines, country) => lines.reduce((sum, l) => sum + priceFor(l.id, country) * l.qty, 0);
// Total in a currency. Each price is rounded before adding up, so the total is exactly the sum of the prices shown.
// null when there is no exchange rate for the currency.
export function cartTotal(lines, currency, rates, country) {
  let sum = 0;
  for (const l of lines) {
    const each = convert(priceFor(l.id, country), currency, rates);
    if (!each) return null;
    sum += each * l.qty;
  }
  return sum;
}
export const cartTitle = (lines) => lines.map((l) => (l.qty > 1 ? `${l.qty} × ` : "") + l.item.pageTitle).join("; ");
