import { paypal, paypalProblem } from "../../../../lib/paypal";
import { cleanBuyer, notifyShop } from "../../../../lib/order";
import { parseCart, cartTotal } from "../../../../lib/cart";
import { getRates } from "../../../../lib/rates";
import { guard, readJson } from "../../../../lib/guard";

export const dynamic = "force-dynamic";

const DAY = 24 * 60 * 60 * 1000;
const squash = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export async function POST(request) {
  const refused = guard(request, "paypal-capture", 20, 10);
  if (refused) return refused;
  const body = (await readJson(request)) || {};
  const orderID = String(body.orderID || "").replace(/[^A-Z0-9]/gi, "").slice(0, 40);
  if (!orderID) return Response.json({ error: "Missing order" }, { status: 400 });

  let r;
  let lines;
  try {
    // PayPal's browser script can also create orders, with any amount in them. So before taking the money,
    // check that the order holds our own basket at our own price (5% leeway, as exchange rates move).
    // Some pieces cost less outside the US, so the price follows the shipping address on the order.
    const found = await paypal(`/v2/checkout/orders/${orderID}`, undefined, "GET");
    const unit = found.data?.purchase_units?.[0];
    const cart = parseCart(unit?.reference_id);
    lines = cart.lines;
    const { rates } = await getRates();
    const due = lines.length ? cartTotal(lines, unit.amount?.currency_code, rates, unit.shipping?.address?.country_code) : null;
    // The money may already be taken, if the answer to an earlier try never reached the buyer's browser.
    const paid = found.data?.status === "COMPLETED";
    if (!found.ok || found.data.purchase_units.length !== 1 || cart.left || !due || !(Number(unit.amount.value) >= due * 0.95)) {
      console.error("paypal capture refused", paypalProblem(found));
      return Response.json({ error: paid ? "unconfirmed" : "This payment could not be checked. You have not been charged. Please start again." }, { status: 400 });
    }
    r = paid ? found : await paypal(`/v2/checkout/orders/${orderID}/capture`);
  } catch (e) {
    console.error("paypal capture", e);
    return Response.json({ error: "unconfirmed" }, { status: 503 });
  }
  const cap = r.data?.purchase_units?.[0]?.payments?.captures?.[0];
  if (!r.ok || r.data.status !== "COMPLETED" || !cap) {
    console.error("paypal capture", paypalProblem(r));
    const declined = r.data?.details?.some?.((d) => d.issue === "INSTRUMENT_DECLINED");
    return Response.json({ error: declined ? "declined" : "PayPal could not complete the payment." }, { status: 402 });
  }

  // An old payment sent again must not look like a new order.
  if (cap.create_time && Date.now() - Date.parse(cap.create_time) > DAY) return Response.json({ ok: true, ref: cap.id });

  const { buyer } = cleanBuyer(body.buyer);
  if (buyer) {
    const warnings = [];
    if (cap.status !== "COMPLETED") warnings.push(`PayPal shows this payment as ${cap.status}. Wait until it is completed before sending anything.`);
    const to = r.data.purchase_units[0].shipping;
    if (to?.address && (squash(to.address.address_line_1) !== squash(buyer.line1) || squash(to.address.postal_code) !== squash(buyer.postal)))
      warnings.push("The address below is different from the one on the PayPal payment. Send only to the address PayPal shows.");
    await notifyShop({
      gateway: "PayPal",
      paymentId: cap.id,
      lines,
      amount: cap.amount.value,
      currency: cap.amount.currency_code,
      buyer,
      warnings,
    });
  }
  return Response.json({ ok: true, ref: cap.id });
}
