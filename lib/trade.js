// Trade & bulk orders: minimums, form options and checks shared by the page and the server.
export const MIN_PIECES = 5;
export const MIN_COVERS = 10;

export const PRODUCTS = ["Rugs", "Runners", "Cushion covers", "Wall hangings", "Pashmina shawls", "Suzani jackets", "Quilts", "Throws", "Custom design"];
export const BUSINESS_TYPES = ["Interior designer", "Shop or boutique", "Hotel, villa or rental", "Architect or developer", "Importer or distributor", "Corporate or gifting", "Other"];

// Category in the catalogue -> product tick box on the form.
export const productFor = (item) =>
  item.category === "Pashmina" ? "Pashmina shawls"
  : item.category === "Quilts" ? "Quilts"
  : item.category === "Jackets" ? "Suzani jackets"
  : item.category === "Rugs" && /runner/i.test(item.title) ? "Runners"
  : item.category;

// Designers and architects often need one piece for one room.
export const DESIGN_TRADE = ["Interior designer", "Architect or developer"];

export const minimumFor = (products, business) =>
  DESIGN_TRADE.includes(business) ? 1 : (products.length === 1 && products[0] === "Cushion covers" ? MIN_COVERS : MIN_PIECES);

const LIMITS = { name: 120, email: 160, phone: 40, country: 80, business: 60, sizes: 300, date: 10, message: 1500 };

export function cleanRequest(b = {}) {
  const r = {};
  // Single-line fields lose line breaks; the message keeps them.
  for (const [f, n] of Object.entries(LIMITS)) {
    const v = String(b[f] ?? "").trim().slice(0, n);
    r[f] = f === "message" ? v : v.replace(/[\s\p{Cc}]+/gu, " ");
  }
  r.products = Array.isArray(b.products) ? PRODUCTS.filter((p) => b.products.includes(p)) : [];
  r.quantity = Math.floor(Number(b.quantity)) || 0;
  r.piece = /^\d{6,14}$/.test(String(b.piece ?? "")) ? String(b.piece) : "";
  if (!BUSINESS_TYPES.includes(r.business)) r.business = "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) r.date = "";
  if (!r.name || !r.country || !r.business) return { error: "Please fill in your name, country and type of business." };
  if (!/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(r.email)) return { error: "Please check your email address." };
  if (!r.products.length) return { error: "Please choose at least one product." };
  const min = minimumFor(r.products, r.business);
  if (r.quantity < min || r.quantity > 100000) return { error: `Please enter a quantity of ${min} or more.` };
  return { request: r };
}
