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
  "Hand-embroidered":
    "The Suzani embroidery is worked entirely by hand in chain stitch and couching, thread laid along a hand-drawn outline and held with tiny stitches, so every jacket is one of a kind.",
  "Block print":
    "The cotton is printed by hand with carved wooden blocks: a background block (gadh), an outline block (rekh) and a filler block (datta).",
  "Other handmade":
    "It is made by hand by skilled Kashmiri artisans using traditional methods.",
};

const CATEGORY_USE = {
  Rugs: "Suitable for living rooms, bedrooms, hallways and entryways; a handmade piece that adds warmth and texture to the floor.",
  "Cushion covers":
    "A hand-embroidered cover that adds colour and texture to a sofa, bed or reading chair.",
  Pashmina:
    "Light, soft and warm, to wear as a wrap, scarf or shawl through the cooler months.",
  "Wall hangings":
    "Textile art for a living room, bedroom, hallway or nursery wall.",
  Quilts:
    "Use it as a quilt, a bedspread or a throw over a sofa or reading chair.",
  Throws:
    "Drape it over a sofa, an armchair or the foot of a bed.",
  Jackets:
    "An open-front statement jacket to layer over a sweater, shirt or dress through autumn and winter.",
};

// Search phrases shoppers use for each category.
// Includes high-volume Google searches (area rugs, runner rugs, wool rugs, custom rugs,
// cushion covers, pillow covers, throw / decorative pillow covers).
export const CATEGORY_KEYWORDS = {
  Rugs: ["Rugs", "Handmade Rugs", "Handmade Kashmiri Rugs", "Kashmiri Rugs", "Chain Stitch Rugs", "Hand-Tufted Rugs", "Vintage Rugs", "Area Rugs", "Custom Rugs", "Luxury Rugs", "Unique Rugs"],
  "Cushion covers": ["Cushions", "Cushion Covers", "Handmade Cushions", "Handmade Cushion Covers", "Chain Stitch Cushion Covers", "Embroidered Cushion Covers", "Kashmiri Cushion Covers", "Pillow Covers", "Throw Pillow Covers", "Decorative Pillow Covers", "Embroidered Pillow Covers"],
  Pashmina: ["Pashmina", "Pashmina Shawls", "Handcrafted Pashmina Shawls", "Kashmiri Pashmina", "Pashmina Scarves"],
  "Wall hangings": ["Wall Hanging", "Embroidered Wall Hanging", "Kashmiri Wall Hanging", "Embroidered Tapestry", "Tree of Life Wall Hanging", "Textile Wall Art"],
  Quilts: ["Block Print Quilt", "Hand Block Print Quilt", "Cotton Quilt", "Reversible Quilt", "Jaipuri Razai", "Handmade Quilt", "Indian Quilt", "Cotton Throw Blanket", "Quilted Throw", "Block Print Bedspread"],
  Throws: ["Cotton Throw", "Cotton Throw Blanket", "Sofa Throw", "Block Print Throw", "Dabu Print Throw", "Handmade Throw", "Throw with Tassels", "Boho Throw Blanket", "Indian Block Print"],
  Jackets: ["Suzani Jacket", "Velvet Suzani Jacket", "Velvet Jacket Women", "Embroidered Jacket", "Embroidered Coat", "Boho Velvet Coat", "Hand Embroidered Jacket", "Statement Jacket", "Wearable Art"],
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
  "Area Rugs",
  "Runner Rugs",
  "Wool Rugs",
  "Silk Rugs",
  "Vintage Rugs",
  "Custom Rugs",
  "Chain Stitch Cushion Covers",
  "Embroidered Cushion Covers",
  "Pillow Covers",
  "Throw Pillow Covers",
  "Decorative Pillow Covers",
  "Pashmina Shawls",
  "Velvet Suzani Jackets",
  "Block Print Quilts",
  "Cotton Quilts",
  "Cotton Throws",
  "Embroidered Velvet Jackets",
  "Kashmir Handicraft",
];

// Search terms that truthfully describe this particular item.
export function itemKeywords(item) {
  const generic = ["Chain Stitch Rugs", "Hand-Tufted Rugs", "Vintage Rugs", "Chain Stitch Cushion Covers"];
  const k = (CATEGORY_KEYWORDS[item.category] || []).filter((w) => !generic.includes(w));
  if (item.technique === "Chain stitch" && !["Wall hangings", "Quilts"].includes(item.category)) k.push(item.category === "Rugs" ? "Chain Stitch Rugs" : "Chain Stitch Cushion Covers");
  if (item.technique === "Hand-tufted" && item.category === "Rugs") k.push("Hand-Tufted Rugs");
  if (item.technique === "Hand-knotted" && item.category === "Rugs") k.push("Hand-Knotted Rugs");
  if (item.era && item.category === "Rugs") k.push("Vintage Rugs");
  const m = (item.material || "").toLowerCase();
  if (item.category === "Rugs") {
    if (/runner/i.test(item.name)) k.push("Runner Rugs", "Hallway Runners");
    if (/wool/.test(m)) k.push("Wool Rugs", "Wool Area Rugs");
    if (/silk/.test(m)) k.push("Silk Rugs");
    if (/bohemian|boho|suzani|kilim/i.test(item.title)) k.push("Boho Rugs", "Bohemian Rugs");
  }
  if (item.category === "Wall hangings") {
    if (/silk/.test(m)) k.push("Silk Wall Hanging");
    if (/wool/.test(m)) k.push("Wool Wall Hanging");
  }
  if (item.category === "Cushion covers") {
    if (/silk/.test(m)) k.push("Silk Cushion Covers");
    if (/wool/.test(m)) k.push("Wool Cushion Covers");
  }
  return [...new Set(k)];
}

function categoryLine(item) {
  const m = (item.material || "").toLowerCase();
  if (item.category === "Rugs") {
    const runner = /runner/i.test(item.name);
    const kind = runner ? "runner rug for hallways" : "area rug";
    const mat = /wool/.test(m) && /silk/.test(m) ? "wool and silk " : /wool/.test(m) ? "wool " : /silk/.test(m) ? "silk " : "";
    return `Part of our collection of handmade rugs: a ${mat}${kind} made by hand in ${fromKashmir(item) ? "Kashmir" : "India"}, and available as a custom rug in your size and colours.`;
  }
  if (item.category === "Cushion covers")
    return "Part of our collection of handmade cushions and cushion covers: decorative pillow covers and throw pillow covers, embroidered by hand.";
  if (item.category === "Pashmina") return "Part of our collection of handmade pashmina shawls from Kashmir.";
  if (item.category === "Wall hangings") return "Part of our collection of wall hangings, embroidered by hand in Kashmir.";
  if (item.category === "Quilts") return "Part of our collection of hand block printed cotton quilts, made by hand in Jaipur, India.";
  if (item.category === "Throws") return "Part of our collection of cotton throws, printed by hand in India.";
  if (item.category === "Jackets") return "Part of our collection of handmade velvet Suzani jackets, hand-embroidered in India.";
  return "";
}

// Facts that follow the hand-written sentence for a listing in data/details.js.
function detailLines(item) {
  const mat = (item.material || "").toLowerCase();
  const size = item.size ? ` It measures ${item.size.replace(" ft", " feet").replace(" in", " inches")}.` : "";
  const made = "Other sizes and colours can be made to order, and we ship worldwide.";
  if (item.category === "Cushion covers") {
    const pair = /pair|set of 2/i.test(item.title);
    const each = item.size ? `${pair ? " Each cover" : " The cover"} measures ${item.size.replace(" in", " inches")}.` : "";
    return [
      `${pair ? "Sold as a pair of handmade cushion covers" : "A single handmade cushion cover"}, embroidered in ${mat ? mat + " " : ""}chain stitch by artisans in Kashmir.${each}`,
      "Each loop is worked by hand with a hooked needle (ari), so small variations are part of the charm.",
      made,
    ];
  }
  // The new silk pieces all have loops and tassels; the older ones vary, so their text does not promise them.
  if (item.category === "Wall hangings" && !/^silk wall hanging/i.test(item.title))
    return [
      `Embroidered by hand in Kashmir in ${mat ? mat + " " : ""}chain stitch on a cotton base, one small loop at a time.${size.replace("It measures", "It measures about")}`,
      "Hang it on a wall as textile art, or lay it as a small accent rug. Small differences in stitch and shade are part of the handwork.",
      made,
    ];
  if (item.category === "Wall hangings")
    return [
      `Embroidered by hand in Kashmir in silk chain stitch on a cotton base, one small loop at a time.${size.replace("It measures", "It measures about")}`,
      "It arrives ready to hang, with loops at the top and knotted cotton tassels along the bottom. Small differences in stitch and shade are part of the handwork.",
      "We ship worldwide.",
    ];
  if (item.category === "Quilts")
    return [
      "A reversible cotton quilt, printed by hand with carved wooden blocks and quilted by artisans in Jaipur, India, with a different print on each side.",
      "Pure 60 x 60 cotton with natural kapas cotton filling. Small shifts in colour and tiny gaps are the marks of hand printing.",
      "Made to order and dispatched within 1 to 2 weeks, with free shipping worldwide.",
    ];
  if (item.category === "Throws")
    return [
      `A 100% cotton throw, ${item.technique === "Dabu print" ? "printed by hand in India with Dabu, a mud resist technique, and carved wooden blocks" : "printed by hand in India with carved wooden blocks"}.${size}`,
      "Small shifts in colour and tiny gaps are the marks of hand printing.",
      "In stock and ready to dispatch in 1–2 days, with free shipping worldwide.",
    ];
  if (item.category === "Jackets")
    return [
      "Completely handmade in India, with hand Suzani embroidery on heavyweight 450 GSM cotton velvet, an embroidered stand collar, full-length sleeves and a striped lining.",
      "Free size: one standard size with an open front and a relaxed boxy fit that suits most people (chest 46 in / 117 cm all round, length 26 in / 66 cm).",
      "Suzani takes its name from suzan, the Persian word for needle. The craft began in Central Asia and travelled along the old trade routes into India. Dry clean only. Free shipping worldwide.",
    ];
  if (item.category === "Pashmina")
    return [
      "100% pure pashmina, made by hand in Kashmir. It is light, soft and warm, to wear as a wrap through the cooler months or to give as a gift.",
      /scarf/i.test(item.title) ? "We ship worldwide." : "In stock and ready to dispatch in 1–2 days. We ship worldwide.",
    ];
  const kind = /runner/i.test(item.title) ? "runner rug for hallways and kitchens" : /round/i.test(item.title) ? "round rug" : "rug";
  return [
    `A handmade ${mat ? mat + " " : ""}${kind}${item.era ? ", sold as a vintage or antique piece" : ""}.${size}`,
    TECH[item.technique] || TECH["Other handmade"],
    item.era ? "We ship worldwide." : made,
  ];
}

// Only chain-stitch, felted and pashmina pieces are described as made in Kashmir.
const fromKashmir = (item) => !["Jackets", "Quilts", "Throws"].includes(item.category) && !/tufted|knotted/i.test(item.technique);
export const originOf = (item) => item.category === "Quilts" ? "Jaipur, India" : (fromKashmir(item) ? "Kashmir, India" : "Handmade in India");

export function describe(item) {
  if (item.detail) return [item.detail, ...detailLines(item)].join(" ");
  const bits = [];
  bits.push(
    `${item.title}. A handmade ${item.name.toLowerCase()} from ${fromKashmir(item) ? "Kashmir" : "India"}${
      item.material ? `, in ${item.material.toLowerCase()}` : ""
    }${item.size ? `, size ${item.size}` : ""}.`
  );
  bits.push(categoryLine(item));
  if (/namda/i.test(item.name))
    bits.push(
      "A namda is made by hand-felting layers of wool into a dense, soft mat; the design is then chain-stitched by hand with a hooked needle (ari), stitch by stitch."
    );
  else bits.push(TECH[item.technique] || TECH["Other handmade"]);
  if (item.era) bits.push("A vintage or antique-style piece with established character.");
  bits.push(CATEGORY_USE[item.category] || "");
  bits.push(
    "Custom sizes and colours are available on request. We ship worldwide."
  );
  return bits.filter(Boolean).join(" ");
}

// Keyword collection page for each category (used for breadcrumbs and navigation).
export const COLLECTION_FOR = {
  Rugs: "/collections/kashmiri-rugs",
  "Cushion covers": "/collections/chain-stitch-cushion-covers",
  Pashmina: "/collections/pashmina-shawls",
  "Wall hangings": "/collections/silk-wall-hangings",
  Jackets: "/collections/velvet-suzani-jackets",
  Quilts: "/collections/block-print-quilts",
  Throws: "/collections/block-print-throws",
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
  const step = pool.length % 7 ? 7 : 1; // a step of 7 would pick the same piece again when the pool divides by 7
  const out = [];
  for (let i = 0; i < Math.min(n, pool.length); i++) out.push(pool[(start + i * step) % pool.length]);
  return [...new Map(out.map((o) => [o.id, o])).values()];
}

export const productImage = (item) => imgUrl(item.images[0], "794xN");

// Structured data for a <script> tag. "<" is escaped so no listing text can close the tag and add a script.
export const ldHtml = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
