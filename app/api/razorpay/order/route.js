import { quote, cleanBuyer, addressText } from "../../../../lib/order";
import { RAZORPAY_INTL } from "../../../../lib/pay";
import { razorpayUnits } from "../../../../lib/currency";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const q = await quote(body.id, "razorpay", (body.currency || "USD").toUpperCase(), String(body.buyer?.country || "").trim().slice(0, 2));
  if (q.error) return Response.json({ error: q.error }, { status: 400 });
  const b = cleanBuyer(body.buyer);
  if (b.error) return Response.json({ error: b.error }, { status: 400 });
  if (b.buyer.country !== "IN" && !RAZORPAY_INTL)
    return Response.json({ error: "Card payment is not available for your country yet. Please buy on Etsy." }, { status: 400 });
  const id = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!id || !secret) return Response.json({ error: "Card payment is not set up yet." }, { status: 503 });

  const { lines, cart, title, amount, currency } = q;
  const buyer = b.buyer;
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: razorpayUnits(amount),
      currency,
      receipt: `tda-${lines[0].id}-${Date.now().toString(36)}`.slice(0, 40),
      // Notes show in the Razorpay dashboard next to the payment (each value max 256 characters).
      notes: {
        listing: cart,
        item: title.slice(0, 250),
        ship_to: addressText(buyer).slice(0, 250),
        buyer_note: buyer.note.slice(0, 250),
      },
    }),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error("razorpay order", res.status, JSON.stringify(data));
    return Response.json({ error: "Payment could not start. Please try again, or buy on Etsy." }, { status: 502 });
  }
  return Response.json({ orderId: data.id, amount: data.amount, currency: data.currency, key: id });
}
