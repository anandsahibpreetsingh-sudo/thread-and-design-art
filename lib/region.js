// Price for the country a piece ships to. Most listings cost the same everywhere;
// those in OUTSIDE_US (data/prices.js) cost less outside the United States.
// While the country is unknown the US price is used, so nobody is ever charged more than they were shown.
import { PRICES, OUTSIDE_US } from "../data/prices";

export const isUS = (country) => !country || ["US", "PR"].includes(String(country).toUpperCase());
export const priceFor = (id, country) => (isUS(country) ? PRICES[id] : OUTSIDE_US[id] || PRICES[id]);
