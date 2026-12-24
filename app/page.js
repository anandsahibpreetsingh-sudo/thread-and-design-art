import Link from "next/link";
import Card from "./Card";
import ArtisanFilm from "./ArtisanFilm";
import Hero from "./Hero";
import Stitched from "./Stitched";
import { COLOURS } from "../lib/colours";
import { LISTINGS, byId, imgUrl, pick, SHOP_URL, CONTACT } from "./catalog";

const FEATURED = [
  "4357753898", "4468765230", "4373949875", "4373929598",
  "4508913109", "4495914846", "4486232059", "4361892195",
];

// Slideshow at the top of the homepage. `stitch` is a word picture (app/Stitched.js),
// `tone` a colour from globals.css, `id` the listing whose first photo is shown.
const SLIDES = [
  {
    stitch: "brand", alt: "Thread & Design Art", tone: "plum", id: "4332018119", focus: "50% 70%",
    title: "Handmade Kashmiri chain-stitch rugs, cushions, cushion covers & pashmina",
    body: "Embroidered loop by loop, by a family that has worked with these crafts since 1998.",
    href: "/shop", cta: "Shop the collection", href2: "/craft/chain-stitch-rugs", cta2: "How it's made",
  },
  {
    stitch: "hero-walls", alt: "Wall hangings", tone: "teal", id: "4647624840", focus: "50% 40%",
    title: "Peacocks, birds and trees of life",
    body: "Silk chain stitch on a cotton base, finished with tassels and ready to hang.",
    href: "/collections/silk-wall-hangings", cta: "See wall hangings",
  },
  {
    stitch: "hero-cushions", alt: "Cushion covers", tone: "cobalt", id: "4647017598", focus: "50% 50%",
    title: "A garden for your sofa",
    body: "Florals, paisleys, kilims and cranes, each cover embroidered by hand in Kashmir.",
    href: "/collections/chain-stitch-cushion-covers", cta: "See cushion covers",
  },
  {
    stitch: "hero-rugs", alt: "Bold rugs", tone: "coral", id: "4646018355", focus: "50% 80%",
    title: "Midnight Bloom, our own design",
    body: "Hand-tufted in wool, with a border cut around every flower. Made to order in other sizes too.",
    href: "/collections/kashmiri-rugs", cta: "See all rugs",
  },
  {
    stitch: "pashmina", alt: "Pashmina", tone: "fuchsia", id: "4640654698", focus: "50% 45%",
    title: "Soft, light and warm",
    body: "100% pure pashmina shawls and scarves, made in Kashmir and ready to dispatch.",
    href: "/collections/pashmina-shawls", cta: "See pashmina",
  },
  {
    stitch: "hero-jackets", alt: "Suzani jackets", tone: "marigold", id: "4645570308", focus: "50% 35%",
    title: "Wear the embroidery",
    body: "Open-front velvet jackets, with tigers, cats and flowers stitched by hand.",
    href: "/collections/velvet-suzani-jackets", cta: "See jackets",
  },
];

export default function Home() {
  const slides = SLIDES.filter((s) => byId[s.id]).map((s) => {
    const code = byId[s.id].images[0];
    return {
      ...s,
      photo: imgUrl(code, "1588xN"),
      srcSet: `${imgUrl(code)} 794w, ${imgUrl(code, "1588xN")} 1588w`,
      photoAlt: byId[s.id].pageTitle,
      photoHref: `/product/${s.id}`,
    };
  });
  const featured = pick(FEATURED);
  const rugs = LISTINGS.filter((l) => l.category === "Rugs").length;
  const cushions = LISTINGS.filter((l) => l.category === "Cushion covers").length;
  const pash = LISTINGS.filter((l) => l.category === "Pashmina").length;
  const namdas = LISTINGS.filter((l) => /namda/i.test(l.title)).length;
  const namdaImg = byId["4630286838"]?.images[0];
  const cushionImg = byId["4508913109"]?.images[0];
  const pashImg = byId["4486232059"]?.images[0];
  const craftImg = byId["4331608121"]?.images[1];
  const jackets = LISTINGS.filter((l) => l.category === "Jackets").length;
  const walls = LISTINGS.filter((l) => l.category === "Wall hangings").length;
  const wallImg = byId["4647621566"]?.images[0];
  const jacketImg = byId["4645555248"]?.images[0];

  return (
    <>
      <Hero slides={slides} />

      <section className="band ivory">
        <div className="wrap">
          <h2><Stitched name="pick-a-colour" alt="Pick a colour" /></h2>
          <p className="band-lede">Start with a yarn. We will show you every piece that uses it.</p>
          <div className="yarns">
            {COLOURS.map((c) => (
              <Link key={c.key} href={`/shop?colour=${c.key}`} className="yarn">
                <img src={`/images/stitch/yarn-${c.key}.webp`} width="300" height="383" alt="" loading="lazy" />
                <span>{c.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band marigold"><div className="wrap">
        <h2><Stitched name="find-your-piece" alt="Find your piece: shop by category" /></h2>
        <div className="tiles">
          <Link href="/collections/kashmiri-rugs" className="tile coral">
            <img src={imgUrl(byId["4646018355"].images[0])} alt="Navy hand-tufted wool rug with bright flowers" loading="lazy" />
            <span>Rugs <small>{rugs} designs</small></span>
          </Link>
          <Link href="/collections/namda-rugs" className="tile green">
            {namdaImg && <img src={imgUrl(namdaImg)} alt="Hand-felted Kashmiri namda rug with chain-stitch floral embroidery" loading="lazy" />}
            <span>Namda rugs <small>{namdas} designs</small></span>
          </Link>
          <Link href="/collections/chain-stitch-cushion-covers" className="tile cobalt">
            {cushionImg && <img src={imgUrl(cushionImg)} alt="Hand-embroidered chain-stitch cushion cover" loading="lazy" />}
            <span>Cushion covers <small>{cushions} designs</small></span>
          </Link>
          <Link href="/collections/silk-wall-hangings" className="tile teal">
            {wallImg && <img src={imgUrl(wallImg)} alt="Silk wall hanging with a hand-embroidered tree of life" loading="lazy" />}
            <span>Wall hangings <small>{walls} designs</small></span>
          </Link>
          <Link href="/collections/pashmina-shawls" className="tile fuchsia">
            {pashImg && <img src={imgUrl(pashImg)} alt="Handcrafted Kashmiri pashmina shawl" loading="lazy" />}
            <span>Pashmina <small>{pash} pieces</small></span>
          </Link>
          <Link href="/collections/velvet-suzani-jackets" className="tile plum">
            {jacketImg && <img src={imgUrl(jacketImg)} alt="Handmade velvet Suzani jacket with hand embroidery" loading="lazy" />}
            <span>Suzani jackets <small>{jackets} designs</small></span>
          </Link>
        </div>
      </div></section>

      <section className="band teal"><div className="wrap">
        <h2><Stitched name="featured" alt="Featured pieces" /></h2>
        <div className="grid">
          {featured.map((it) => (
            <Card key={it.id} item={it} />
          ))}
        </div>
        <p className="center mt">
          <Link href="/shop" className="btn">View all {LISTINGS.length} listings</Link>
        </p>
      </div></section>

      <section className="band split coral">
        {craftImg && <img src={imgUrl(craftImg, "1588xN")} alt="Mustard yellow chain-stitch rug embroidered with flowers, leaves and vines" loading="lazy" />}
        <div>
                    <h2><Stitched name="stitch-by-stitch" alt="Stitch by stitch" /></h2>
          <h3>One continuous chain, thousands of stitches</h3>
          <p>
            A chain-stitch rug is embroidered, not woven: a hooked needle draws loop after loop of
            wool or silk through a base cloth until the design fills in. Learn how a rug goes from
            drawing to finished piece.
          </p>
          <Link href="/craft/chain-stitch-rugs" className="btn-line big">How chain-stitch rugs are made</Link>
        </div>
      </section>

      <section className="band plum"><div className="wrap">
        <h2><Stitched name="made-by-hand" alt="See it made by hand" /></h2>
        <ArtisanFilm caption="Two of our artisans in Kashmir embroider one large floral piece, loop by loop." />
      </div></section>

      <section className="band split rev fuchsia">
        <div>
                    <h2><Stitched name="pashmina" alt="Pashmina" /></h2>
          <h3>Soft, light and made to last</h3>
          <p>
            Pashmina is the fine undercoat of mountain goats, spun and woven by hand and often
            finished with delicate embroidery. See how a shawl is made, and how to care for it.
          </p>
          <Link href="/craft/pashmina" className="btn-line big">Handcrafted pashmina shawls</Link>
        </div>
        {pashImg && <img src={imgUrl(pashImg)} alt="Handcrafted pashmina shawl" loading="lazy" />}
      </section>

      <section className="band cobalt about-strip"><div className="wrap">
        <h2><Stitched name="follow" alt="Follow our work" /></h2>
        <p>
          New designs, studio moments and finished pieces, shared as we make them.
        </p>
        <p>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-line big">Instagram ↗</a>{" "}
          <a href="https://in.pinterest.com/Threadandesignart/" target="_blank" rel="noopener noreferrer" className="btn-line big">Pinterest ↗</a>{" "}
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn-line big">Etsy ↗</a>
        </p>
      </div></section>

      <section className="band marigold about-strip"><div className="wrap">
        <h2><Stitched name="our-story" alt="Our story: about Thread and Design Art" /></h2>
        <p>
          A small business bringing Kashmiri handicraft to homes around the world.
          Custom sizes are available on request.
        </p>
        <p>
          <Link href="/about" className="btn-line big">Our story</Link>{" "}
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn-line big">Visit our Etsy shop ↗</a>
        </p>
      </div></section>
    </>
  );
}
