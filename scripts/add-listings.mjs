// Adds new Etsy listings to the site. Usage: node scripts/add-listings.mjs new.json
// new.json: [{ "id": "4647633063", "title": "<Etsy title>", "design": "<short design name>",
//   "detail": "<one plain sentence about the piece>", "description": "<full Etsy description>", "price": 14395,
//   "images": ["hash/imageid_suffix", ...], "size": "2x3" (only if the title has no size) }]
// Newest first. Listings already on the site are skipped. Stops without writing if anything is wrong.
import fs from "node:fs";
import { parseDescription } from "./parse-description.mjs";

const rows = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const read = (f) => fs.readFileSync(f, "utf8");
const files = Object.fromEntries(["data/listings.js", "data/details.js", "data/prices.js", "data/sizes.js", "data/stories.js", "app/sitemap.js"].map((f) => [f, read(f)]));
const listings = files["data/listings.js"];
const have = new Set([...listings.matchAll(/(?:^|`)(\d{9,12})\|\d+\|/gm)].map((m) => m[1]));

const bad = [];
const seen = new Set();
for (const r of rows) {
  if (!/^\d{9,12}$/.test(r.id)) bad.push(`${r.id}: bad id`);
  if (seen.has(r.id)) bad.push(`${r.id}: listed twice`);
  seen.add(r.id);
  if (!r.title || !r.design || !r.detail) bad.push(`${r.id}: title, design and detail are all needed`);
  if (!Number.isInteger(r.price) || r.price < 500) bad.push(`${r.id}: price must be whole rupees, 500 or more`);
  if (!r.images?.length || r.images.some((i) => !/^[0-9a-f]+\/\d+_\w+$/.test(i))) bad.push(`${r.id}: bad image code`);
  if (r.size && !/^\d+(\.\d+)?x\d+(\.\d+)?$|^\d+ ft$/.test(r.size)) bad.push(`${r.id}: size must look like 2x3 or "4 ft"`);
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }

const fresh = rows.filter((r) => !have.has(r.id));
if (!fresh.length) { console.log("Nothing new to add."); process.exit(0); }

const put = (f, anchor, text) => {
  if (files[f].split(anchor).length !== 2) { console.error(`${f}: could not find where to add`); process.exit(1); }
  files[f] = files[f].replace(anchor, () => anchor + text);
};
const m = listings.match(/export const T=(\[.*?\]);\n/s);
const base = JSON.parse(m[1]).length;
files["data/listings.js"] = listings.replace(m[1], () => `${m[1].slice(0, -1)}, ${fresh.map((r) => JSON.stringify(r.title)).join(", ")}]`);
put("data/listings.js", "export const RAW=`", fresh.map((r, i) => `${r.id}|${base + i}|${r.images.join(";")}\n`).join(""));
put("data/details.js", "export const DETAILS = {\n", fresh.map((r) => `  "${r.id}": ${JSON.stringify([r.design, r.detail])},\n`).join(""));
put("data/prices.js", "export const PRICES = {\n", fresh.map((r) => `  "${r.id}": ${r.price},\n`).join(""));
put("data/sizes.js", "export const SIZES = {\n", fresh.filter((r) => r.size).map((r) => `  "${r.id}": "${r.size}",\n`).join(""));
const told = fresh.map((r) => [r.id, parseDescription(r.description)]).filter(([, lines]) => lines.length);
put("data/stories.js", "export const STORIES = {\n", told.map(([id, lines]) => `  "${id}": ${JSON.stringify(lines)},\n`).join(""));
// Sitemap: at the end of the list, so earlier positions never move (the daily indexing task relies on this).
const end = files["app/sitemap.js"].match(/const added = \[[\s\S]*?\n  \];/);
if (!end) { console.error("app/sitemap.js: could not find the added list"); process.exit(1); }
files["app/sitemap.js"] = files["app/sitemap.js"].replace(end[0], () => end[0].replace(/\n  \];$/, `\n    ${fresh.map((r) => `"${r.id}"`).join(", ")},\n  ];`));
for (const [f, s] of Object.entries(files)) fs.writeFileSync(f, s);
console.log(`Added ${fresh.length}: ${fresh.map((r) => r.id).join(", ")}`);
