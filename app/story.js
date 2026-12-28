// The story and details shown on a product page. Text comes from data/stories.js (the Etsy descriptions).
// Listings without their own text get the same kind of details, built from the listing facts.
// Import this on the server only: the data file is large.
import { SHARED, STORIES } from "../data/stories";
import { WRITTEN } from "../data/stories-written";

const DELIVERY = [
  "Free shipping worldwide by tracked courier. Delivery usually takes 1–3 weeks after dispatch, depending on your country.",
  "Orders to the United States: US import duties are included, with nothing more to pay on delivery.",
];
const RUG_CARE = [
  "- Vacuum on low suction with the beater bar turned off",
  "- Blot spills straight away with a clean, dry white cloth. Do not rub",
  "- Do not machine wash or soak",
  "- Use a rug pad on smooth floors",
];
const cm = (n, unit) => (unit === "ft" ? Math.round(n * 30) : { 12: 30, 16: 40, 18: 45, 20: 50, 24: 60 }[n] || Math.round(n * 2.54));

function measure(item) {
  const m = item.size.match(/^([\d.]+) × ([\d.]+) (ft|in)$/);
  if (!m) return item.size;
  return `${m[1]} x ${m[2]} ${m[3] === "ft" ? "ft" : "inches"} (about ${cm(+m[1], m[3])} x ${cm(+m[2], m[3])} cm)`;
}

function cushionLines(item) {
  const pair = /pair|set of 2/i.test(item.title);
  const mat = item.material.toLowerCase();
  const inches = +(item.size.match(/^\d+/) || [0])[0];
  return [
    "# What you get",
    `- ${pair ? "Set of 2 matching cushion covers" : "One cushion cover"}${item.size ? `, ${measure(item)}${pair ? " each" : ""}` : ""}`,
    `- Cover${pair ? "s" : ""} only, cushion inserts are not included`,
    `- ${mat ? `${mat[0].toUpperCase()}${mat.slice(1)} chain` : "Chain"}-stitch embroidery, worked by hand on a cotton base`,
    "- Handmade in Kashmir. Small differences in stitch and shade are part of the handwork",
    ...(inches ? ["# Size tip", `For a full, plump look, use ${inches + 2 === 18 ? "an" : "a"} ${inches + 2} x ${inches + 2} inch insert. For a softer look, use ${inches} x ${inches} inches.`] : []),
    "# Care",
    /silk/.test(mat)
      ? "Dry clean recommended. Keep out of strong direct sun to protect the silk colours. Do not bleach or tumble dry."
      : "Dry clean recommended. Spot clean small marks gently with cold water. Do not bleach or tumble dry.",
  ];
}

function rugLines(item) {
  const mat = item.material.toLowerCase();
  const wall = item.category === "Wall hangings";
  return [
    "# What you get",
    `- One handmade ${wall ? "wall hanging" : /runner/i.test(item.title) ? "runner rug" : "rug"}${item.size ? `, ${measure(item)}` : ""}`,
    `- ${mat ? `${mat[0].toUpperCase()}${mat.slice(1)} chain` : "Chain"}-stitch embroidery, worked by hand on a cotton backing`,
    "- Use it as a rug, a wall hanging or a decorative throw",
    "- Made by artisans in Kashmir. Small differences in stitch and shade are part of the handwork",
  ];
}

// { intro: [paragraphs], story: [heading, [paragraphs]] or null, sections: [[heading, [lines]]] }
export function storyOf(item) {
  const own = (STORIES[item.id] || []).map((l) => (typeof l === "number" ? SHARED[l] : l));
  const chain = item.technique === "Chain stitch";
  let lines = own;
  if (!own.length) lines = item.category === "Cushion covers" ? cushionLines(item) : chain ? rugLines(item) : [];
  const has = (re) => lines.some((l) => re.test(l));
  const extra = [];
  if (chain && item.category !== "Cushion covers" && !has(/^# Care/)) extra.push("# Care", ...RUG_CARE);
  if (!has(/^# (Dispatch|Delivery)/)) {
    const stocked = item.category === "Throws" || (item.category === "Pashmina" && !/scarf/i.test(item.title));
    extra.push("# Dispatch and delivery", ...(stocked ? ["In stock and ready to dispatch in 1–2 days."] : []), ...DELIVERY);
  }

  const intro = [];
  const sections = [];
  for (const l of [...lines, ...extra]) {
    if (l.startsWith("# ")) sections.push([l.slice(2), []]);
    else if (sections.length) sections[sections.length - 1][1].push(l);
    else intro.push(l);
  }
  const at = sections.findIndex(([h]) => /^The story(:| of this design|$)/.test(h));
  const story = at >= 0 ? sections.splice(at, 1)[0] : WRITTEN[item.id] ? ["The story", [WRITTEN[item.id]]] : null;
  return { intro, story, sections };
}
