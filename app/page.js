import Link from "next/link";
import Card from "./Card";
import ArtisanFilm from "./ArtisanFilm";
import Hero from "./Hero";
import { LISTINGS, byId, imgUrl, pick, SHOP_URL, CONTACT } from "./catalog";

const FEATURED = [
  "4357753898", "4468765230", "4373949875", "4373929598",
  "4508913109", "4495914846", "4486232059", "4361892195",
];

// Banner slideshow. Each entry is a listing; `src` overrides its first photo, `focus` keeps the piece in frame.
const BANNER = [
  { id: "4342135795", name: "Navy medallion runner", src: "/images/navy-hallway.jpg", focus: "50% 45%" },
  { id: "4332018119", name: "Multicolour floral chain-stitch rug", focus: "50% 70%" },
  { id: "4647624840", name: "Peacock silk wall hanging", focus: "50% 35%" },
  { id: "4647015883", name: "Coral lotus cushion covers, sold as a pair", focus: "50% 45%" },
  { id: "4640675331", name: "Turquoise floral pashmina shawl", focus: "50% 6%" },
];

export default function Home() {
  const slides = BANNER.filter((b) => byId[b.id] && !byId[b.id].sold).map((b) => {
    const code = byId[b.id].images[0];
    return {
      focus: b.focus,
      alt: byId[b.id].pageTitle,
      src: b.src || imgUrl(code, "1588xN"),
      srcSet: b.src ? undefined : `${imgUrl(code)} 794w, ${imgUrl(code, "1588xN")} 1588w`,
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
  const quilts = LISTINGS.filter((l) => l.category === "Quilts").length;
  const quiltImg = byId["4649840996"]?.images[0];
  const throws = LISTINGS.filter((l) => l.category === "Throws").length;
  const throwImg = byId["4650134779"]?.images[0];
  const jacketImg = byId["4645555248"]?.images[0];

  return (
    <>
      <Hero slides={slides}>
        <p className="eyebrow">Family craft since 1998</p>
        <h1>Handmade Kashmiri chain-stitch rugs, cushions, cushion covers &amp; pashmina</h1>
        <p>
          Chain-stitch rugs and cushion covers embroidered loop by loop, and pashmina shawls made in
          Kashmir. From a family that has worked with these crafts since 1998.
        </p>
        <div className="row">
          <Link href="/shop" className="btn">Shop the collection</Link>
          <Link href="/craft/chain-stitch-rugs" className="btn ghost">How it&apos;s made</Link>
        </div>
      </Hero>

      <section className="wrap section">
        <h2 className="center">Shop by category</h2>
        <div className="tiles">
          <Link href="/collections/kashmiri-rugs" className="tile">
            <img src="/images/orange-hallway.jpg" alt="Orange handmade chain-stitch rug runner in a hallway" loading="lazy" />
            <span>Rugs <small>{rugs} designs</small></span>
          </Link>
          <Link href="/collections/namda-rugs" className="tile">
            {namdaImg && <img src={imgUrl(namdaImg)} alt="Hand-felted Kashmiri namda rug with chain-stitch floral embroidery" loading="lazy" />}
            <span>Namda rugs <small>{namdas} designs</small></span>
          </Link>
          <Link href="/collections/chain-stitch-cushion-covers" className="tile">
            {cushionImg && <img src={imgUrl(cushionImg)} alt="Hand-embroidered chain-stitch cushion cover" loading="lazy" />}
            <span>Cushion covers <small>{cushions} designs</small></span>
          </Link>
          <Link href="/collections/silk-wall-hangings" className="tile">
            {wallImg && <img src={imgUrl(wallImg)} alt="Silk wall hanging with a hand-embroidered tree of life" loading="lazy" />}
            <span>Wall hangings <small>{walls} designs</small></span>
          </Link>
          <Link href="/collections/pashmina-shawls" className="tile">
            {pashImg && <img src={imgUrl(pashImg)} alt="Handcrafted Kashmiri pashmina shawl" loading="lazy" />}
            <span>Pashmina <small>{pash} pieces</small></span>
          </Link>
          <Link href="/collections/velvet-suzani-jackets" className="tile">
            {jacketImg && <img src={imgUrl(jacketImg)} alt="Handmade velvet Suzani jacket with hand embroidery" loading="lazy" />}
            <span>Suzani jackets <small>{jackets} designs</small></span>
          </Link>
          <Link href="/collections/block-print-quilts" className="tile">
            {quiltImg && <img src={imgUrl(quiltImg)} alt="Hand block printed cotton quilt with pink poppies on blue" loading="lazy" />}
            <span>Block print quilts <small>{quilts} designs</small></span>
          </Link>
          <Link href="/collections/block-print-throws" className="tile">
            {throwImg && <img src={imgUrl(throwImg)} alt="Hand block printed cotton throw with blue palms draped over a sofa" loading="lazy" />}
            <span>Block print throws <small>{throws} designs</small></span>
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="center">Featured pieces</h2>
        <div className="grid">
          {featured.map((it) => (
            <Card key={it.id} item={it} />
          ))}
        </div>
        <p className="center mt">
          <Link href="/shop" className="btn">View all {LISTINGS.length} listings</Link>
        </p>
      </section>

      <section className="split">
        {craftImg && <img src={imgUrl(craftImg, "1588xN")} alt="Mustard yellow chain-stitch rug embroidered with flowers, leaves and vines" loading="lazy" />}
        <div>
          <p className="eyebrow">Our craft</p>
          <h2>One continuous chain, thousands of stitches</h2>
          <p>
            A chain-stitch rug is embroidered, not woven: a hooked needle draws loop after loop of
            wool or silk through a base cloth until the design fills in. Learn how a rug goes from
            drawing to finished piece.
          </p>
          <Link href="/craft/chain-stitch-rugs" className="btn-line big">How chain-stitch rugs are made</Link>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="center">See it made by hand</h2>
        <ArtisanFilm caption="Two of our artisans in Kashmir embroider one large floral piece, loop by loop." />
      </section>

      <section className="split rev">
        <div>
          <p className="eyebrow">Pashmina</p>
          <h2>Soft, light and made to last</h2>
          <p>
            Pashmina is the fine undercoat of mountain goats, spun and woven by hand and often
            finished with delicate embroidery. See how a shawl is made, and how to care for it.
          </p>
          <Link href="/craft/pashmina" className="btn-line big">Handcrafted pashmina shawls</Link>
        </div>
        {pashImg && <img src={imgUrl(pashImg)} alt="Handcrafted pashmina shawl" loading="lazy" />}
      </section>

      <section className="wrap section about-strip">
        <h2>Follow our work</h2>
        <p>
          New designs, studio moments and finished pieces, shared as we make them.
        </p>
        <p>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-line big">Instagram ↗</a>{" "}
          <a href="https://in.pinterest.com/Threadandesignart/" target="_blank" rel="noopener noreferrer" className="btn-line big">Pinterest ↗</a>{" "}
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn-line big">Etsy ↗</a>
        </p>
      </section>

      <section className="wrap section about-strip">
        <h2>About Thread and Design Art</h2>
        <p>
          A small business bringing Kashmiri handicraft to homes around the world.
          Custom sizes are available on request.
        </p>
        <p>
          <Link href="/about" className="btn-line big">Our story</Link>{" "}
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn-line big">Visit our Etsy shop ↗</a>
        </p>
      </section>
    </>
  );
}
