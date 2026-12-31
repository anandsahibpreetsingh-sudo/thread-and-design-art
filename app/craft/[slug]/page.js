import Link from "next/link";
import { notFound } from "next/navigation";
import { byId, imgUrl, ARTISANS, STITCH_FILM } from "../../catalog";
import ArtisanFilm from "../../ArtisanFilm";

const PAGES = {
  "chain-stitch-rugs": {
    metaTitle: "How Kashmiri chain-stitch rugs are made",
    eyebrow: "Our craft",
    title: "How Kashmiri chain-stitch rugs are made",
    lede:
      "A chain-stitch rug is embroidered, not woven. A hooked needle draws loops of yarn through a base cloth, one chain at a time, until the whole design is filled in.",
    steps: [
      ["The base cloth", "The work starts with a tightly woven base cloth. The artisan sits on the floor and drapes it over the knees, with no loom or frame."],
      ["The design", "The pattern is drawn or printed onto the cloth. Traditional motifs include Aubusson florals, tree of life, kilim geometry and modern art."],
      ["The hooked needle", "The artisan works with a short hooked needle, often called an aari. Each pull creates a loop that locks into the one before, forming a continuous chain."],
      ["Filling in colour", "Rows of chain stitch are laid side by side in wool, silk or crewel yarn. Tight rows give the rug its dense, textured surface and sharp colour detail."],
      ["Finishing", "The rug is trimmed and pressed, then backed and edged so it lies flat and wears well."],
      ["Checked and shipped", "Every piece is inspected for stitch evenness and colour before it is packed and sent."],
    ],
    compare: {
      head: ["", "Chain stitch", "Hand-knotted", "Hand-tufted"],
      rows: [
        ["How it is made", "Embroidered loops on a base cloth", "Individual knots tied on a loom", "Yarn punched through a backing"],
        ["Look and feel", "Dense, textured, painterly detail", "Dense pile, very durable", "Plush, modern designs"],
        ["Typical use", "Living rooms, bedrooms, hallways, wall hangings", "Heavy-traffic rooms", "Bedrooms, lounges"],
      ],
    },
    care: [
      "Vacuum gently without a beater bar, in the direction of the stitches.",
      "Blot spills straight away with a clean cloth. Do not rub or soak.",
      "Rotate the rug now and then so wear and sunlight are even.",
      "For deep cleaning, use a professional who handles wool and silk rugs.",
    ],
    gallery: [
      ["4332018119", 1],
      ["4331608121", 2],
      ["4338424780", 1],
      ["4333266320", 0],
    ],
    film: "Two of our artisans in Kashmir work on one large floral piece, side by side. Each fills in the design by hand, one small loop at a time.",
    stitchFilm: "An illustrative film of how chain stitch is made. The hook goes down through the cloth and brings up a loop, one after another along the drawn design.",
    cta: ["Shop chain-stitch rugs", "/shop?cat=Rugs&tech=Chain%20stitch"],
  },
  pashmina: {
    metaTitle: "How Kashmiri pashmina shawls are made",
    eyebrow: "Our craft",
    title: "From mountain goat to pashmina shawl",
    lede:
      "Pashmina begins on the high, cold plateau of Ladakh and is finished in the workshops of the Kashmir valley. Our shawls and scarves are 100% pure pashmina, made in Kashmir. This is how the traditional craft works.",
    story: {
      title: "Where pashmina comes from",
      paras: [
        "The Changthang plateau in Ladakh is one of the coldest places people live. To survive the winter, the Changthangi goats raised there grow a very fine, downy layer beneath their rough outer coat. That soft underlayer is called pashm, and it gives pashmina its name.",
        "In spring the goats begin to shed it naturally. The Changpa, the nomadic herders of the plateau, gather the loose down with combs instead of shearing the animal. Each goat gives only a small amount a year, which is a large part of why real pashmina is costly.",
        "The raw pashm is then carried to the Kashmir valley, where families have cleaned, spun, woven and embroidered it for centuries.",
      ],
    },
    steps: [
      ["Combing the goats", "Herders comb out the winter down in spring, when it comes loose by itself. At this point it is still mixed with coarse hair and dust."],
      ["Cleaning and dehairing", "The coarse outer hairs are separated from the down by hand. Only the softest fibre is kept, because a few stray hairs can make a shawl feel rough."],
      ["Spinning on the yinder", "The clean fibre is drawn into thread on a yinder, the wooden spinning wheel of Kashmir. This work is traditionally done by women at home. The fibre is so fine that the thread breaks easily, so it needs a light, practised hand."],
      ["Setting up the loom", "The thread is wound, strengthened and laid out lengthwise as the warp, then tied to the handloom one end at a time."],
      ["Weaving", "The weaver passes the shuttle back and forth by hand to build a light, warm cloth. Small irregularities in the weave are a normal sign of handwork."],
      ["Washing and dyeing", "The woven cloth is washed to bring out its softness. Colour is added either to the yarn before weaving or to the finished cloth."],
      ["Hand embroidery", "On embroidered shawls, the pattern is first marked on the cloth, then filled in with needle and thread. Designs range from a paisley border to jaal, an all-over trellis of flowers. The more of the shawl it covers, the longer it takes."],
      ["Finishing", "Loose threads are trimmed, the edges or fringe are finished, and the shawl is washed, pressed and checked before it is folded."],
    ],
    facts: {
      title: "Good to know when buying pashmina",
      items: [
        ["Pashmina and cashmere", "Pashmina is a type of cashmere: the especially fine kind traditionally spun and woven by hand in Kashmir."],
        ["What the GI mark means", "“Kashmir Pashmina” is a protected name in India. Shawls carrying its official GI label have been tested as hand-spun and hand-woven from fibre no thicker than 16 microns. If you would like to know whether a particular shawl carries the label, ask us before you order."],
        ["What to look for", "Real pashmina feels soft and warm very quickly, drapes lightly and has a matt look. A very shiny, perfectly even and very cheap “pashmina” is usually a synthetic or a blend."],
      ],
    },
    care: [
      "Keep it dry-clean only or hand wash gently in cool water with a mild wool wash.",
      "Do not wring or twist. Press out water in a towel and dry flat in the shade.",
      "Store folded in a breathable cotton bag, away from damp.",
      "Pilling on a soft fibre is normal. A gentle hand brush smooths it away.",
    ],
    gallery: [
      ["4486232059", 0],
      ["4486232059", 1],
      ["4479508801", 0],
      ["4479514904", 1],
    ],
    cta: ["Shop pashmina", "/shop?cat=Pashmina"],
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const p = PAGES[params.slug];
  return p ? { title: p.metaTitle, description: p.lede, alternates: { canonical: `/craft/${params.slug}` } } : {};
}

export default async function Craft(props) {
  const params = await props.params;
  const p = PAGES[params.slug];
  if (!p) notFound();
  const photos = p.gallery
    .map(([id, i]) => {
      const it = byId[id];
      const code = it && it.images[i];
      return code ? { src: imgUrl(code), alt: it.name } : null;
    })
    .filter(Boolean);

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">{p.eyebrow}</p>
        <h1>{p.title}</h1>
        <p className="lede">{p.lede}</p>
      </section>

      {photos.length > 0 && (
        <section className="wrap photo-strip">
          {photos.map((ph, i) => (
            <img key={i} src={ph.src} alt={ph.alt} loading="lazy" />
          ))}
        </section>
      )}

      {p.film && (
        <section className="wrap section">
          <h2 className="center">Watch it being made</h2>
          <ArtisanFilm caption={p.film} />
        </section>
      )}

      {p.story && (
        <section className="wrap section narrow">
          <h2>{p.story.title}</h2>
          {p.story.paras.map((t) => (
            <p key={t.slice(0, 30)}>{t}</p>
          ))}
        </section>
      )}

      <section className="wrap section">
        <div className="tiles two artisans">
          {ARTISANS.map((a) => (
            <img key={a.src} src={a.src} alt={a.alt} width="760" height="508" loading="lazy" />
          ))}
        </div>
        <h2 className="center">From start to finish</h2>
        <ol className="steps">
          {p.steps.map(([h, t], i) => (
            <li key={h}>
              <span className="num">{i + 1}</span>
              <div>
                <h3>{h}</h3>
                <p>{t}</p>
              </div>
            </li>
          ))}
        </ol>
        {p.stitchFilm && <ArtisanFilm film={STITCH_FILM} caption={p.stitchFilm} />}
      </section>

      {p.compare && (
        <section className="wrap section">
          <h2 className="center">Chain stitch compared</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>{p.compare.head.map((h, i) => <th key={i}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {p.compare.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {p.facts && (
        <section className="wrap section narrow">
          <h2>{p.facts.title}</h2>
          {p.facts.items.map(([h, t]) => (
            <div key={h}>
              <h3>{h}</h3>
              <p>{t}</p>
            </div>
          ))}
        </section>
      )}

      <section className="wrap section narrow">
        <h2>Caring for yours</h2>
        <ul className="ticks">
          {p.care.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="mt">
          <Link href={p.cta[1]} className="btn">{p.cta[0]}</Link>{" "}
          <Link href="/about" className="btn ghost">About us</Link>
        </p>
      </section>
    </>
  );
}
