"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { byId, CONTACT } from "../../catalog";

export default function Thanks() {
  const p = useSearchParams();
  const item = byId[p.get("id") || ""];
  const ref = p.get("ref") || "";
  return (
    <section className="wrap section narrow center-text">
      <p className="eyebrow">Order confirmed</p>
      <h1>Thank you!</h1>
      <p>
        Your payment {ref && <>(<strong>{ref}</strong>) </>}went through
        {item ? <> for the <strong>{item.pageTitle}</strong></> : null}. A receipt is on its way to your email.
      </p>
      <p>We will pack your piece by hand and email you the tracking number as soon as it ships.</p>
      <p>
        Questions? Write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or message us on{" "}
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
      </p>
      <p><Link className="btn" href="/shop">Keep browsing</Link></p>
    </section>
  );
}
