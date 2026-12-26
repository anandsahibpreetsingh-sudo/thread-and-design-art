import crypto from "crypto";
import { cleanBuyer, notifyShop } from "../../../../lib/order";
import { parseCart } from "../../../../lib/cart";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { razorpay_order_id: order, razorpay_payment_id: payment, razorpay_signature: sig } = body;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!order || !payment || !sig || !secret) return Response.json({ error: "Missing payment details" }, { status: 400 });

  const expected = crypto.createHmac("sha256", secret).update(`${order}|${payment}`).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(sig));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return Response.json({ error: "Payment could not be verified." }, { status: 400 });
  }

  // Read the payment back from Razorpay for the real amount (and the listing id stored in the order notes).
  let pay = {};
  try {
    const res = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(payment)}`, {
      headers: { Authorization: "Basic " + Buffer.from(`${process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}:${secret}`).toString("base64") },
      cache: "no-store",
    });
    if (res.ok) pay = await res.json();
  } catch {}
  if (pay.order_id && pay.order_id !== order) return Response.json({ error: "Payment could not be verified." }, { status: 400 });

  const { lines } = parseCart(pay.notes?.listing || body.id);
  const c = cleanBuyer(body.buyer);
  if (lines.length && c.buyer) {
    await notifyShop({
      gateway: "Razorpay",
      paymentId: payment,
      lines,
      amount: pay.amount ? pay.amount / 100 : "",
      currency: pay.currency || "",
      buyer: c.buyer,
    });
  }
  return Response.json({ ok: true, ref: payment });
}
