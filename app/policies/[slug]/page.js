import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICIES, POLICIES_UPDATED } from "../../../data/policies";
import { CONTACT } from "../../catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const p = POLICIES[params.slug];
  if (!p) return {};
  return { title: p.title, description: p.intro, alternates: { canonical: `/policies/${params.slug}` } };
}

export default async function Policy(props) {
  const params = await props.params;
  const p = POLICIES[params.slug];
  if (!p) notFound();
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Shop policies</p>
        <h1>{p.title}</h1>
        <p className="lede">{p.intro}</p>
      </section>
      <section className="wrap prose narrow">
        {p.sections.map(([h, body]) => (
          <div key={h}>
            <h2>{h}</h2>
            {(Array.isArray(body) ? body : [body]).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        ))}
        <h2>Contact us</h2>
        <p>
          Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, call or WhatsApp{" "}
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phone}</a>.
        </p>
        <p className="muted">Last updated {POLICIES_UPDATED}.</p>
        <p className="muted">
          Other policies:{" "}
          {Object.entries(POLICIES)
            .filter(([s]) => s !== params.slug)
            .map(([s, x], i) => (
              <span key={s}>
                {i > 0 && " · "}
                <Link href={`/policies/${s}`}>{x.title}</Link>
              </span>
            ))}
        </p>
      </section>
    </>
  );
}
