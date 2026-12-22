import { LISTINGS } from "./catalog";
import { GUIDES } from "../data/guides";
import { SITE_URL } from "./seo";
import { collectionParams, pagePath } from "./collections/collection";

export default function sitemap() {
  const now = new Date();
  const pages = [
    ["", 1],
    ["/shop", 0.9],
    ["/collections/kashmiri-rugs", 0.9],
    ["/collections/chain-stitch-rugs", 0.9],
    ["/collections/namda-rugs", 0.8],
    ["/collections/chain-stitch-cushion-covers", 0.8],
    ["/collections/pashmina-shawls", 0.9],
    ["/collections/velvet-suzani-jackets", 0.9],
    ["/about", 0.7],
    ["/craft/chain-stitch-rugs", 0.8],
    ["/craft/pashmina", 0.8],
    ["/guides", 0.6],
    ["/policies/shipping", 0.3],
    ["/policies/returns", 0.3],
    ["/policies/terms", 0.2],
    ["/policies/privacy", 0.2],
    ...Object.keys(GUIDES).map((s) => [`/guides/${s}`, 0.7]),
  ].map(([p, priority]) => ({ url: `${SITE_URL}${p}`, lastModified: now, priority }));
  const listPages = collectionParams().map(({ slug, n }) => ({
    url: `${SITE_URL}${pagePath(slug, +n)}`,
    lastModified: now,
    priority: 0.5,
  }));
  // Newly added listings go last, so the positions used by the daily indexing task do not shift.
  const added = ["4640675331", "4640654698", "4640648895", "4640626755", "4640016750", "4639996742", "4639946628", "4361373578", "4357764826", "4357764768", "4645570308", "4645555248", "4645570872", "4645571358", "4645580441", "4645573434", "4645574392", "4645583325", "4645576246"];
  const ordered = [...LISTINGS.filter((l) => !added.includes(l.id)), ...LISTINGS.filter((l) => added.includes(l.id))];
  const products = ordered.map((l) => ({
    url: `${SITE_URL}/product/${l.id}`,
    lastModified: now,
    priority: 0.6,
  }));
  return [...pages, ...listPages, ...products];
}
