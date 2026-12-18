// Shared by the browser and the server, so the price a visitor sees is the price they are charged.
// Shop prices are stored in Indian rupees (data/prices.js) and converted at live exchange rates.

// Currencies each payment gateway can charge in.
export const PAYPAL_CURRENCIES = [
  "USD", "EUR", "GBP", "AUD", "CAD", "CHF", "SGD", "NZD", "HKD", "SEK", "NOK", "DKK",
  "JPY", "PLN", "CZK", "MXN", "ILS", "THB", "PHP", "MYR", "HUF",
];
export const RAZORPAY_CURRENCIES = [
  "INR", "USD", "EUR", "GBP", "AUD", "CAD", "SGD", "AED", "CHF", "NZD", "HKD", "SEK", "NOK",
  "DKK", "SAR", "QAR", "MYR", "ZAR",
];

// Currencies a visitor can see prices in. Anything else is shown in US dollars.
export const DISPLAY_CURRENCIES = [...new Set(["INR", ...RAZORPAY_CURRENCIES, ...PAYPAL_CURRENCIES])];

const ZERO_DECIMAL = ["JPY", "HUF"];

const EURO = ["AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES", "MC", "SM", "VA", "AD", "ME", "XK"];
const BY_COUNTRY = {
  IN: "INR", US: "USD", GB: "GBP", AU: "AUD", CA: "CAD", CH: "CHF", LI: "CHF", SG: "SGD", NZ: "NZD",
  HK: "HKD", SE: "SEK", NO: "NOK", DK: "DKK", JP: "JPY", PL: "PLN", CZ: "CZK", MX: "MXN", IL: "ILS",
  TH: "THB", PH: "PHP", MY: "MYR", HU: "HUF", AE: "AED", SA: "SAR", QA: "QAR", ZA: "ZAR",
};
EURO.forEach((c) => (BY_COUNTRY[c] = "EUR"));

export function currencyForCountry(country) {
  const c = BY_COUNTRY[(country || "").toUpperCase()];
  return c && DISPLAY_CURRENCIES.includes(c) ? c : "USD";
}

// rates: units of each currency per 1 INR.
// Prices are rounded to whole units, so a buyer sees "$1,045", not "$1,044.73".
export function convert(inr, currency, rates) {
  if (currency === "INR") return Math.round(inr);
  const r = rates?.[currency];
  if (!r) return null;
  return Math.round(inr * r);
}

export function formatMoney(amount, currency) {
  if (amount == null) return "";
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}

// Amount string for PayPal ("1045.00", or "1045" for zero-decimal currencies).
export const paypalValue = (amount, currency) => (ZERO_DECIMAL.includes(currency) ? String(amount) : amount.toFixed(2));
// Razorpay wants the smallest unit (paise, cents).
export const razorpayUnits = (amount) => amount * 100;

// Which currency a gateway will charge, given what the visitor is viewing.
export function chargeCurrency(gateway, viewing) {
  const list = gateway === "paypal" ? PAYPAL_CURRENCIES : RAZORPAY_CURRENCIES;
  return list.includes(viewing) ? viewing : "USD";
}
