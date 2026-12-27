// Turns an Etsy listing description into the lines kept in data/stories.js:
// "# Heading", "- list item" or a plain paragraph. Leaves out what only makes sense on Etsy
// (keyword lists, headline repeats, video notes, SKU codes, "shown at checkout").
// Returns [] when nothing specific to the piece is left; the site then builds its details from the listing facts.
const GENERIC = /^Add (artisanal|vibrant) charm to your (space|home)|^Add a touch of artisan elegance|^Elevate your living space with the luxurious beauty of this Handcrafted/i;
const DROP = [
  /^[.\s]*$/, /^\(Vintage\)$/i, /^One-of-a-kind \|/, /SKU/, /^(Handcrafted|Handmade)[^.]*Kashmir[^.]*(\(|\d+x\d+)[^:]*$/i, /^(Exclusive |Vintage ).*Carpet \(/i,
  /^(Transform Your Space with the PETALES|Upgrade Your Home|Elevate Your Space with a Luxurious Hand|Add Vibrant Charm to Your Space with This|Add Timeless Elegance to Your Home with|Bring Artistry and Elegance to Your Home)/,
  /^Video shows the product/, /^The artisan video and photos/, /^(Eco-?Friendly|Sustainable|Ethically Made|Dyes)\b/i, /^Authentic & Ethical/, /^Soft, safe/, /Make Learning Fun & Beautiful|Add warmth, learning, and artistry/, /^Worldwide shipping available$/, /valentines gift/i,
  /^(Art lovers, modern homes|Housewarming gifts, festive|Add a touch of royal Kashmiri)/,
];
const HEADS = "key features|features|product details|product features|material details|details|overview|materials|material|dimensions|perfect for every room|ideal for every room|add comfort & elegance to any room|why you'll love it|why this rug is special|why this piece stands out|why choose this rug|handmade with heritage|shipping & customization|styling tip|please note|perfect for|ideal for|size|kids learning".split("|");
const CAPS = { "HOW TO HANG IT": "How to hang it", "DISPATCH AND DELIVERY": "Dispatch and delivery" };

const title = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
const sentence = (s) => CAPS[s] || s[0].toUpperCase() + s.slice(1).toLowerCase().replace(/namda/g, "namda");
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

export function parseDescription(text) {
  const out = [];
  let head = "", skip = false;
  for (let line of decode(text || "").replace(/\r/g, "").split(/\n+/)) {
    let numbered = false;
    const bullet = /^\s*([•✔]|-\s)/.test(line);
    line = line
      .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}✦✔]/gu, "").replace(/^\s*[•-]\s*/, "").replace(/\s+/g, " ").replace(/’/g, "'").trim()
      .replace("shown in the photos and videos", "shown in the photos")
      .replace("the later photos and the first video are unedited photos and footage of the actual shawl", "the later photos are unedited photos of the actual shawl")
      .replace(/^Your order is dispatched in (.*?) days\..*/, "Your order is dispatched in $1 days, with free shipping and a tracking number. Delivery usually takes 1–3 weeks after that, depending on your country.")
      .replace(" Handcrafted with sustainable bamboo silk, this rug is eco-friendly and built to last, offering you both durability and style.", "")
      .replace("softness, and eco-friendliness", "and softness").replace(/^Sustainable and Eco-Friendly.*/, "")
      .replace("Kashimir", "Kashmir").replace("Killim", "Kilim").replace("Multi-pupose", "Multi-purpose").replace(/homE$/, "home").replace(/^(Design|Pattern):(?=\S)/, "$1: ")
      .replace(/^(Material|Condition|Size): ?\((.*)\)$/, "$1: $2");
    if (DROP.some((re) => re.test(line)) || GENERIC.test(line)) continue;
    if ((line.match(/[,;]/g) || []).length > 12 && /gift|rug[,;]|runner|sale/i.test(line)) continue;
    // These closing lines get their own heading, so they do not read as part of the section above.
    if (/^(Want another size|Need another size, or more)/.test(line)) out.push("# Custom orders");
    if (/^Have a question/.test(line)) out.push("# Questions");
    line = line.replace(/^\d\. (?=[A-Z])/, (n) => (numbered = true, ""));
    const key = line.replace(/\s*[:?]$/, "").toLowerCase();
    const caps = /[A-Z]{3}/.test(line) && !/[a-z]/.test(line.replace(/\(.*\)/, "")) && !bullet;
    if (caps || HEADS.includes(key)) {
      head = caps ? (/^THE STORY: /.test(line) ? `The story: ${title(line.slice(11))}` : line.replace(/^[^(]+/, sentence)) : sentence(key);
      skip = /^(perfect for|ideal for)$/i.test(head) && !caps; // lists of search phrases
      if (!skip && head !== "Overview") out.push(`# ${head}`);
      continue;
    }
    if (skip && line.length < 90) continue;
    if (!head && /^(Dimensions|Material|Style|Handmade|Features|Uses): /.test(line)) out.push(`# ${(head = "Details")}`);
    const list = bullet || numbered || (/^(key features|features|product|material|details|dimensions|measurements|why|size$)/i.test(head) && !(line.length > 70 && /\.$/.test(line) && !/^[^.]{3,40}(:| – )/.test(line)));
    out.push(list ? `- ${line}` : line);
  }
  // Drop headings left with nothing under them.
  return out.filter((l, i) => !l.startsWith("# ") || (out[i + 1] && !out[i + 1].startsWith("# ")));
}
