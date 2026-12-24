"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { byId, imgUrl, listingUrl } from "../catalog";
import { PRICES } from "../../data/prices";
import { useCurrency, Price, InrPrice } from "../currency";
import { formatMoney } from "../../lib/currency";
import { PAY, RAZORPAY_INTL } from "../../lib/pay";

const COUNTRIES =
  "US GB CA AU NZ IE DE FR IT ES NL BE AT CH SE NO DK FI PT GR PL CZ HU RO BG HR SI SK EE LV LT LU MT CY IS LI MC " +
  "AE SA QA KW BH OM IL TR JP KR SG HK TW MY TH PH ID VN CN IN LK NP BD MV ZA NG KE EG MA MX BR AR CL CO PE UY CR PA";
const CODES = COUNTRIES.split(" ");
const regionName = (() => {
  try {
    const dn = new Intl.DisplayNames(["en"], { type: "region" });
    return (c) => dn.of(c) || c;
  } catch {
    return (c) => c;
  }
})();
const SORTED = [...CODES].sort((a, b) => regionName(a).localeCompare(regionName(b)));

function loadScript(src, id) {
  return new Promise((resolve, reject) => {
    const old = document.getElementById(id);
    if (old && old.dataset.src === src) return resolve();
    if (old) old.remove();
    const s = document.createElement("script");
    s.id = id;
    s.src = src;
    s.dataset.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("script failed"));
    document.body.appendChild(s);
  });
}

const EMPTY = { name: "", email: "", phone: "", line1: "", line2: "", city: "", state: "", postal: "", country: "", note: "" };

export default function CheckoutClient() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id") || "";
  const item = byId[id];
  const { currency, country, ready } = useCurrency();
  const [buyer, setBuyer] = useState(EMPTY);
  const [step, setStep] = useState("address");
  const [quotes, setQuotes] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ppRef = useRef(null);
  const buyerRef = useRef(buyer);
  buyerRef.current = buyer;

  useEffect(() => {
    if (ready && !buyer.country && CODES.includes(country)) setBuyer((b) => ({ ...b, country }));
  }, [ready, country]); // eslint-disable-line react-hooks/exhaustive-deps

  const inIndia = buyer.country === "IN";
  // PayPal cannot take payments from buyers in India for an Indian seller, so Indian buyers pay by Razorpay in rupees.
  const usePaypal = PAY.paypal && !inIndia;
  const useRazorpay = PAY.razorpay && (inIndia || RAZORPAY_INTL);
  const cannotPay = !!buyer.country && !usePaypal && !useRazorpay;
  const viewing = inIndia ? "INR" : currency;

  // Fetch the exact amounts once the address is filled in.
  useEffect(() => {
    if (step !== "pay" || !item) return;
    setQuotes(null);
    fetch(`/api/quote?id=${id}&currency=${viewing}`)
      .then((r) => r.json())
      .then((q) => (q.error ? setError(q.error) : setQuotes(q)))
      .catch(() => setError("Could not load the price. Please refresh the page."));
  }, [step, id, viewing, item]);

  // PayPal buttons.
  useEffect(() => {
    if (step !== "pay" || !usePaypal || !quotes?.paypal || !ppRef.current) return;
    let cancelled = false;
    const cur = quotes.paypal.currency;
    const src = `https://www.paypal.com/sdk/js?client-id=${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}&currency=${cur}&intent=capture&components=buttons&disable-funding=paylater,credit`;
    loadScript(src, "paypal-sdk")
      .then(() => {
        if (cancelled || !window.paypal || !ppRef.current) return;
        ppRef.current.innerHTML = "";
        window.paypal
          .Buttons({
            style: { layout: "vertical", shape: "rect", label: "pay" },
            createOrder: async () => {
              setError("");
              const r = await fetch("/api/paypal/order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, currency: viewing, buyer: buyerRef.current }),
              });
              const d = await r.json();
              if (!r.ok) {
                setError(d.error || "PayPal could not start the payment.");
                throw new Error(d.error);
              }
              return d.id;
            },
            onApprove: async (data, actions) => {
              setBusy(true);
              const r = await fetch("/api/paypal/capture", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderID: data.orderID, buyer: buyerRef.current }),
              });
              const d = await r.json();
              if (d.error === "declined") {
                setBusy(false);
                return actions.restart();
              }
              if (!r.ok) {
                setBusy(false);
                return setError(d.error || "The payment did not go through. You have not been charged.");
              }
              router.push(`/checkout/thanks?id=${id}&ref=${encodeURIComponent(d.ref)}`);
            },
            onError: () => setError("PayPal had a problem. Please try again, or pay by card."),
          })
          .render(ppRef.current);
      })
      .catch(() => setError("PayPal could not load. Please check your connection, or pay by card."));
    return () => {
      cancelled = true;
    };
  }, [step, usePaypal, quotes, id, viewing, router]);

  async function payRazorpay() {
    setError("");
    setBusy(true);
    try {
      await loadScript("https://checkout.razorpay.com/v1/checkout.js", "razorpay-sdk");
      const r = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, currency: viewing, buyer }),
      });
      const o = await r.json();
      if (!r.ok) throw new Error(o.error || "Card payment could not start.");
      const rzp = new window.Razorpay({
        key: o.key,
        order_id: o.orderId,
        amount: o.amount,
        currency: o.currency,
        name: "Thread and Design Art",
        description: item.pageTitle.slice(0, 250),
        image: "/icon.png",
        prefill: { name: buyer.name, email: buyer.email, contact: buyer.phone },
        theme: { color: "#7a2f1d" },
        handler: async (resp) => {
          const v = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...resp, id, buyer }),
          });
          const d = await v.json();
          if (!v.ok) {
            setBusy(false);
            return setError("We could not confirm the payment. If money left your account, message us on WhatsApp with this ID: " + resp.razorpay_payment_id);
          }
          router.push(`/checkout/thanks?id=${id}&ref=${encodeURIComponent(d.ref)}`);
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", (resp) => {
        setBusy(false);
        setError(resp.error?.description || "The card payment failed. You have not been charged.");
      });
      rzp.open();
    } catch (e) {
      setBusy(false);
      setError(e.message);
    }
  }

  if (!item || !PRICES[id] || item.sold) {
    return (
      <section className="wrap section narrow">
        <h1>This piece can&apos;t be bought here</h1>
        <p>It may have sold, or it isn&apos;t priced on the website yet.</p>
        <p className="row">
          <Link className="btn" href="/shop">Browse the shop</Link>
          {item && <a className="btn ghost dark" href={listingUrl(id)} target="_blank" rel="noopener noreferrer">See it on Etsy</a>}
        </p>
      </section>
    );
  }

  const set = (k) => (e) => setBuyer((b) => ({ ...b, [k]: e.target.value }));
  const submitAddress = (e) => {
    e.preventDefault();
    if (cannotPay) return;
    setError("");
    setStep("pay");
  };

  return (
    <section className="wrap section co">
      <h1>Checkout</h1>
      <div className="co-grid">
        <aside className="co-item">
          <img src={imgUrl(item.images[0])} alt={item.pageTitle} />
          <h2>{item.pageTitle}</h2>
          <p className="pd-price"><Price inr={PRICES[id]} /><InrPrice inr={PRICES[id]} /></p>
          <p className="muted">Handmade. Free shipping worldwide. Import duties or taxes in your country, if any, are paid on delivery.</p>
          <p className="muted"><Link href={`/product/${id}`}>← Back to the piece</Link></p>
        </aside>

        <div className="co-main">
          {step === "address" ? (
            <form onSubmit={submitAddress} className="co-form">
              <h2>Shipping address</h2>
              <label>Full name<input required value={buyer.name} onChange={set("name")} autoComplete="name" /></label>
              <label>Email<input required type="email" value={buyer.email} onChange={set("email")} autoComplete="email" /></label>
              <label>Phone (for the courier)<input type="tel" value={buyer.phone} onChange={set("phone")} autoComplete="tel" /></label>
              <label>Country
                <select required value={buyer.country} onChange={set("country")} autoComplete="country">
                  <option value="">Choose…</option>
                  {SORTED.map((c) => <option key={c} value={c}>{regionName(c)}</option>)}
                </select>
              </label>
              <label>Address<input required value={buyer.line1} onChange={set("line1")} autoComplete="address-line1" /></label>
              <label>Apartment, suite (optional)<input value={buyer.line2} onChange={set("line2")} autoComplete="address-line2" /></label>
              <div className="co-row">
                <label>City<input required value={buyer.city} onChange={set("city")} autoComplete="address-level2" /></label>
                <label>State / county<input value={buyer.state} onChange={set("state")} autoComplete="address-level1" /></label>
                <label>Postcode<input required value={buyer.postal} onChange={set("postal")} autoComplete="postal-code" /></label>
              </div>
              <label>Note (optional)<textarea rows={2} value={buyer.note} onChange={set("note")} placeholder="Gift message, delivery instructions…" /></label>
              <p className="muted small">My country isn&apos;t listed? <a href={listingUrl(id)} target="_blank" rel="noopener noreferrer">Buy on Etsy</a> instead.</p>
              {cannotPay ? (
                <>
                  <p role="alert">Payment on this website isn&apos;t available for {regionName(buyer.country)} yet. You can buy this piece on Etsy, with free shipping.</p>
                  <a className="btn" href={listingUrl(id)} target="_blank" rel="noopener noreferrer">Buy on Etsy</a>
                </>
              ) : (
                <button className="btn" type="submit">Continue to payment</button>
              )}
            </form>
          ) : (
            <div className="co-pay">
              <h2>Payment</h2>
              <p className="muted small">
                Shipping to {buyer.name}, {buyer.city}, {regionName(buyer.country)}.{" "}
                <button type="button" className="linkish" onClick={() => setStep("address")}>Change</button>
              </p>
              {!quotes && !error && <p>Loading…</p>}
              {quotes && useRazorpay && quotes.razorpay && (
                <div className="co-opt">
                  <button type="button" className="btn wide" disabled={busy} onClick={payRazorpay}>
                    Pay {formatMoney(quotes.razorpay.amount, quotes.razorpay.currency)} by card{inIndia ? ", UPI or netbanking" : ""}
                  </button>
                  <p className="muted small">Secure payment by Razorpay.</p>
                </div>
              )}
              {quotes && usePaypal && quotes.paypal && (
                <div className="co-opt">
                  <p className="small">Pay {formatMoney(quotes.paypal.amount, quotes.paypal.currency)} with PayPal:</p>
                  <div ref={ppRef} />
                </div>
              )}
              {quotes && !usePaypal && !useRazorpay && <p>Online payment isn&apos;t available for this country yet. Please <a href={listingUrl(id)}>buy on Etsy</a>.</p>}
              {error && <p className="co-error" role="alert">{error}</p>}
              <p className="muted small">
                By paying you agree to our <Link href="/policies/terms">terms</Link>, <Link href="/policies/shipping">shipping</Link> and{" "}
                <Link href="/policies/returns">returns</Link> policies.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
