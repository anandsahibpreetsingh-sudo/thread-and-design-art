import { Suspense } from "react";
import CheckoutClient from "./CheckoutClient";

export const metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default function Checkout() {
  return (
    <Suspense fallback={<section className="wrap section"><p>Loading…</p></section>}>
      <CheckoutClient />
    </Suspense>
  );
}
