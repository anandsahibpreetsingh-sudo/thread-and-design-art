// Search used by the header box and the shop page: colours, plurals, common synonyms and small typos.
import { LISTINGS } from "../app/catalog";
import { COLOURS, SHADE_TO_FAMILY, coloursOf } from "./colours";

const SAME = {
  carpet: "rug", mat: "rug", pillow: "cushion", pillowcase: "cushion", stole: "shawl", wrap: "shawl", coat: "jacket", razai: "quilt", comforter: "quilt", bedspread: "quilt", blanket: "quilt", coverlet: "quilt", bedding: "quilt",
  namdah: "namda", numdah: "namda", cashmere: "pashmina", hallway: "runner", corridor: "runner", flower: "floral", circular: "round",
  circle: "round", antique: "vintage", tufted: "tufted", gray: "grey", crane: "crane", bird: "bird",
};
const SKIP = new Set("a an the and or with in on of for to by from my me some show want need colour color coloured colored handmade ft feet foot inch inches".split(" "));

const single = (w) =>
  w.length > 3 && w.endsWith("ies") ? w.slice(0, -3) + "y" : w.length > 3 && /(sh|ch|x|ss)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w;
const norm = (w) => { const s = single(w); return SAME[s] || s; };

// "8 × 10 ft", "8 by 10" and "8x10" all become "8x10".
const tidy = (s) =>
  (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/(\d+(?:\.\d+)?)\s*(?:ft|feet|in|inch|inches|')?\s*(?:x|×|by|\*)\s*(\d+(?:\.\d+)?)/g, "$1x$2")
    .replace(/off[- ]white/g, "ivory");
const tokens = (s) => (tidy(s).match(/\d+(?:\.\d+)?(?:x\d+(?:\.\d+)?)?|[a-z]+/g) || []);

let INDEX, VOCAB;
function build() {
  if (INDEX) return;
  VOCAB = new Set();
  INDEX = LISTINGS.map((l) => {
    const strong = new Set(tokens([l.pageTitle, l.design, l.category, l.size].join(" ")).map(norm));
    const weak = new Set(tokens([l.title, l.detail, l.name, l.technique, l.material, l.era].join(" ")).map(norm));
    strong.forEach((w) => VOCAB.add(w));
    weak.forEach((w) => VOCAB.add(w));
    return { l, strong, weak, colours: coloursOf(l) };
  });
}

function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++)
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length];
}
function correct(w) {
  if (w.length < 4 || /\d/.test(w) || VOCAB.has(w) || SHADE_TO_FAMILY[w]) return w;
  for (const v of VOCAB) if (v.startsWith(w)) return w;
  const max = w.length >= 7 ? 2 : 1;
  let best = w, score = max + 1;
  for (const v of [...VOCAB, ...Object.keys(SHADE_TO_FAMILY)]) {
    if (v.length < 4) continue;
    const d = distance(w, v, max) + (v[0] === w[0] ? 0 : 0.5);
    if (d < score) { score = d; best = v; }
  }
  return best;
}

// Returns { items, corrected }: every word must match; the best matches come first.
export function search(query) {
  build();
  const raw = tokens(query);
  if (!raw.length) return { items: LISTINGS, corrected: "" };
  const kept = raw.filter((w) => !SKIP.has(w));
  if (!kept.length) return { items: LISTINGS, corrected: "" };
  const fixed = kept.map((w) => (SHADE_TO_FAMILY[w] ? w : correct(norm(w))));
  const changed = fixed.some((w, i) => w !== kept[i] && w !== norm(kept[i]));

  const out = [];
  for (const e of INDEX) {
    let total = 0;
    for (const w of fixed) {
      const family = SHADE_TO_FAMILY[w];
      let s = 0;
      if (family) {
        const n = norm(w);
        if (e.colours.main.includes(family)) s = 6;
        else if (e.colours.all.includes(family)) s = 2;
        if (s && (e.strong.has(n) || e.strong.has(w))) s += 4;
        else if (s && (e.weak.has(n) || e.weak.has(w))) s += 1;
      } else if (e.strong.has(w)) s = 6;
      else if (e.weak.has(w)) s = 3;
      else if (w.length > 1 && !/^\d/.test(w)) {
        if ([...e.strong].some((v) => v.startsWith(w))) s = 4;
        else if ([...e.weak].some((v) => v.startsWith(w))) s = 2;
        else if (w.length > 1 && COLOURS.some((c) => e.colours.main.includes(c.key) && c.shades.some((x) => x.startsWith(w)))) s = 2;
      }
      if (!s) { total = 0; break; }
      total += s;
    }
    if (total) out.push([total - (e.l.sold ? 5 : 0), e.l]);
  }
  out.sort((a, b) => b[0] - a[0] || a[1].order - b[1].order);
  return { items: out.map((x) => x[1]), corrected: changed && out.length ? fixed.join(" ") : "" };
}

// Ready-made searches offered while typing. Only ones that find something are shown.
const IDEAS = [
  "Tree of life rug", "Runner rug", "Round rug", "Vintage rug", "Silk rug", "Namda rug", "Paisley cushion", "Kilim rug", "Floral rug",
  "Greek cushion", "Medallion rug", "Animal cushion", "Geometric cushion", "Abstract rug", "Hand-knotted rug", "Hand-tufted rug",
  "Pashmina shawl", "Pashmina scarf", "Suzani jacket", "8x10 rug", "5x8 rug", "4x6 rug", "2x3 rug",
  ...COLOURS.filter((c) => c.key !== "multi").flatMap((c) => { const n = c.label.split(" ")[0]; return [`${n} rug`, `${n} cushion`]; }),
  "Blue and white cushion", "Red and gold rug", "Black and white rug",
];
export function ideas(query, max = 5) {
  const q = tokens(query).map((w) => (SHADE_TO_FAMILY[w] ? w : norm(w))).filter((w) => !SKIP.has(w));
  if (!q.length) return [];
  return IDEAS.filter((t) => {
    const ws = tokens(t).map(norm);
    return q.every((w) => ws.some((v) => v.startsWith(w) || v === norm(w))) && tidy(t) !== tidy(query).trim();
  }).filter((t) => search(t).items.length).slice(0, max);
}
