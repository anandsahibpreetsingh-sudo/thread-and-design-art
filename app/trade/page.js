import Link from "next/link";
import QuoteForm from "./QuoteForm";
import { ARTISANS, byId, imgUrl } from "../catalog";
import { MIN_PIECES, MIN_COVERS, productFor } from "../../lib/trade";

export const metadata = {
  title: "Trade & bulk orders",
  description:
    "Order handmade rugs, cushion covers, wall hangings and pashmina in quantity for a shop, hotel or design project. Custom sizes and designs. Ask for a quote.",
  alternates: { canonical: "/trade" },
};

const STEPS = [
  ["Tell us what you need", "Choose the products, sizes and quantity in the form below. Add a photo if you have a design in mind."],
  ["We send your quote", "You hear back within 1-2 working days, with a price based on the quantity, size and design."],
  ["We make your order", "Once you have agreed the design, price and delivery date with us, work on your order begins."],
];

export default async function Trade(props) {
  const searchParams = await props.searchParams;
  const item = byId[String(searchParams?.piece ?? "")];
  const piece = item && { id: item.id, title: item.pageTitle, image: imgUrl(item.images[0], "300x300"), product: productFor(item) };
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Trade &amp; bulk orders</p>
        <h1>Handmade pieces for your shop, hotel or project</h1>
        <p className="lede">
          Order any of our rugs, cushion covers, wall hangings, pashmina shawls or Suzani jackets in
          quantity, in our designs or your own.
        </p>
        <p className="mt"><a className="btn" href="#quote">Ask for a quote</a></p>
      </section>

      <section className="wrap prose two">
        <div>
          <h2>Who we work with</h2>
          <ul className="ticks">
            <li><b>Interior designers and architects</b> furnishing a home or project</li>
            <li><b>Shops and boutiques</b> looking for handmade stock</li>
            <li><b>Hotels, villas and rentals</b> that need matching pieces for several rooms</li>
          </ul>
        </div>
        <div>
          <h2>What to know</h2>
          <ul className="ticks">
            <li><b>Minimum order</b>: {MIN_PIECES} pieces, or {MIN_COVERS} if you only need cushion covers</li>
            <li><b>Interior designers and architects</b>: single pieces are welcome for design projects. The {MIN_PIECES}-piece minimum applies to shops and bulk orders</li>
            <li><b>Custom work</b>: we can change the size and colours, or make your own design</li>
            <li><b>Price</b>: depends on the quantity, size and design</li>
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="center">How it works</h2>
        <ol className="steps">
          {STEPS.map(([h, p], i) => (
            <li key={h}>
              <span className="num">{i + 1}</span>
              <div>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section" id="quote">
        <h2 className="center">Ask for a quote</h2>
        <QuoteForm key={piece?.id || "none"} piece={piece || null} />
      </section>

      <section className="wrap section">
        <h2 className="center">Made by hand in Kashmir</h2>
        <div className="tiles two artisans film-photos">
          {ARTISANS.map((a) => (
            <img key={a.src} src={a.src} alt={a.alt} width="760" height="508" loading="lazy" />
          ))}
        </div>
        <p className="center"><Link href="/craft/chain-stitch-rugs" className="btn-line big">How chain stitch is made</Link></p>
      </section>
    </>
  );
}
