"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, BUSINESS_TYPES, minimumFor, cleanRequest } from "../../lib/trade";

const EMAIL = "threadanddesignart@gmail.com";
const WHATSAPP = "https://wa.me/919797555005";
const EMPTY = { name: "", email: "", phone: "", country: "", business: "", quantity: "", sizes: "", date: "", message: "", website: "" };

// Shrinks the photo in the browser, so phone pictures upload quickly.
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.82).split(",")[1];
  } finally {
    URL.revokeObjectURL(url);
  }
}

const asText = (r, piece) =>
  [
    "Hello, I would like a quote.",
    piece && `Piece: ${piece.title}`,
    `Products: ${r.products.join(", ")}`,
    `Quantity: ${r.quantity}`,
    r.sizes && `Sizes: ${r.sizes}`,
    r.date && `Needed by: ${r.date}`,
    r.message,
    `${r.name}, ${r.business}, ${r.country}`,
    `Email: ${r.email}`,
  ].filter(Boolean).join("\n");

export default function QuoteForm({ piece: first }) {
  const [piece, setPiece] = useState(first);
  const [f, setF] = useState(EMPTY);
  const [products, setProducts] = useState(first ? [first.product] : []);
  const [photo, setPhoto] = useState(null);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState("");
  const done = useRef(null);
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const min = minimumFor(products, f.business);

  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setFallback("");
    const body = { ...f, products, piece: piece?.id };
    const checked = cleanRequest(body);
    if (checked.error) return setError(checked.error);
    setState("sending");
    try {
      if (photo) {
        try {
          body.photo = await shrink(photo);
        } catch {
          setState("idle");
          return setError("That photo could not be opened. Please try a JPG or PNG, or send without it.");
        }
      }
      const res = await fetch("/api/trade-quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) return setState("sent");
      if ((res.status === 400 || res.status === 429) && out.error) setError(out.error);
      else setFallback(asText(checked.request, piece));
    } catch {
      setFallback(asText(checked.request, piece));
    }
    setState("idle");
  }

  if (state === "sent")
    return (
      <div className="tq-done" role="status" tabIndex={-1} ref={done}>
        <h3>Thank you, your request has been sent</h3>
        <p>We will reply to {f.email} within 1-2 working days.</p>
        <Link className="btn-line" href="/shop">Back to the collection</Link>
      </div>
    );

  return (
    <form className="co-form tq" onSubmit={submit}>
      {piece && (
        <div className="tq-piece">
          <img src={piece.image} alt="" width="72" height="72" />
          <div>
            <span>{piece.title}</span>
            <button type="button" className="linkish small" onClick={() => setPiece(null)}>Remove this piece</button>
          </div>
        </div>
      )}
      <fieldset>
        <legend>What would you like to order?</legend>
        <div className="tq-checks">
          {PRODUCTS.map((p) => (
            <label key={p} className="check">
              <input
                type="checkbox"
                checked={products.includes(p)}
                onChange={(e) => setProducts((v) => (e.target.checked ? [...v, p] : v.filter((x) => x !== p)))}
              />
              {p}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="tq-two">
        <label>Total number of pieces ({min === 1 ? "minimum 1" : `minimum ${min}, or 1 for interior designers and architects`})
          <input type="number" inputMode="numeric" required min={min} max="100000" value={f.quantity} onChange={set("quantity")} />
        </label>
        <label>Needed by (optional)
          <input type="date" value={f.date} onChange={set("date")} />
        </label>
      </div>
      <label>Sizes (optional)
        <input value={f.sizes} onChange={set("sizes")} maxLength={300} placeholder="For example, 5 × 8 ft or 18 × 18 in" />
      </label>
      <label>Tell us about your order (optional)
        <textarea rows={4} value={f.message} onChange={set("message")} maxLength={1500} placeholder="Colours, designs, or where the pieces will be used" />
      </label>
      <label>Reference photo (optional)
        <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
      </label>
      <div className="tq-two">
        <label>Your name
          <input required autoComplete="name" value={f.name} onChange={set("name")} maxLength={120} />
        </label>
        <label>Email
          <input type="email" required autoComplete="email" value={f.email} onChange={set("email")} maxLength={160} />
        </label>
        <label>Country
          <input required autoComplete="country-name" value={f.country} onChange={set("country")} maxLength={80} />
        </label>
        <label>Phone or WhatsApp (optional)
          <input type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} maxLength={40} />
        </label>
      </div>
      <label>Type of business
        <select required value={f.business} onChange={set("business")}>
          <option value="">Choose one</option>
          {BUSINESS_TYPES.map((b) => <option key={b}>{b}</option>)}
        </select>
      </label>
      <label className="sr" aria-hidden="true">Website
        <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
      </label>
      {error && <p className="co-error" role="alert">{error}</p>}
      {fallback && (
        <p className="co-error" role="alert">
          We could not send the form. Please send the same details by{" "}
          <a href={`${WHATSAPP}?text=${encodeURIComponent(fallback)}`} target="_blank" rel="noopener noreferrer"><u>WhatsApp</u></a> or{" "}
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(fallback)}`}><u>email</u></a>. Your answers are already filled in there{photo ? ", but please attach your photo again" : ""}.
        </p>
      )}
      <button className="btn wide" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send request"}</button>
      <p className="muted small">We use these details only to answer your request. <Link href="/policies/privacy"><u>Privacy policy</u></Link></p>
    </form>
  );
}
