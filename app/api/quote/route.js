// Price the checkout page shows on each payment button, in the currency that gateway will charge.
import { quote } from "../../../lib/order";
import { guard, currencyCode } from "../../../lib/guard";
import { PAY } from "../../../lib/pay";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const refused = guard(request, "quote", 60, 1);
  if (refused) return refused;
  const u = new URL(request.url);
  const id = u.searchParams.get("id") || "";
  const viewing = currencyCode(u.searchParams.get("currency"));
  const country = (u.searchParams.get("country") || "").trim().slice(0, 2);
  const out = {};
  let error = "";
  for (const g of ["paypal", "razorpay"]) {
    if (!PAY[g]) continue;
    // Buyers in India pay in rupees by Razorpay; PayPal is not offered to them.
    if (g === "paypal" && viewing === "INR") continue;
    const q = await quote(id, g, viewing, country);
    if (q.error) error = q.error;
    else out[g] = { amount: q.amount, currency: q.currency };
  }
  if (!Object.keys(out).length) return Response.json({ error: error || "Online payment is not available." }, { status: 400 });
  return Response.json(out, { headers: { "Cache-Control": "no-store" } });
}
