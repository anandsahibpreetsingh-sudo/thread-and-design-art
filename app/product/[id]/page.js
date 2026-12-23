import Link from "next/link";
import { notFound } from "next/navigation";
import Card from "../../Card";
import { LISTINGS, byId, imgUrl, listingUrl, CONTACT, SHOP_URL, ETSY_RATING } from "../../catalog";
import { PRICES, FULL_PRICES, PRICES_CURRENCY } from "../../../data/prices";
import { Price } from "../../currency";
import { PAY_ON } from "../../../lib/pay";
import { SITE_URL, SITE_NAME, describe, shortTitle, related, productImage, COLLECTION_FOR, itemKeywords, shippingDetailsLd, RETURN_POLICY_LD } from "../../seo";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export function generateMetadata({ params }) {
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

export default function Product({ params }) {
  const item = byId[params.id];
  if (!item) notFound();
  const desc = describe(item);
  const more = related(item, 4);
  const facts = [
    ["Type", item.name],
    ["Technique", item.technique === "Other handmade" ? "Handmade" : item.technique],
    ["Material", item.material],
    ["Size", item.size || (item.category === "Pashmina" ? "" : "See the Etsy listing")],
    ["Style", item.era],
    ["Origin", item.category === "Jackets" ? "Handmade in India" : "Kashmir, India"],
  ].filter(([, v]) => v);

  const price = PRICES[item.id];
  const money = (v) => new Intl.NumberFormat("en-IN", { style: "currency", currency: PRICES_CURRENCY, maximumFractionDigits: 0 }).format(v);
  const priceText = price ? money(price) : null;
  const fullPrice = price && FULL_PRICES[item.id] > price ? FULL_PRICES[item.id] : null;
  const percentOff = fullPrice ? Math.round((1 - price / fullPrice) * 100) : 0;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: item.detail ? item.pageTitle : item.title,
        description: desc,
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
                validFrom: "2026-01-01",
                priceValidUntil: "2027-12-31",
                availability: item.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
                itemCondition: "https://schema.org/NewCondition",
                url: `${SITE_URL}/product/${item.id}`,
                seller: { "@type": "Organization", name: SITE_NAME },
                shippingDetails: shippingDetailsLd(PRICES_CURRENCY),
                hasMerchantReturnPolicy: RETURN_POLICY_LD,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
            <p>{desc}</p>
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
                <Price inr={price} full={fullPrice} />
                <span className="muted"> · Free shipping worldwide</span>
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
            <p className="muted">
              Our Etsy shop is rated {ETSY_RATING.score} out of 5 from {ETSY_RATING.count} reviews.{" "}
              <a href={`${SHOP_URL}#reviews`} target="_blank" rel="noopener noreferrer">Read them on Etsy</a>
            </p>
            <p className="muted">
              {PAY_ON ? "Secure checkout with PayPal or card, or on Etsy." : "Secure checkout on Etsy."} Free shipping worldwide. Custom sizes and designs on request.{" "}
              <Link href="/policies/shipping">Shipping</Link> · <Link href="/policies/returns">Returns</Link>
            </p>
          </div>
        </div>
      </section>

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
