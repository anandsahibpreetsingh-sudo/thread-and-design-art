import { T, RAW } from "../data/listings";
import { DETAILS } from "../data/details";
import { SIZES } from "../data/sizes";
import { SOLD } from "../data/sold";

export const SHOP_URL = "https://www.etsy.com/shop/ThreadAndDesignArt";
export const listingUrl = (id) => `https://www.etsy.com/listing/${id}`;

// Shop rating shown on Etsy. Update these when the number of reviews changes.
export const ETSY_RATING = { score: "5.0", count: 11 };

// Photos of our artisans at work, from the Etsy shop page.
export const ARTISANS = [
  { src: "https://i.etsystatic.com/isa/b75a15/1392559441487/isa_760xN.1392559441487_qp5b.jpg", alt: "Kashmiri artisan embroidering a floral design by hand, with finished textiles stacked beside him" },
  { src: "https://i.etsystatic.com/isa/457e85/1392559458141/isa_760xN.1392559458141_qxvn.jpg", alt: "Women artisans in Kashmir embroidering one large floral piece together" },
];

// Film of two of our artisans at work (public/videos).
export const ARTISAN_FILM = {
  src: "/videos/artisans-chain-stitch.mp4",
  poster: "/images/artisans-film.jpg",
  label: "Film: two artisans in Kashmir embroidering one large floral piece by hand",
};

// Computer-made (AI) film that illustrates the stitch. It does not show our artisans
// or a rug we sell, so never caption it as our workshop, our artisans or our product.
export const STITCH_FILM = {
  src: "/videos/chain-stitch-steps.mp4",
  poster: "/images/chain-stitch-steps.jpg",
  label: "Illustrative film: chain stitch worked by hand with a hooked needle",
  width: 1280,
  height: 720,
};

// Business details shown in the footer, About page and policies.
export const BUSINESS = {
  legalName: "JAGS",
  proprietor: "Sahibpreet Singh Anand",
  address: "O-2 LGF, Chittaranjan Park, New Delhi 110019, India",
};

export const CONTACT = {
  whatsapp: "https://wa.me/919797555005",
  phone: "+91 97975 55005",
  email: "threadanddesignart@gmail.com",
  instagram: "https://www.instagram.com/thread_and_design_art/",
};

const IMG = "https://i.etsystatic.com/60754467/";

// Room photos kept on this site (public/images/cushions and public/images/rugs). Full address, because the product feeds and share links need one.
const OWN_IMG = "https://threadanddesignart.com/images/";

// code = "hash/imageid_suffix" (or "G..." raw path from the shop grid, or a room photo on this site: "S<listing id>" for cushions, "R<listing id>" for rugs)
export function imgUrl(code, size = "794xN") {
  if (code[0] === "S") return `${OWN_IMG}cushions/${code.slice(1)}.jpg`;
  if (code[0] === "R") return `${OWN_IMG}rugs/${code.slice(1)}.jpg`;
  if (code[0] === "G") return IMG + code.slice(1).replace(/il_\d+x\d+/, "il_600x600");
  const [h, rest] = code.split("/");
  const [id, suf] = rest.split("_");
  return `${IMG}r/il/${h}/${id}/il_${size}.${id}_${suf}.jpg`;
}

const KEYWORDS = [
  ["Namda", /namda/i],
  ["Tree of Life", /tree of life/i],
  ["Kandinsky", /kandin?sky|kandisky/i],
  ["Aubusson", /aubusson/i],
  ["Kilim", /kil+im/i],
  ["Suzani", /suzani/i],
  ["Paisley", /paisley/i],
  ["Heraldic", /heraldic/i],
  ["Hunting scene", /hunting/i],
  ["Bukhara", /bukhara/i],
  ["Zebra", /zebra/i],
  ["Floral", /floral|lotus|sakura|petales|medallion|crane/i],
  ["Abstract", /abstract|modern art|art deco|organic/i],
];

// Older pieces that hang on a wall but have "rug" in their Etsy title.
const WALL_PIECES = ["4485082590", "4361868862", "4361868167", "4361862280", "4361861472", "4361847825", "4357580359"];

// The newest listings come first in data/listings.js; this many carry the "New" badge.
const NEW_COUNT = 160;

function classify(id, title, images, index) {
  const t = title;
  const category = /^hand block print quilt/i.test(t)
    ? "Quilts"
    : /^(dabu|block) print throw/i.test(t)
    ? "Throws"
    : /jacket/i.test(t)
    ? "Jackets"
    : /^silk wall hanging/i.test(t) || WALL_PIECES.includes(id)
    ? "Wall hangings"
    : /cushion|pillow/i.test(t)
    ? "Cushion covers"
    : /pashmina|shawl|scarf/i.test(t)
    ? "Pashmina"
    : "Rugs";
  const vintage = /vintage|antique/i.test(t);
  const technique = category === "Quilts"
    ? "Block print"
    : category === "Throws"
    ? /^dabu/i.test(t) ? "Dabu print" : "Block print"
    : category === "Jackets"
    ? "Hand-embroidered"
    : /hand[- ]?tufted/i.test(t)
    ? "Hand-tufted"
    : /hand[- ]?knotted/i.test(t)
    ? "Hand-knotted"
    : /chain ?stitch|chainstitch|crewel|pillow covers set of 2|^silk wall hanging/i.test(t)
    ? "Chain stitch"
    : "Other handmade";

  const silk = /silk/i.test(t);
  const wool = /wool|pashmina|crewel/i.test(t);
  const bamboo = /bamboo/i.test(t);
  const material = category === "Quilts"
    ? "Cotton"
    : category === "Throws"
    ? "100% cotton"
    : category === "Jackets"
    ? "Cotton velvet"
    : category === "Pashmina"
    ? "100% pashmina"
    : bamboo && wool
    ? "Wool & bamboo silk"
    : bamboo
    ? "Bamboo silk"
    : /viscose/i.test(t)
    ? "Viscose"
    : silk && wool
    ? "Wool & silk"
    : silk
    ? "Silk"
    : wool
    ? "Wool"
    : "";

  let size = category === "Jackets" ? "Free size, fits most" : "";
  let area = 0;
  const dims = /(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)/i;
  const m = category === "Jackets" ? null : t.match(dims) || (SIZES[id] || "").match(dims);
  if (m) {
    const a = +m[1];
    const b = +m[2];
    if (["Cushion covers", "Quilts", "Throws"].includes(category)) size = `${a} × ${b} in`;
    else {
      size = `${a} × ${b} ft`;
      area = a * b;
    }
  } else if (category !== "Jackets" && /round/i.test(t)) {
    const r = t.match(/(\d+)\s*ft/i) || (SIZES[id] || "").match(/(\d+)\s*ft/i);
    if (r) {
      size = `${r[1]} ft round`;
      area = Math.PI * (r[1] / 2) ** 2;
    }
  }
  const sizeBucket =
    category !== "Rugs" || !area
      ? ""
      : area <= 15
      ? "Small · up to 3×5 ft"
      : area <= 40
      ? "Medium · 4×6 to 5×8 ft"
      : "Large · 6×9 ft and up";

  const kw = (KEYWORDS.find(([, re]) => re.test(t)) || [])[0];
  const noun =
    category === "Rugs"
      ? /runner/i.test(t) || /hall runner/i.test(t)
        ? "runner"
        : "rug"
      : category === "Quilts"
      ? "cotton quilt"
      : category === "Throws"
      ? "cotton throw"
      : category === "Jackets"
      ? "velvet Suzani jacket"
      : category === "Wall hangings"
      ? "wall hanging"
      : category === "Cushion covers"
      ? /pair|set of 2/i.test(t)
        ? "cushion covers (pair)"
        : "cushion cover"
      : /scarf/i.test(t)
      ? "scarf"
      : "shawl";
  const lead = category === "Quilts" ? "Block print" : category === "Throws" ? technique : category === "Jackets" ? "Hand-embroidered" : kw || (technique === "Other handmade" ? "Handmade" : technique);
  const name = `${lead} ${noun}`;
  const sub = [
    vintage ? "Vintage" : technique === "Other handmade" ? "Handmade" : technique,
    material,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    id,
    title: t.replace(/\s*\|\s*/g, " · ").replace(/\s*·\s*$/, ""),
    name,
    sub,
    size,
    category,
    technique,
    sizeBucket,
    material,
    era: vintage ? "Vintage & antique" : "",
    design: DETAILS[id]?.[0] || "",
    detail: DETAILS[id]?.[1] || "",
    images,
    sold: SOLD.includes(id),
    isNew: index < NEW_COUNT && !SOLD.includes(id),
    order: index,
  };
}

export const LISTINGS = RAW.split("\n")
  .filter(Boolean)
  .map((line, i) => {
    const [id, ti, ...rest] = line.split("|");
    return classify(id, T[+ti], rest.join("|").split(";"), i);
  });

// Unique, keyword-rich page title built from the Etsy title.
// Etsy reuses titles across variant listings, so any that still collide get a "Style n" suffix.
// Category phrase added to titles that don't already say "rug" / "cushion".
function titleKeyword(item) {
  if (item.category === "Rugs" && !/\brugs?\b/i.test(item.title)) return "Handmade Rug";
  if (item.category === "Cushion covers" && !/cushion/i.test(item.title)) return "Handmade Cushion Cover";
  return "";
}

// Product type that follows the design name, e.g. "Navy & Rust Daisy" + "Chain Stitch Cushion Covers (Pair)".
function designNoun(item) {
  if (item.category === "Cushion covers")
    return `Chain Stitch Cushion Cover${/pair|set of 2/i.test(item.title) ? "s (Pair)" : ""}`;
  if (item.category === "Quilts") return "Block Print Cotton Quilt";
  if (item.category === "Throws") return `${item.technique === "Dabu print" ? "Dabu" : "Block"} Print Cotton Throw`;
  if (item.category === "Jackets") return "Velvet Suzani Jacket";
  if (item.category === "Wall hangings") return `${item.material || "Handmade"} Wall Hanging`;
  if (item.category === "Pashmina") return /scarf/i.test(item.title) ? "Kashmiri Pashmina Scarf" : "Kashmiri Pashmina Shawl";
  const how = item.technique === "Other handmade" ? "Handmade" : item.technique.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  const what = /runner/i.test(item.title) ? "Runner Rug" : "Rug";
  return `${/round/i.test(item.title) ? "Round " : ""}${how} ${what}`;
}

function baseTitle(item) {
  if (item.detail) {
    const size = item.category === "Jackets" ? " | Handmade, Free Size" : item.size ? ` | ${item.size}` : "";
    return `${item.design} ${designNoun(item)}${size}`;
  }
  const segs = item.title.split(/\s*·\s*/).filter(Boolean);
  let t = segs.join(" | ");
  if (t.length > 62 && segs.length > 1) t = `${segs[0]} | ${segs[segs.length - 1]}`;
  if (t.length > 62) t = t.slice(0, 62).replace(/\s+\S*$/, "").replace(/[\s|,·-]+$/, "");
  const kw = titleKeyword(item);
  return kw ? `${t} | ${kw}` : t;
}
{
  const groups = {};
  LISTINGS.forEach((l) => {
    l.pageTitle = baseTitle(l);
    (groups[l.pageTitle] ||= []).push(l);
  });
  Object.values(groups).forEach((g) => {
    if (g.length > 1) g.forEach((l, i) => (l.pageTitle = `${l.pageTitle} | Style ${i + 1}`));
  });
}

// No built-in names inside, so an address like /product/constructor finds nothing instead of crashing.
export const byId = Object.assign(Object.create(null), Object.fromEntries(LISTINGS.map((l) => [l.id, l])));
export const pick = (ids) => ids.map((id) => byId[id]).filter(Boolean);
