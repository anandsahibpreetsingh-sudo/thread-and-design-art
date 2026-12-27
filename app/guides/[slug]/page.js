import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES } from "../../../data/guides";
import { ldHtml, SITE_URL, SITE_NAME } from "../../seo";
import { CONTACT } from "../../catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(GUIDES).map((slug) => ({ slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const g = GUIDES[params.slug];
  if (!g) return {};
  const url = `/guides/${params.slug}`;
  return {
    title: g.metaTitle,
    description: g.lede,
    alternates: { canonical: url },
    openGraph: { type: "article", title: g.title, description: g.lede, url, images: ["/images/navy-hallway.jpg"] },
  };
}

function Block({ b }) {
  if (b.p) return <p>{b.p}</p>;
  if (b.ul) return <ul className="ticks">{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>;
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{b.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {b.table.rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function Guide(props) {
  const params = await props.params;
  const g = GUIDES[params.slug];
  if (!g) notFound();
  const url = `${SITE_URL}/guides/${params.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.title,
        description: g.lede,
        image: `${SITE_URL}/images/navy-hallway.jpg`,
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: g.title },
        ],
      },
    ],
  };
  const others = Object.entries(GUIDES).filter(([s]) => s !== params.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldHtml(ld)} />
      <section className="page-head">
        <p className="eyebrow"><Link href="/guides">Guides</Link></p>
        <h1>{g.title}</h1>
        <p className="lede">{g.lede}</p>
      </section>
      {g.sections.map(([h, blocks]) => (
        <section key={h} className="wrap prose narrow">
          <h2>{h}</h2>
          {blocks.map((b, i) => <Block key={i} b={b} />)}
        </section>
      ))}
      <section className="wrap section narrow">
        <p>
          <Link href={g.shop[1]} className="btn">{g.shop[0]}</Link>{" "}
          <a href={CONTACT.whatsapp} className="btn ghost dark" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </p>
        <h2 className="mt">More guides</h2>
        <ul className="ticks">
          {others.map(([s, o]) => <li key={s}><Link href={`/guides/${s}`}>{o.title}</Link></li>)}
        </ul>
      </section>
    </>
  );
}
