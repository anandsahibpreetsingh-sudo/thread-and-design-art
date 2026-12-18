// Tells the browser which currency to show: from the visitor's country (Vercel's geo header),
// plus today's exchange rates.
import { currencyForCountry } from "../../../lib/currency";
import { getRates } from "../../../lib/rates";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const country = request.headers.get("x-vercel-ip-country") || "";
  const { rates, updated } = await getRates();
  let currency = currencyForCountry(country);
  if (!rates[currency]) currency = rates.USD ? "USD" : "INR";
  return Response.json(
    { country, currency, rates, updated },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
