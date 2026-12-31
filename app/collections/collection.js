import Link from "next/link";
import Card from "../Card";
import { LISTINGS, CONTACT, byId, imgUrl, ARTISANS } from "../catalog";
import { PRICES, PRICES_CURRENCY } from "../../data/prices";
import { ldHtml, SITE_URL } from "../seo";

// Shared by /collections/[slug] and its numbered pages /collections/[slug]/page/[n].
// Every product is linked from one of these static pages, so search engines can reach all of them.
export const PER_PAGE = 48;

export const PAGES = {
  "kashmiri-rugs": {
    h1: "Handmade Kashmiri Rugs",
    metaTitle: "Handmade Kashmiri Rugs | Handmade Rugs: Chain Stitch, Hand-Tufted & Vintage",
    lede: "Handmade rugs: Kashmiri hand-embroidered, hand-tufted and vintage rugs made by artisans, shipped to homes around the world.",
    filter: (l) => l.category === "Rugs",
    body: [
      "Every rug in this collection is made by hand. Many are chain-stitch rugs from Kashmir, embroidered loop by loop with a hooked needle in wool or silk; others are hand-tufted or hand-knotted, and a few are vintage pieces. You will find runners, small accent rugs and large room-size rugs in florals, medallions, Suzani, Aubusson, Kilim and modern abstract designs.",
      "Shop handmade area rugs for the living room and bedroom, runner rugs and hallway runners, wool rugs, silk rugs, vintage rugs and luxury rugs, each one unique and made by hand.",
      "Not sure which size or colour suits your room? Message us. We make custom rugs: almost any design to order, in the size and colours you need, and we ship worldwide.",
    ],
    faq: [
      ["Are these rugs really handmade?", "Yes. Each rug is made by hand by artisans, whether it is chain-stitched, hand-tufted or hand-knotted."],
      ["Can I order a custom size or design?", "Yes. We can make almost any design on request, in custom sizes and colours. Message us on WhatsApp with your idea."],
      ["Do you ship internationally?", "Yes. We ship worldwide, with free shipping. For orders to the United States, import duties are included."],
    ],
  },
  "chain-stitch-rugs": {
    h1: "Chain Stitch Rugs",
    metaTitle: "Handmade Chain Stitch Rugs from Kashmir",
    lede: "Embroidered, not woven: chain-stitch rugs worked stitch by stitch in wool and silk.",
    filter: (l) => l.category === "Rugs" && l.technique === "Chain stitch",
    body: [
      "A chain-stitch rug is embroidered by hand. A hooked needle draws loop after loop of wool or silk through a cotton base cloth until the design fills in. The result is a soft, textured rug with a distinctive looped surface, a craft Kashmir has practised for generations.",
      "Anand Creations, the family business behind Thread and Design Art, has exported chain-stitch products since 1998. Read how a chain-stitch rug is made, or browse the designs below.",
    ],
    faq: [
      ["What is a chain-stitch rug?", "A rug embroidered by hand with a hooked needle, which forms a continuous chain of loops on a base cloth, instead of being woven on a loom."],
      ["What are chain-stitch rugs made of?", "Mostly wool, and some in silk or a wool and silk blend, worked on a cotton base."],
      ["Can chain-stitch rugs be made in custom designs?", "Yes. We make custom designs and sizes to order."],
    ],
    craft: true,
    photos: [["4332018119", 1], ["4331608121", 2], ["4338424780", 1], ["4333266320", 0]],
    sizes: [
      ["2 × 3 ft (60 × 90 cm)", "Beside a bed, at a door or as a wall hanging"],
      ["3 × 5 ft (90 × 150 cm)", "Entryway, study or reading corner"],
      ["4 × 6 ft (120 × 180 cm)", "Under a coffee table in a small living room"],
      ["5 × 8 ft (150 × 240 cm)", "Living room, with the front legs of the sofa on the rug"],
      ["8 × 10 ft (240 × 300 cm)", "Large living room, or under a double bed"],
      ["Runner, 2.5 ft (75 cm) wide", "Hallways and kitchens"],
    ],
    story: [
      "Our family has worked with chain stitch since 1998, when Mr. Gurpreet Singh Anand started Anand Creations as a small exporter of handmade carpets, cushion covers and chain stitch.",
      "It grew into one of the leading exporters of chain stitch, and was awarded the highest exports from CEPC in 2007-08 and 2008-09. Thread and Design Art now brings the same work directly to your home.",
    ],
    guides: [
      ["Chain stitch vs hand-knotted rugs", "/guides/chain-stitch-vs-hand-knotted-rugs"],
      ["How to clean a chain stitch rug", "/guides/how-to-clean-a-chain-stitch-rug"],
      ["What size runner do you need?", "/guides/hallway-runner-size-guide"],
    ],
  },
  "namda-rugs": {
    h1: "Kashmiri Namda Rugs",
    metaTitle: "Handmade Kashmiri Namda Rugs | Hand-Felted Wool, Chain Stitch Embroidered",
    lede: "Hand-felted wool namda rugs from Kashmir, embroidered by hand in bold chain-stitch florals and fern leaves.",
    filter: (l) => l.category === "Rugs" && /namda/i.test(l.title),
    body: [
      "A namda is one of Kashmir's oldest rug crafts. Layers of raw wool are pressed, soaked and rolled by hand until they felt into a dense, soft mat, with no loom involved. The design is then embroidered by hand in chain stitch with a hooked needle (ari), loop by loop, in bright wool.",
      "Each of these namda rugs is 6 × 10 ft, large enough for a living room, bedroom or under a dining table, and each one is unique. They are warm and soft underfoot and bring strong colour to a room.",
      "Want a namda in a different size or colour? Message us and we can make one for you.",
    ],
    faq: [
      ["What is a namda rug?", "A namda is a traditional Kashmiri rug made by hand-felting wool into a thick mat instead of weaving it, then embroidering the design in chain stitch."],
      ["What size are these namda rugs?", "These namda rugs are 6 × 10 ft (about 180 × 300 cm). Other sizes can be made to order."],
      ["Do you ship namda rugs worldwide?", "Yes. We ship worldwide, with free shipping. For orders to the United States, import duties are included."],
    ],
  },
  "chain-stitch-cushion-covers": {
    h1: "Handmade Cushions & Chain Stitch Cushion Covers",
    metaTitle: "Handmade Kashmiri Chain Stitch Cushion Covers | Handmade Cushions",
    lede: "Handmade cushions and cushion covers: hand-embroidered Kashmiri cushion and pillow covers in silk and wool.",
    filter: (l) => l.category === "Cushion covers",
    body: [
      "These cushion covers are embroidered by hand in Kashmir in chain stitch, in florals, paisleys, cranes and abstract designs. They add colour and texture to a sofa, bed or reading chair, and they make a thoughtful gift.",
      "Use them as decorative pillow covers or throw pillow covers to dress a sofa, bed or window seat. Each embroidered pillow cover is a handmade cushion cover, so no two are exactly alike.",
      "Looking for a set, a particular colour or a different size? Message us and we will make it for you.",
    ],
    faq: [
      ["Are the covers hand-embroidered?", "Yes. Each cover is embroidered by hand in chain stitch by artisans in Kashmir."],
      ["Can you make a set or custom colours?", "Yes. Send us a message with the colours and sizes you need."],
      ["Do you ship worldwide?", "Yes. We ship to customers all over the world, with free shipping. For orders to the United States, import duties are included."],
    ],
  },
  "pashmina-shawls": {
    h1: "Handcrafted Pashmina Shawls",
    metaTitle: "Handcrafted Kashmiri Pashmina Shawls & Scarves",
    lede: "Soft, light pashmina shawls and scarves from Kashmir, some with delicate embroidery.",
    filter: (l) => l.category === "Pashmina",
    body: [
      "Our shawls and scarves are 100% pure pashmina, made in Kashmir. Pashmina is the fine undercoat of mountain goats, traditionally spun and woven by hand. The result is a shawl that is very soft, light and warm. Some of our pieces are finished with embroidery.",
      "Learn how a pashmina shawl is made and how to care for it, or browse the pieces below.",
    ],
    faq: [
      ["What is pashmina?", "Pashmina is the fine, soft undercoat wool of mountain goats, traditionally spun and woven by hand in Kashmir."],
      ["How should I care for a pashmina shawl?", "Dry clean or hand wash gently in cool water, and store it folded in a breathable bag."],
      ["Do you ship pashmina worldwide?", "Yes, we ship worldwide, with free shipping. For orders to the United States, import duties are included."],
    ],
    craft: "pashmina",
  },
  "silk-wall-hangings": {
    h1: "Wall Hangings from Kashmir",
    metaTitle: "Hand Embroidered Wall Hangings from Kashmir | Silk & Wool, Tree of Life",
    lede: "Trees of life, birds, peacocks and chinar leaves, embroidered by hand in Kashmir in silk and wool.",
    filter: (l) => l.category === "Wall hangings",
    body: [
      "Each wall hanging is embroidered by hand in Kashmir in chain stitch on a cotton base, one small loop at a time. Most are silk and a few are wool. They come in about 2 × 3 ft, 2.5 × 4 ft and a larger 3 × 5 ft, good sizes above a console, a bed or a reading chair.",
      "The silk pieces arrive with loops at the top and knotted cotton tassels along the bottom. Hang them from two small hooks or nails, or slide a slim rod through the loops.",
    ],
    faq: [
      ["Are the wall hangings handmade?", "Yes. Each one is embroidered by hand in Kashmir, so small differences in stitch and shade are part of the work."],
      ["How do I hang one?", "Use two small hooks or nails, or slide a slim rod through the loops at the top. The rod is not included."],
      ["Do you ship worldwide?", "Yes. We ship worldwide, with free shipping. For orders to the United States, import duties are included."],
    ],
  },
  "block-print-throws": {
    h1: "Block Print & Dabu Throws",
    metaTitle: "Hand Block Print Cotton Throws | Dabu Mud Resist Sofa Throws",
    lede: "100% cotton throws printed by hand in India with carved wooden blocks and finished with tassels or knotted fringe.",
    filter: (l) => l.category === "Throws",
    body: [
      "Each throw is 50 × 70 in (127 × 178 cm), a good size for the back of a sofa, a reading chair or the foot of a bed. All are in stock and ready to dispatch in 1–2 days.",
      "The floral and tree designs are hand block printed. Carved wooden blocks are pressed onto the cloth one at a time, with a separate block for each colour, and lined up by eye.",
      "The two greys and the indigo are Dabu prints. A paste of mud is pressed onto the cloth with wooden blocks before dyeing. The colour cannot reach the cloth under the mud, so the pattern appears once it is washed away.",
    ],
    faq: [
      ["What are the throws made of?", "100% cotton."],
      ["What is Dabu printing?", "A mud resist technique practised in parts of Rajasthan and Gujarat. Mud paste is printed onto the cloth by hand, the cloth is dyed, and the pattern shows in the pale colour of the cloth where the mud was."],
      ["How do I care for a block print throw?", "Dry cleaning is recommended to protect the hand printed colours. Dry and store it away from direct sunlight."],
      ["Do you ship worldwide?", "Yes, shipping is free worldwide. For orders to the United States, import duties are included."],
    ],
  },
  "block-print-quilts": {
    h1: "Hand Block Print Quilts",
    metaTitle: "Hand Block Print Cotton Quilts & Throws | Reversible Jaipuri Razai",
    lede: "Reversible cotton quilts printed by hand with carved wooden blocks in Jaipur, with a different print on each side.",
    filter: (l) => l.category === "Quilts",
    body: [
      "These are Gadh prints. Gadh is the background block in Indian block printing: a carved wooden block that lays down the ground colour while leaving the flowers clear. An outline block (rekh) then draws the fine lines, and a filler block (datta) adds colour inside them. Each block is lined up by eye and pressed by hand, again and again across the cloth.",
      "Both sides are pure 60 x 60 cotton, layered over natural kapas cotton and quilted together with running stitches. The filling breathes, so a quilt feels light and comfortable through the seasons. Use it on the bed, or as a throw over a sofa or reading chair.",
      "Every quilt is made to order in two sizes: 60 × 90 in for a twin or single bed or a sofa throw, and 90 × 108 in for a queen bed, or a king bed with a shorter drop at the sides. Prices here are for 60 × 90 in. Order the larger size on Etsy, or send us a message.",
    ],
    faq: [
      ["Are the quilts really printed by hand?", "Yes. Both sides are printed by hand with carved wooden blocks. Small shifts in colour, tiny gaps and slight overlaps are the marks of the hand."],
      ["What is inside?", "Kapas, which is natural pure cotton. The fabric is also 100% cotton."],
      ["Which size fits my bed?", "60 × 90 in suits a twin or single bed, with about 11 in hanging on each side of a twin, or a sofa. 90 × 108 in suits a full or queen bed, with about 15 in on each side of a queen, or a king bed with about 7 in on each side."],
      ["How do I care for a block print quilt?", "Dry cleaning is recommended to protect the printed colours and the cotton filling. Air it in the shade now and then."],
      ["Do you ship worldwide?", "Yes, shipping is free worldwide. Quilts are made to order and dispatched within 1 to 2 weeks. For orders to the United States, import duties are included."],
    ],
  },
  "velvet-suzani-jackets": {
    h1: "Velvet Suzani Jackets",
    metaTitle: "Handmade Velvet Suzani Jackets | Hand Embroidered Boho Jackets for Women",
    lede: "Open-front velvet jackets covered in hand Suzani embroidery, completely handmade in India. One free size that fits most.",
    filter: (l) => l.category === "Jackets",
    body: [
      "Suzani takes its name from suzan, the Persian word for needle. The craft began centuries ago in Central Asia, in what is now Uzbekistan and Tajikistan, where mothers and daughters embroidered suzanis together for a bride's dowry. Their flowers, vines, suns and birds were stitched as wishes for joy, health and a long life. Over time the needlework travelled along the old trade routes into India, where artisans have made it their own.",
      "Each jacket is completely handmade. Heavyweight 450 GSM cotton velvet is cut to the pattern, the design is drawn onto it by hand, and every motif is filled in by hand with chain stitch and couching, building dense, slightly raised colour. A single panel can take days. The panels are then joined, lined and finished by hand.",
      "Every jacket is one free size: open front, embroidered stand collar, full-length sleeves and a relaxed boxy fit that suits most people. Shipping is free worldwide.",
    ],
    faq: [
      ["Are the jackets really handmade?", "Yes. Each jacket is completely handmade in India, and all of the Suzani embroidery is done by hand."],
      ["What size are they?", "One free size that fits most people: chest 46 in (117 cm) all round, length 26 in (66 cm), shoulder 17.5 in, sleeve 24 in. The open front and boxy shape leave room to layer."],
      ["How do I care for a velvet Suzani jacket?", "Dry clean only, and store it on a hanger away from damp."],
      ["Do you ship worldwide?", "Yes, shipping is free worldwide. For orders to the United States, import duties are included."],
    ],
  },
};

export const itemsFor = (slug) => LISTINGS.filter(PAGES[slug].filter);
export const pageCount = (slug) => Math.max(1, Math.ceil(itemsFor(slug).length / PER_PAGE));
export const pagePath = (slug, n) => (n <= 1 ? `/collections/${slug}` : `/collections/${slug}/page/${n}`);

export function collectionParams() {
  const out = [];
  for (const slug of Object.keys(PAGES)) for (let n = 2; n <= pageCount(slug); n++) out.push({ slug, n: String(n) });
  return out;
}

export function collectionMetadata(slug, n = 1) {
  const p = PAGES[slug];
  if (!p) return {};
  const total = pageCount(slug);
  if (n < 1 || n > total) return {};
  const suffix = n > 1 ? ` – Page ${n} of ${total}` : "";
  return {
    title: p.metaTitle + suffix,
    description: n > 1 ? `${p.lede} Page ${n} of ${total}.` : p.lede,
    alternates: { canonical: pagePath(slug, n) },
  };
}

function Extras({ p, items }) {
  const prices = items.map((i) => PRICES[i.id]).filter(Boolean);
  const money = (v) => new Intl.NumberFormat("en-IN", { style: "currency", currency: PRICES_CURRENCY, maximumFractionDigits: 0 }).format(v);
  return (
    <>
      <section className="wrap photo-strip">
        {p.photos.map(([id, i]) => {
          const it = byId[id];
          const code = it && (it.images[i] || it.images[0]);
          return code ? <img key={id} src={imgUrl(code)} alt={`${it.pageTitle}, close view`} loading="lazy" /> : null;
        })}
      </section>
      <section className="wrap prose narrow">
        <h2>What size do you need?</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Size</th><th>Works well for</th></tr></thead>
            <tbody>{p.sizes.map(([s, u]) => <tr key={s}><th scope="row">{s}</th><td>{u}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt">These are common sizes to help you choose. Custom sizes are made to order.</p>
        {prices.length > 0 && (
          <>
            <h2>What do they cost?</h2>
            <p>
              Our chain stitch rugs currently run from {money(Math.min(...prices))} to {money(Math.max(...prices))}, depending on
              size, material and detail. Etsy converts the price to your currency at checkout.
            </p>
          </>
        )}
        <h2>A family craft since 1998</h2>
        <div className="tiles two artisans">
          {ARTISANS.map((a) => (
            <img key={a.src} src={a.src} alt={a.alt} width="760" height="508" loading="lazy" />
          ))}
        </div>
        {p.story.map((t) => <p key={t}>{t}</p>)}
        <p><Link href="/about" className="btn-line">Read our story</Link></p>
        <h2>Helpful guides</h2>
        <ul className="ticks">{p.guides.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
      </section>
    </>
  );
}

function Pager({ slug, n, total }) {
  if (total < 2) return null;
  return (
    <nav className="pager" aria-label="Collection pages">
      {n > 1 && <Link href={pagePath(slug, n - 1)} rel="prev">← Previous</Link>}
      {Array.from({ length: total }, (_, i) => i + 1).map((k) =>
        k === n ? (
          <b key={k} aria-current="page">{k}</b>
        ) : (
          <Link key={k} href={pagePath(slug, k)}>{k}</Link>
        )
      )}
      {n < total && <Link href={pagePath(slug, n + 1)} rel="next">Next →</Link>}
    </nav>
  );
}

export default function CollectionView({ slug, n = 1 }) {
  const p = PAGES[slug];
  const items = itemsFor(slug);
  const total = pageCount(slug);
  const shown = items.slice((n - 1) * PER_PAGE, n * PER_PAGE);
  const first = n === 1;
  const craftHref = p.craft === "pashmina" ? "/craft/pashmina" : "/craft/chain-stitch-rugs";
  const url = `${SITE_URL}${pagePath(slug, n)}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: first ? p.h1 : `${p.h1} – Page ${n}`,
      url,
      description: p.lede,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: shown.map((it, i) => ({
          "@type": "ListItem",
          position: (n - 1) * PER_PAGE + i + 1,
          url: `${SITE_URL}/product/${it.id}`,
          name: it.pageTitle,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: p.h1, item: `${SITE_URL}${pagePath(slug, 1)}` },
        ...(first ? [] : [{ "@type": "ListItem", position: 3, name: `Page ${n}` }]),
      ],
    },
  ];
  if (first)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldHtml(ld)} />
      <section className="page-head">
        <p className="eyebrow">Collection{first ? "" : ` · Page ${n} of ${total}`}</p>
        <h1>{first ? p.h1 : `${p.h1}, page ${n}`}</h1>
        <p className="lede">{p.lede}</p>
      </section>
      {first && (
        <section className="wrap prose">
          {p.body.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
          {p.craft && (
            <p>
              <Link href={craftHref} className="btn-line">How it is made</Link>
            </p>
          )}
        </section>
      )}
      <section className="wrap section">
        <p className="center muted">
          Showing {(n - 1) * PER_PAGE + 1}–{(n - 1) * PER_PAGE + shown.length} of {items.length} designs
        </p>
        <div className="grid">
          {shown.map((it) => (
            <Card key={it.id} item={it} />
          ))}
        </div>
        <Pager slug={slug} n={n} total={total} />
        <p className="center mt">
          <Link href="/shop" className="btn">See all {LISTINGS.length} listings, with filters</Link>
        </p>
      </section>
      {first && p.sizes && <Extras p={p} items={items} />}
      {first && (
        <section className="wrap prose">
          <h2>Frequently asked questions</h2>
          {p.faq.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <p>
            Questions? <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>.
          </p>
        </section>
      )}
    </>
  );
}
