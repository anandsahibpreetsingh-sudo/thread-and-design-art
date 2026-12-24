// Colour families used by the site search and the shop's colour filter.
// Each family lists the shade words that appear in our product names and descriptions.
export const COLOURS = [
  { key: "red", label: "Red", hex: "#a3262a", shades: "red crimson scarlet burgundy maroon garnet ruby wine brick" },
  { key: "pink", label: "Pink", hex: "#d98a9c", shades: "pink blush fuchsia magenta salmon" },
  { key: "orange", label: "Orange & rust", hex: "#c8662d", shades: "orange rust terracotta coral peach apricot copper tangerine amber" },
  { key: "yellow", label: "Yellow & gold", hex: "#d9a52b", shades: "yellow mustard gold golden ochre saffron" },
  { key: "green", label: "Green", hex: "#5d7a4a", shades: "green olive emerald sage lime mint moss" },
  { key: "teal", label: "Teal & turquoise", hex: "#2b8a8c", shades: "teal turquoise aqua" },
  { key: "blue", label: "Blue", hex: "#2f4f86", shades: "blue navy indigo denim cobalt sapphire azure" },
  { key: "purple", label: "Purple", hex: "#6f4a7e", shades: "purple plum lilac lavender violet mauve aubergine" },
  { key: "brown", label: "Brown & beige", hex: "#96724f", shades: "brown beige tan taupe camel sand chocolate mocha coffee caramel chestnut bronze" },
  { key: "cream", label: "Cream & white", hex: "#f3ead8", shades: "cream ivory white ecru pearl" },
  { key: "grey", label: "Grey", hex: "#8d8f92", shades: "grey gray silver slate charcoal" },
  { key: "black", label: "Black", hex: "#1f1d1b", shades: "black ebony" },
  { key: "multi", label: "Multicolour", hex: "conic-gradient(#a3262a,#d9a52b,#5d7a4a,#2f4f86,#6f4a7e,#a3262a)", shades: "multicolour multicolor multicoloured multicolored colourful colorful rainbow" },
].map((c) => ({ ...c, shades: c.shades.split(" ") }));

export const SHADE_TO_FAMILY = Object.fromEntries(COLOURS.flatMap((c) => c.shades.map((s) => [s, c.key])));

const words = (s) => (s || "").toLowerCase().replace(/off[- ]white/g, "ivory").replace(/dusty rose|rose[- ]pink/g, "pink").replace(/olive (branch|tree|grove|lea)/g, "$1").match(/[a-z]+/g) || [];
const familiesIn = (s) => [...new Set(words(s).map((w) => SHADE_TO_FAMILY[w]).filter(Boolean))];

// Main colours come from the design name (e.g. "Navy & Rust Daisy"); others are mentioned in the description.
export function coloursOf(item) {
  const main = familiesIn(item.design);
  const own = [...new Set([...main, ...familiesIn(item.detail)])];
  const all = own.length ? own : familiesIn(item.title);
  return { main: main.length ? main : all.slice(0, 2), all };
}
