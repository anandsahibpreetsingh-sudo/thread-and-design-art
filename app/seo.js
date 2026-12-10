import { LISTINGS, imgUrl } from "./catalog";

// Switch this to the custom domain once it is connected in Vercel.
export const SITE_URL = "https://threadanddesignart.com";
export const SITE_NAME = "Thread and Design Art";

const TECH = {
  "Chain stitch":
    "Every loop is hand-worked with a hooked needle (ari) on a cotton base cloth, so the design is embroidered stitch by stitch rather than machine-woven.",
  "Hand-tufted":
    "It is hand-tufted by artisans, then carved and sheared by hand to give the pattern its soft, sculpted relief.",
  "Hand-knotted":
    "It is hand-knotted, one knot at a time, which gives a dense pile, crisp pattern detail and years of wear.",
  "Other handmade":
    "It is made by hand by skilled Kashmiri artisans using traditional methods.",
};

const CATEGORY_USE = {
  Rugs: "Suitable for living rooms, bedrooms, hallways and entryways; a handmade piece that adds warmth and texture to the floor.",
  "Cushion covers":
    "A hand-embroidered cover that adds colour and texture to a sofa, bed or reading chair.",
  Pashmina:
    "Light, soft and warm, to wear as a wrap, scarf or shawl through the cooler months.",
};

// Search phrases shoppers use for each category.
export const CATEGORY_KEYWORDS = {
  Rugs: ["Rugs", "Handmade Rugs", "Handmade Kashmiri Rugs", "Kashmiri Rugs", "Chain Stitch Rugs", "Hand-Tufted Rugs", "Vintage Rugs", "Area Rugs"],
  "Cushion covers": ["Cushions", "Cushion Covers", "Handmade Cushions", "Handmade Cushion Covers", "Chain Stitch Cushion Covers", "Embroidered Cushion Covers", "Kashmiri Cushion Covers", "Pillow Covers"],
  Pashmina: ["Pashmina", "Pashmina Shawls", "Handcrafted Pashmina Shawls", "Kashmiri Pashmina", "Pashmina Scarves"],
};

export const SITE_KEYWORDS = [
  "Rugs",
  "Handmade Rugs",
  "Cushions",
  "Cushion Covers",
  "Handmade Cushions",
  "Handmade Cushion Covers",
  "Handmade Kashmiri Rugs",
  "Kashmiri Rugs",
  "Chain Stitch Rugs",
  "Chain Stitch Cushion Covers",
  "Embroidered Cushion Covers",
  "Pashmina Shawls",
  "Kashmir Handicraft",
];

const CATEGORY_LINE = {
  Rugs: "Part of our collection of handmade rugs: Kashmiri rugs and area rugs made by hand.",
  "Cushion covers":
    "Part of our collection of handmade cushions and cushion covers: decorative cushion covers embroidered by hand.",
  Pashmina: "Part of our collection of handmade pashmina shawls from Kashmir.",
};

export function describe(item) {
  const bits = [];
  bits.push(
    `${item.title}. A handmade ${item.name.toLowerCase()} from Kashmir${
      item.material ? `, in ${item.material.toLowerCase()}` : ""
    }${item.size ? `, size ${item.size}` : ""}.`
  );
  if (CATEGORY_LINE[item.category]) bits.push(CATEGORY_LINE[item.category]);
  if (/namda/i.test(item.name))
    bits.push(
      "A namda is made by hand-felting layers of wool into a dense, soft mat; the design is then chain-stitched by hand with a hooked needle (ari), stitch by stitch."
    );
  else bits.push(TECH[item.technique] || TECH["Other handmade"]);
  if (item.era) bits.push("A vintage or antique-style piece with established character.");
  bits.push(CATEGORY_USE[item.category] || "");
  bits.push(
    "Custom sizes and colours are available on request. We ship worldwide and you check out securely on Etsy."
  );
  return bits.filter(Boolean).join(" ");
}

// Keyword collection page for each category (used for breadcrumbs and navigation).
export const COLLECTION_FOR = {
  Rugs: "/collections/kashmiri-rugs",
  "Cushion covers": "/collections/chain-stitch-cushion-covers",
  Pashmina: "/collections/pashmina-shawls",
};

export function shortTitle(item) {
  return item.pageTitle;
}

export function related(item, n = 4) {
  const same = LISTINGS.filter(
    (l) => l.id !== item.id && l.category === item.category && l.technique === item.technique
  );
  const pool = same.length >= n ? same : LISTINGS.filter((l) => l.id !== item.id && l.category === item.category);
  // deterministic spread so each page links to different neighbours
  const start = item.order % Math.max(pool.length, 1);
  const out = [];
  for (let i = 0; i < Math.min(n, pool.length); i++) out.push(pool[(start + i * 7) % pool.length]);
  return [...new Map(out.map((o) => [o.id, o])).values()];
}

export const productImage = (item) => imgUrl(item.images[0], "794xN");
