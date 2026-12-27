"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { byId, CONTACT } from "../../catalog";

export default function Thanks() {
  const p = useSearchParams();
  // Not parseCart: a piece marked sold after this order should still be named here.
  const items = (p.get("id") || "").split(",").map((e) => byId[e.split(":")[0]]).filter(Boolean);
  // Only a payment ID, so a made-up link can't show other words on this page.
  const ref = /^[A-Za-z0-9_]{8,40}$/.test(p.get("ref") || "") ? p.get("ref") : "";
  return (
    <section className="wrap section narrow center-text">
      <p className="eyebrow">Order confirmed</p>
      <h1>Thank you!</h1>
      <p>
        Your payment {ref && <>(<strong>{ref}</strong>) </>}went through
        {items.length ? <> for the <strong>{items.map((i) => i.pageTitle).join("; ")}</strong></> : null}. A receipt is on its way to your email.
      </p>
      <p>We will pack your order by hand and email you the tracking number as soon as it ships.</p>
      <p>
        Questions? Write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or message us on{" "}
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
      </p>
      <p><Link className="btn" href="/shop">Keep browsing</Link></p>
    </section>
  );
}
