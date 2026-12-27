"use client";
// Visitor currency: detected from their country, changeable with the currency picker.
import { createContext, useContext, useEffect, useState } from "react";
import { convert, formatMoney, DISPLAY_CURRENCIES } from "../lib/currency";
import { priceFor } from "../lib/region";

const Ctx = createContext({ currency: "INR", rates: { INR: 1 }, country: "", ready: false, setCurrency: () => {} });

const KEY = "tda-currency";
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const write = (v) => {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
};

export function CurrencyProvider({ children }) {
  const [state, setState] = useState({ currency: "INR", rates: { INR: 1 }, country: "", ready: false });

  useEffect(() => {
    let alive = true;
    fetch("/api/geo")
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        const saved = read();
        const currency = saved && d.rates[saved] ? saved : d.currency;
        setState({ currency, rates: d.rates, country: d.country, ready: true });
      })
      .catch(() => alive && setState((s) => ({ ...s, ready: true })));
    return () => {
      alive = false;
    };
  }, []);

  const setCurrency = (c) => {
    write(c);
    setState((s) => ({ ...s, currency: c }));
  };

  return <Ctx.Provider value={{ ...state, setCurrency }}>{children}</Ctx.Provider>;
}

export const useCurrency = () => useContext(Ctx);

// Price in the visitor's currency. id = the listing; full = price before a sale.
// shipTo: the country in the checkout address; without it the visitor's own country is used.
// qty: how many of the piece; the price is rounded before multiplying, as in lib/cart.js.
export function Price({ id, full, qty = 1, shipTo, className = "" }) {
  const { currency, rates, ready, country } = useCurrency();
  const inr = priceFor(id, shipTo || country);
  if (!inr) return null;
  const cur = rates[currency] ? currency : "INR";
  const now = convert(inr, cur, rates) * qty;
  const was = full && full > inr ? convert(full, cur, rates) : null;
  const off = was ? Math.round((1 - inr / full) * 100) : 0;
  return (
    <span className={"price " + className} style={ready ? undefined : { visibility: "hidden" }}>
      <strong>{formatMoney(now, cur)}</strong>
      {was && (
        <>
          {" "}
          <s className="pd-was">{formatMoney(was, cur)}</s> <span className="pd-off">{off}% off</span>
        </>
      )}
    </span>
  );
}

// Rupee price beside a converted one. Google Shopping lists our prices in rupees and expects to find them on the page.
export function InrPrice({ id, inr: total }) {
  const { currency, rates, ready, country } = useCurrency();
  const inr = total || priceFor(id, country);
  if (!inr || !ready || currency === "INR" || !rates[currency]) return null;
  return <span className="inr-ref">{formatMoney(inr, "INR")} INR</span>;
}

export function CurrencyPicker({ className = "" }) {
  const { currency, rates, setCurrency } = useCurrency();
  const options = DISPLAY_CURRENCIES.filter((c) => rates[c]);
  if (options.length < 2) return null;
  return (
    <label className={"cur-pick " + className}>
      <span className="sr-only">Currency</span>
      <select value={currency} onChange={(e) => setCurrency(e.target.value)} aria-label="Currency">
        {options.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </label>
  );
}
