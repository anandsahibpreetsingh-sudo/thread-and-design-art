// Product feed for the Facebook and Instagram shop: https://threadanddesignart.com/meta-feed.xml
// The shop sells to the US, so prices are in dollars, converted at the same rate the checkout uses.
// Meta reads this every hour and compares it with the checkout, so the two must always agree.
import { productFeed } from "../feed";
import { getRates } from "../../lib/rates";
import { convert } from "../../lib/currency";

export const dynamic = "force-dynamic";

export async function GET() {
  const { rates } = await getRates();
  // Without a rate, fail: Meta then keeps the prices it already has.
  if (!rates.USD) return new Response("Exchange rate unavailable", { status: 503 });
  return productFeed((inr) => `${convert(inr, "USD", rates)}.00 USD`);
}
