// Product feed for Google Merchant Center: https://threadanddesignart.com/merchant-feed.xml
// Built from the same data as the product pages, so prices and stock always match the site.
// Shipping and returns are set in Merchant Center, not here.
import { LISTINGS, imgUrl } from "../catalog";
import { PRICES, PRICES_CURRENCY } from "../../data/prices";
import { SITE_URL, SITE_NAME, describe } from "../seo";

export const dynamic = "force-static";

const GOOGLE_CATEGORY = {
  Rugs: "Home & Garden > Decor > Rugs",
  Pashmina: "Apparel & Accessories > Clothing Accessories > Scarves & Shawls",
  "Wall hangings": "Home & Garden > Decor > Artwork > Decorative Tapestries",
  Jackets: "Apparel & Accessories > Clothing > Outerwear > Coats & Jackets",
};
const COLOURS = /\b(black|white|ivory|cream|beige|grey|gray|charcoal|navy|blue|teal|turquoise|green|olive|yellow|mustard|gold|orange|rust|red|maroon|burgundy|pink|purple|brown|multicolou?r)\b/gi;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tag = (name, value) => (value ? `<g:${name}>${esc(value)}</g:${name}>` : "");
const money = (v) => `${v}.00 ${PRICES_CURRENCY}`;

// Vintage pieces are left out: Google needs them marked "used", but their pages say "new".
// These four are made to order in 4-6 weeks, longer than the delivery time set in Merchant Center.
const SLOW = ["4479504921", "4479508801", "4479514470", "4479514904"];
const inFeed = (l) => PRICES[l.id] && !l.sold && !l.era && !SLOW.includes(l.id);

function entry(l) {
  const price = PRICES[l.id];
  const apparel = l.category === "Pashmina" || l.category === "Jackets";
  const colours = [...new Set((`${l.design} ${l.title}`.match(COLOURS) || []).map((c) => c.toLowerCase()))].slice(0, 3);
  const description = describe(l).replace(" and you check out securely on Etsy", "");
  return [
    "<item>",
    tag("id", l.id),
    tag("title", l.pageTitle.slice(0, 150)),
    tag("description", description.slice(0, 5000)),
    tag("link", `${SITE_URL}/product/${l.id}`),
    tag("image_link", imgUrl(l.images[0])),
    ...l.images.slice(1, 11).map((c) => tag("additional_image_link", imgUrl(c))),
    tag("availability", "in_stock"),
    tag("price", money(price)),
    tag("condition", "new"),
    tag("brand", SITE_NAME),
    tag("identifier_exists", "no"),
    tag("google_product_category", GOOGLE_CATEGORY[l.category]),
    tag("product_type", `${l.category} > ${l.technique}`),
    tag("material", l.material.replace(" & ", "/")),
    tag("color", colours.join("/")),
    ...(apparel ? [tag("age_group", "adult"), tag("gender", "unisex"), tag("size", "One size")] : [tag("size", l.size)]),
    "</item>",
  ]
    .filter(Boolean)
    .join("");
}

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>${esc(SITE_NAME)}</title><link>${SITE_URL}</link><description>Handmade Kashmiri rugs, cushion covers, pashmina and jackets</description>
${LISTINGS.filter(inFeed).map(entry).join("\n")}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
