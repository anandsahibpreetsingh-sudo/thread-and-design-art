// Live exchange rates (units per 1 INR), cached for 6 hours. Server only.
import { DISPLAY_CURRENCIES } from "./currency";

export async function getRates() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/INR", { next: { revalidate: 21600 } });
    if (!res.ok) throw new Error(`rates ${res.status}`);
    const data = await res.json();
    if (data.result !== "success") throw new Error("rates result");
    const rates = {};
    for (const c of DISPLAY_CURRENCIES) if (data.rates?.[c]) rates[c] = data.rates[c];
    rates.INR = 1;
    return { rates, updated: data.time_last_update_utc || "" };
  } catch (e) {
    console.error("exchange rates unavailable", e);
    return { rates: { INR: 1 }, updated: "" };
  }
}
