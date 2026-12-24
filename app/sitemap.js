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
  const added = ["4640675331", "4640654698", "4640648895", "4640626755", "4640016750", "4639996742", "4639946628", "4361373578", "4357764826", "4357764768", "4645570308", "4645555248", "4645570872", "4645571358", "4645580441", "4645573434", "4645574392", "4645583325", "4645576246",
    // 24 Dec 2026
    "4646003156", "4646003800", "4646008246", "4646008892", "4646013175", "4646018355", "4647006446", "4647008248", "4647015883", "4647017266", "4647017598", "4647019262", "4647019570", "4647020452", "4647064718", "4647066810", "4647069532", "4647071638", "4647071731", "4647074316", "4647074741", "4647075112", "4647075887", "4647076866", "4647077359", "4647077602", "4647078038", "4647079033", "4647079373", "4647082601", "4647083353", "4647083821", "4647085179", "4647086711", "4647087061", "4647174812", "4647175154", "4647175854", "4647176982", "4647177714", "4647184103", "4647184344", "4647184710", "4647185072", "4647185488", "4647185955", "4647187176", "4647187632", "4647194214", "4647194584", "4647195633", "4647195764", "4647196132", "4647202583", "4647594160", "4647594788", "4647595014", "4647595272", "4647595550", "4647602629", "4647621026", "4647621566", "4647621850", "4647622544", "4647622866", "4647623186", "4647623452", "4647623698", "4647624840", "4647625614", "4647626083", "4647628807", "4647631857", "4647632133", "4647632411", "4647633063",
    "4647752811", "4647749881", "4647749363", "4647747401", "4647745245", "4647744706", "4647744410", "4647744147", "4647743892", "4647743799", "4647743620", "4647741510", "4647740996", "4647740472", "4647740232", "4647739976", "4647738640", "4647738402", "4647738128", "4647736310", "4647732672", "4647732376", "4647731168",
  ];
  const ordered = [...LISTINGS.filter((l) => !added.includes(l.id)), ...LISTINGS.filter((l) => added.includes(l.id))];
  const products = ordered.map((l) => ({
    url: `${SITE_URL}/product/${l.id}`,
    lastModified: now,
    priority: 0.6,
  }));
  return [...pages, ...listPages, ...products, { url: `${SITE_URL}/collections/silk-wall-hangings`, lastModified: now, priority: 0.9 }];
}
