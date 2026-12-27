import crypto from "crypto";
import { cleanBuyer, notifyShop, sameAddress } from "../../../../lib/order";
import { parseCart } from "../../../../lib/cart";
import { guard, readJson } from "../../../../lib/guard";

export const dynamic = "force-dynamic";

const DAY = 24 * 60 * 60;

async function razorpayGet(path, secret) {
  try {
    const res = await fetch(`https://api.razorpay.com/v1/${path}`, {
      headers: { Authorization: "Basic " + Buffer.from(`${process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}:${secret}`).toString("base64") },
      cache: "no-store",
    });
    if (res.ok) return await res.json();
    console.error("razorpay read", res.status);
  } catch (e) {
    console.error("razorpay read", e);
  }
  return null;
}

export async function POST(request) {
  const refused = guard(request, "razorpay-verify", 20, 10);
  if (refused) return refused;
  const body = (await readJson(request)) || {};
  const { razorpay_order_id: order, razorpay_payment_id: payment, razorpay_signature: sig } = body;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (![order, payment, sig].every((v) => typeof v === "string" && v) || !secret)
    return Response.json({ error: "Missing payment details" }, { status: 400 });

  const expected = crypto.createHmac("sha256", secret).update(`${order}|${payment}`).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(sig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return Response.json({ error: "Payment could not be verified." }, { status: 400 });
  }

  // What was bought and what was paid come from Razorpay, never from the browser: the basket is on the order
  // our server created, so nobody can pay for a cushion cover and have a rug listed in the order email.
  const [pay, ord] = await Promise.all([
    razorpayGet(`payments/${encodeURIComponent(payment)}`, secret),
    razorpayGet(`orders/${encodeURIComponent(order)}`, secret),
  ]);
  if (pay && (pay.order_id !== order || !["authorized", "captured"].includes(pay.status)))
    return Response.json({ error: "Payment could not be verified." }, { status: 400 });

  // An old payment sent again must not look like a new order.
  if (pay?.created_at && Date.now() / 1000 - pay.created_at > DAY) return Response.json({ ok: true, ref: payment });

  const { lines } = parseCart(ord?.notes?.listing);
  const { buyer } = cleanBuyer(body.buyer);
  const warnings = [];
  if (!pay || !ord || !lines.length) warnings.push("The details could not be read back from Razorpay. Check this payment in the Razorpay dashboard before sending anything.");
  if (buyer && ord?.notes?.ship_to && !sameAddress(buyer, ord.notes.ship_to))
    warnings.push(`The address below is different from the one given before paying. Check with the buyer before sending. Address before paying:\n${ord.notes.ship_to}`);
  if (buyer) {
    await notifyShop({
      gateway: "Razorpay",
      paymentId: payment,
      lines,
      amount: pay?.amount ? pay.amount / 100 : "not confirmed",
      currency: pay?.currency || "",
      buyer,
      warnings,
    });
  }
  return Response.json({ ok: true, ref: payment });
}
