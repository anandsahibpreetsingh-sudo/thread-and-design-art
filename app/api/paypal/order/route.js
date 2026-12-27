import { quote, cleanBuyer } from "../../../../lib/order";
import { paypal, paypalProblem } from "../../../../lib/paypal";
import { paypalValue } from "../../../../lib/currency";
import { guard, readJson, currencyCode } from "../../../../lib/guard";
import { SITE_URL } from "../../../seo";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const refused = guard(request, "paypal-order", 15, 10);
  if (refused) return refused;
  const body = (await readJson(request)) || {};
  const q = await quote(body.id, "paypal", currencyCode(body.currency), String(body.buyer?.country || "").trim().slice(0, 2));
  if (q.error) return Response.json({ error: q.error }, { status: 400 });
  const b = cleanBuyer(body.buyer);
  if (b.error) return Response.json({ error: b.error }, { status: 400 });
  const { lines, cart, title, amount, currency } = q;
  const single = lines.length === 1 && lines[0].qty === 1 ? lines[0].item : null;
  const buyer = b.buyer;
  const value = paypalValue(amount, currency);

  let r;
  try {
  r = await paypal("/v2/checkout/orders", {
    intent: "CAPTURE",
    purchase_units: [
      {
        reference_id: cart,
        custom_id: cart.slice(0, 127),
        description: title.slice(0, 127),
        amount: {
          currency_code: currency,
          value,
          breakdown: { item_total: { currency_code: currency, value } },
        },
        // PayPal rejects item prices that don't add up to the total, and converted prices are rounded on the total.
        items: single ? [
          {
            name: single.pageTitle.slice(0, 127),
            sku: single.id,
            url: `${SITE_URL}/product/${single.id}`,
            quantity: "1",
            category: "PHYSICAL_GOODS",
            unit_amount: { currency_code: currency, value },
          },
        ] : undefined,
        shipping: {
          name: { full_name: buyer.name },
          address: {
            address_line_1: buyer.line1,
            address_line_2: buyer.line2 || undefined,
            admin_area_2: buyer.city,
            admin_area_1: buyer.state || undefined,
            postal_code: buyer.postal,
            country_code: buyer.country,
          },
        },
      },
    ],
    application_context: {
      brand_name: "Thread and Design Art",
      shipping_preference: "SET_PROVIDED_ADDRESS",
      user_action: "PAY_NOW",
    },
    payer: { email_address: buyer.email },
  });
  } catch (e) {
    console.error("paypal create", e);
    return Response.json({ error: "PayPal is not available right now. Please pay by card or try again." }, { status: 503 });
  }
  if (!r.ok) {
    console.error("paypal create", paypalProblem(r));
    return Response.json({ error: "PayPal could not start the payment. Please check your address, or try card payment." }, { status: 502 });
  }
  return Response.json({ id: r.data.id });
}
