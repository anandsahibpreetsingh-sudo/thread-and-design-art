import Link from "next/link";
import { notFound } from "next/navigation";
import Card from "../../Card";
import ArtisanFilm from "../../ArtisanFilm";
import { LISTINGS, byId, imgUrl, listingUrl, CONTACT, SHOP_URL, ETSY_RATING, ARTISANS } from "../../catalog";
import { PRICES, PRICES_CURRENCY } from "../../../data/prices";
import { Price, InrPrice } from "../../currency";
import { MIN_PIECES, MIN_COVERS } from "../../../lib/trade";
import { PAY, PAY_ON, RAZORPAY_INTL } from "../../../lib/pay";
import { storyOf } from "../../story";
import { ldHtml, SITE_URL, SITE_NAME, describe, shortTitle, related, productImage, COLLECTION_FOR, itemKeywords, originOf } from "../../seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const item = byId[params.id];
  if (!item) return {};
  const title = shortTitle(item);
  const description = describe(item).slice(0, 300);
  return {
    title,
    description,
    keywords: itemKeywords(item),
    alternates: { canonical: `/product/${item.id}` },
    openGraph: {
      type: "website",
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `/product/${item.id}`,
      images: [{ url: productImage(item), alt: item.pageTitle }],
    },
  };
}

// Lines starting with "- " become a list; the rest are paragraphs.
function Lines({ lines }) {
  const blocks = [];
  for (const l of lines) {
    const li = l.startsWith("- ");
    const last = blocks[blocks.length - 1];
    if (li && last?.list) last.list.push(l.slice(2));
    else blocks.push(li ? { list: [l.slice(2)] } : { p: l });
  }
  return blocks.map((b, i) => (b.list ? <ul key={i}>{b.list.map((t) => <li key={t}>{t}</li>)}</ul> : <p key={i}>{b.p}</p>));
}

export default async function Product(props) {
  const params = await props.params;
  const item = byId[params.id];
  if (!item) notFound();
  const desc = describe(item);
  const { intro, story, sections } = storyOf(item);
  // Rugs sold here in one size while Etsy offers several: keep the line that says which size the price is for.
  const sizeNote = (item.detail.match(/The price shown is for .*/) || [])[0];
  const more = related(item, 4);
  const facts = [
    ["Type", item.name],
    ["Technique", item.technique === "Other handmade" ? "Handmade" : item.technique],
    ["Material", item.material],
    ["Size", item.size || (item.category === "Pashmina" ? "" : "See the Etsy listing")],
    ["Style", item.era],
    ["Origin", originOf(item)],
  ].filter(([, v]) => v);

  const price = PRICES[item.id];
  // Single cushion covers point to pairs in the same material: shipping costs about the same for one or two.
  const singleCover = item.category === "Cushion covers" && !item.sold && price && !/pair|set of/i.test(item.title);
  const money = (v) => new Intl.NumberFormat("en-IN", { style: "currency", currency: PRICES_CURRENCY, maximumFractionDigits: 0 }).format(v);
  const priceText = price ? money(price) : null;
  const fullPrice = null; // Show a crossed-out price only when the piece was really sold at it.
  const percentOff = fullPrice ? Math.round((1 - price / fullPrice) * 100) : 0;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: item.detail ? item.pageTitle : item.title,
        description: [...(intro.length ? intro : [desc]), ...(story ? story[1] : [])].join(" "),
        image: item.images.map((c) => imgUrl(c)),
        brand: { "@type": "Brand", name: SITE_NAME },
        category: item.category,
        material: item.material || undefined,
        countryOfOrigin: "IN",
        url: `${SITE_URL}/product/${item.id}`,
        ...(price
          ? {
              offers: {
                "@type": "Offer",
                price: String(price),
                priceCurrency: PRICES_CURRENCY,
                priceValidUntil: "2027-12-31",
                availability: item.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
                itemCondition: "https://schema.org/NewCondition",
                url: `${SITE_URL}/product/${item.id}`,
                seller: { "@type": "Organization", name: SITE_NAME },
                ...(fullPrice
                  ? {
                      priceSpecification: [
                        { "@type": "UnitPriceSpecification", price: String(price), priceCurrency: PRICES_CURRENCY },
                        {
                          "@type": "UnitPriceSpecification",
                          priceType: "https://schema.org/StrikethroughPrice",
                          price: String(fullPrice),
                          priceCurrency: PRICES_CURRENCY,
                        },
                      ],
                    }
                  : {}),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: item.category, item: `${SITE_URL}${COLLECTION_FOR[item.category]}` },
          { "@type": "ListItem", position: 3, name: shortTitle(item) },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldHtml(jsonLd)} />
      <section className="wrap pd">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href={COLLECTION_FOR[item.category]}>{item.category}</Link>
        </nav>
        <div className="pd-grid">
          <div className="pd-gallery">
            {item.images.map((c, i) => (
              <img key={c} src={imgUrl(c)} alt={i === 0 ? item.pageTitle : `${item.pageTitle}, view ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} />
            ))}
          </div>
          <div className="pd-info">
            <p className="eyebrow">{item.category} · {item.name}</p>
            <h1>{item.pageTitle}</h1>
            {!item.detail && <p className="pd-title">{item.title}</p>}
            {intro.length ? intro.map((t) => <p key={t}>{t}</p>) : <p>{desc}</p>}
            {intro.length > 0 && sizeNote && <p>{sizeNote}</p>}
            {story && (
              <div className="pd-story">
                <h2>{story[0]}</h2>
                <Lines lines={story[1]} />
              </div>
            )}
            <dl className="pd-facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {item.sold && <p><strong>This piece has sold.</strong> Message us on WhatsApp and we can make a similar one for you.</p>}
            {priceText && !item.sold && (
              <p className="pd-price">
                <Price id={item.id} full={fullPrice} />
                <InrPrice id={item.id} />
                <span className="muted"> · Free shipping worldwide · US duties included</span>
              </p>
            )}
            {singleCover && (
              <p className="pair-tip">
                <strong>Better value as a pair.</strong> Shipping is already included, so two covers cost less each.{" "}
                <Link href={`/shop?cat=Cushion%20covers&q=pair%20${item.material.toLowerCase()}`}>See {item.material.toLowerCase()} pairs</Link>
              </p>
            )}
            <p className="row">
              {!item.sold && price && PAY_ON && <Link className="btn" href={`/checkout?id=${item.id}`}>Buy now</Link>}
              {!item.sold && (
                <a className={PAY_ON && price ? "btn ghost dark" : "btn"} href={listingUrl(item.id)} target="_blank" rel="noopener noreferrer">
                  Buy on Etsy
                </a>
              )}
              <a
                className="btn ghost dark"
                href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${item.sold ? "something like this sold piece" : "this"}: ${item.title} (${SITE_URL}/product/${item.id})`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
              </a>
              <a
                className="btn ghost dark"
                href={`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE_URL}/product/${item.id}`)}&media=${encodeURIComponent(imgUrl(item.images[0]))}&description=${encodeURIComponent(item.title)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Save to Pinterest
              </a>
            </p>
            <p className="trade-tip">
              Ordering {item.category === "Cushion covers" ? MIN_COVERS : MIN_PIECES} or more?{" "}
              <Link href={`/trade?piece=${item.id}#quote`} rel="nofollow">Ask for a quote</Link>
            </p>
            <p className="muted">
              Our Etsy shop is rated {ETSY_RATING.score} out of 5 from {ETSY_RATING.count} reviews.{" "}
              <a href={`${SHOP_URL}#reviews`} target="_blank" rel="noopener noreferrer">Read them on Etsy</a>
            </p>
            <p className="muted">
              {PAY_ON ? (PAY.paypal ? "Secure checkout with PayPal or Razorpay, or on Etsy." : (RAZORPAY_INTL ? "Secure card checkout by Razorpay, or on Etsy." : "Secure checkout by Razorpay for buyers in India, or on Etsy worldwide.")) : "Secure checkout on Etsy."} Free shipping worldwide. Custom sizes and designs on request.{" "}
              <Link href="/policies/shipping">Shipping</Link> · <Link href="/policies/returns">Returns</Link>
            </p>
          </div>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="wrap pd-more" aria-label="About this piece">
          {sections.map(([h, lines]) => (
            <div key={h}>
              <h2>{h}</h2>
              <Lines lines={lines} />
            </div>
          ))}
        </section>
      )}

      {item.technique === "Chain stitch" && !item.era && (
        <section className="wrap section">
          <h2 className="center">Made by hand in Kashmir</h2>
          <ArtisanFilm caption="Our artisans at work on another piece. Every chain stitch design is embroidered this way, one small loop at a time." />
          <div className="tiles two artisans film-photos">
            {ARTISANS.map((a) => (
              <img key={a.src} src={a.src} alt={a.alt} width="760" height="508" loading="lazy" />
            ))}
          </div>
          <p className="center"><Link href="/craft/chain-stitch-rugs" className="btn-line big">How chain stitch is made</Link></p>
        </section>
      )}

      {more.length > 0 && (
        <section className="wrap section">
          <h2 className="center">You may also like</h2>
          <div className="grid">
            {more.map((m) => (
              <Card key={m.id} item={m} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
