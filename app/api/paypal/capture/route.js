import { paypal } from "../../../../lib/paypal";
import { cleanBuyer, notifyShop } from "../../../../lib/order";
import { parseCart } from "../../../../lib/cart";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const orderID = String(body.orderID || "").replace(/[^A-Z0-9]/gi, "");
  if (!orderID) return Response.json({ error: "Missing order" }, { status: 400 });

  let r;
  try {
    r = await paypal(`/v2/checkout/orders/${orderID}/capture`);
  } catch (e) {
    console.error("paypal capture", e);
    return Response.json({ error: "PayPal is not available right now. You have not been charged." }, { status: 503 });
  }
  const cap = r.data?.purchase_units?.[0]?.payments?.captures?.[0];
  if (!r.ok || r.data.status !== "COMPLETED" || !cap) {
    console.error("paypal capture", r.status, JSON.stringify(r.data));
    const declined = r.data?.details?.some?.((d) => d.issue === "INSTRUMENT_DECLINED");
    return Response.json({ error: declined ? "declined" : "PayPal could not complete the payment." }, { status: 402 });
  }

  const unit = r.data.purchase_units[0];
  const { lines } = parseCart(unit.reference_id || cap.custom_id);
  const b = cleanBuyer(body.buyer);
  if (lines.length && b.buyer) {
    await notifyShop({
      gateway: "PayPal",
      paymentId: cap.id,
      lines,
      amount: cap.amount.value,
      currency: cap.amount.currency_code,
      buyer: b.buyer,
    });
  }
  return Response.json({ ok: true, ref: cap.id });
}
