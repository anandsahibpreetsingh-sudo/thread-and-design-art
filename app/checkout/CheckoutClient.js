"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { byId, imgUrl, listingUrl, SHOP_URL } from "../catalog";
import { parseCart, cartText, cartInr, cartTotal, cartTitle } from "../../lib/cart";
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
  // Our "Buy now" buttons send ?id=. Facebook and Instagram shops send the whole basket as ?products=id:quantity,id:quantity.
  // The basket lives only in the link, so nothing from an earlier visit can appear in it.
  const { lines, left } = parseCart(params.get("products") || params.get("id"));
  const id = cartText(lines);
  const single = lines.length === 1 && lines[0].qty === 1;
  const etsyUrl = lines.length === 1 ? listingUrl(lines[0].id) : SHOP_URL;
  const { currency, country, ready, rates } = useCurrency();
  const shown = rates[currency] ? currency : "INR";
  const [buyer, setBuyer] = useState(EMPTY);
  const [step, setStep] = useState("address");
  const [quotes, setQuotes] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ppRef = useRef(null);
  const mainRef = useRef(null);
  const lastStep = useRef(step);
  // Some pieces cost less outside the US, so the price follows the shipping address.
  const shipTo = buyer.country || country;
  const total = cartInr(lines, shipTo);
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

  // The payment step is much shorter than the address form, so without this the buyer is left looking at the footer.
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    mainRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  // Fetch the exact amounts once the address is filled in.
  useEffect(() => {
    if (step !== "pay" || !id) return;
    setQuotes(null);
    fetch(`/api/quote?id=${encodeURIComponent(id)}&currency=${viewing}&country=${buyer.country}`)
      .then((r) => r.json())
      .then((q) => (q.error ? setError(q.error) : setQuotes(q)))
      .catch(() => setError("Could not load the price. Please refresh the page."));
  }, [step, id, viewing, buyer.country]);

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
              const send = async () => {
                const r = await fetch("/api/paypal/capture", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ orderID: data.orderID, buyer: buyerRef.current }),
                });
                return { r, d: await r.json() };
              };
              // If the connection drops, ask once more: the server never takes the same payment twice.
              const { r, d } = await send().catch(send).catch(() => ({ r: { ok: false }, d: { error: "unconfirmed" } }));
              if (d.error === "unconfirmed") {
                setBusy(false);
                return setError(`We could not confirm the payment. Please don't pay again: check your PayPal account, or message us on WhatsApp with this ID: ${data.orderID}`);
              }
              if (d.error === "declined") {
                setBusy(false);
                return actions.restart();
              }
              if (!r.ok) {
                setBusy(false);
                return setError(d.error || "The payment did not go through. You have not been charged.");
              }
              router.push(`/checkout/thanks?id=${encodeURIComponent(id)}&ref=${encodeURIComponent(d.ref)}`);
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
        description: cartTitle(lines).slice(0, 250),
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
          router.push(`/checkout/thanks?id=${encodeURIComponent(id)}&ref=${encodeURIComponent(d.ref)}`);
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

  if (!lines.length) {
    const item = byId[params.get("id") || ""];
    return (
      <section className="wrap section narrow">
        <h1>This piece can&apos;t be bought here</h1>
        <p>It may have sold, or it isn&apos;t priced on the website yet.</p>
        <p className="row">
          <Link className="btn" href="/shop">Browse the shop</Link>
          {item && <a className="btn ghost dark" href={listingUrl(item.id)} target="_blank" rel="noopener noreferrer">See it on Etsy</a>}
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
          {single ? (
            <>
              <img src={imgUrl(lines[0].item.images[0])} alt={lines[0].item.pageTitle} />
              <h2>{lines[0].item.pageTitle}</h2>
            </>
          ) : (
            <ul className="co-lines">
              {lines.map((l) => (
                <li key={l.id}>
                  <img src={imgUrl(l.item.images[0])} alt="" />
                  <div>
                    <Link href={`/product/${l.id}`}>{l.item.pageTitle}</Link>
                    <p className="muted small">Quantity {l.qty} · <Price id={l.id} qty={l.qty} shipTo={shipTo} /></p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {!single && <h2>Total</h2>}
          <p className="pd-price"><span className="price" style={ready ? undefined : { visibility: "hidden" }}><strong>{formatMoney(cartTotal(lines, shown, rates, shipTo), shown)}</strong></span><InrPrice inr={total} /></p>
          {left > 0 && <p className="co-error" role="status">{left === 1 ? "One piece" : `${left} pieces`} from your basket could not be added. It may have just sold.</p>}
          {params.get("coupon") && <p className="co-error" role="status">The code “{params.get("coupon").replace(/[^\w-]/g, "").slice(0, 20)}” isn&apos;t valid on this website, so no discount has been applied.</p>}
          <p className="muted">Handmade. Free shipping worldwide. {buyer.country === "US" ? "US import duties are included, with nothing more to pay on delivery." : "US import duties are included. In other countries, import duties or taxes, if any, are paid on delivery."}</p>
          <p className="muted">{single ? <Link href={`/product/${id}`}>← Back to the piece</Link> : <Link href="/shop">← Back to the shop</Link>}</p>
        </aside>

        <div className="co-main" ref={mainRef}>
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
              <p className="muted small">My country isn&apos;t listed? <a href={etsyUrl} target="_blank" rel="noopener noreferrer">Buy on Etsy</a> instead.</p>
              {cannotPay ? (
                <>
                  <p role="alert">Payment on this website isn&apos;t available for {regionName(buyer.country)} yet. You can buy from our Etsy shop, with free shipping.</p>
                  <a className="btn" href={etsyUrl} target="_blank" rel="noopener noreferrer">Buy on Etsy</a>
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
              {quotes && !usePaypal && !useRazorpay && <p>Online payment isn&apos;t available for this country yet. Please <a href={etsyUrl}>buy on Etsy</a>.</p>}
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
