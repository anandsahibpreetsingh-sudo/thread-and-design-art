"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { imgUrl } from "./catalog";
import { Price } from "./currency";
import { PRICES } from "../data/prices";
import { COLOURS } from "../lib/colours";
import { search, ideas } from "../lib/search";

const POPULAR = ["Tree of life rug", "Runner rug", "Blue rug", "Red and gold rug", "Paisley cushion", "Namda rug", "Pashmina shawl"];
const shopUrl = (q) => `/shop?q=${encodeURIComponent(q.trim())}`;

export default function SearchBox({ onClose }) {
  const [q, setQ] = useState("");
  const [at, setAt] = useState(-1);
  const input = useRef(null);
  const router = useRouter();

  useEffect(() => {
    input.current?.focus();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = old; };
  }, []);

  const found = useMemo(() => (q.trim() ? search(q) : { items: [], corrected: "" }), [q]);
  const tips = useMemo(() => ideas(q), [q]);
  const typed = q.trim().length > 0;
  const top = typed ? found.items.slice(0, 6) : [];
  const options = [...tips.map((t) => ({ href: shopUrl(t) })), ...top.map((l) => ({ href: `/product/${l.id}` }))];

  // The shop page reads its filters when it loads, so results always open with a full page load.
  const go = (href) => {
    onClose();
    if (href.startsWith("/shop")) window.location.assign(href);
    else router.push(href);
  };
  const onKey = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown" && options.length) { e.preventDefault(); setAt((i) => (i + 1) % options.length); }
    if (e.key === "ArrowUp" && options.length) { e.preventDefault(); setAt((i) => (i <= 0 ? options.length - 1 : i - 1)); }
  };
  const submit = (e) => {
    e.preventDefault();
    if (at >= 0 && options[at]) go(options[at].href);
    else if (typed) go(shopUrl(q));
  };
  const link = (href, i) => ({
    href,
    id: i == null ? undefined : `sb-${i}`,
    className: i != null && at === i ? "on" : undefined,
    onClick: (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); go(href); },
  });

  return (
    <div className="sb" role="dialog" aria-modal="true" aria-label="Search the shop" onKeyDown={onKey}>
      <div className="scrim" onClick={onClose} />
      <div className="sb-panel">
        <form className="sb-form" role="search" action="/shop" onSubmit={submit}>
          <input
            ref={input}
            type="search"
            name="q"
            value={q}
            onChange={(e) => { setQ(e.target.value); setAt(-1); }}
            placeholder="Search a design, colour or size"
            aria-label="Search a design, colour or size"
            aria-activedescendant={at >= 0 ? `sb-${at}` : undefined}
            autoComplete="off"
            enterKeyHint="search"
          />
          <button type="submit" className="btn">Search</button>
          <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </form>

        {!typed && (
          <>
            <h3>Popular searches</h3>
            <div className="chips">{POPULAR.map((t) => <a key={t} {...link(shopUrl(t))} className="chip">{t}</a>)}</div>
            <h3>Shop by colour</h3>
            <div className="sb-colours">
              {COLOURS.map((c) => (
                <a key={c.key} {...link(`/shop?colour=${c.key}`)}><i className="swatch" style={{ background: c.hex }} />{c.label}</a>
              ))}
            </div>
          </>
        )}

        {typed && (
          <div aria-live="polite">
            {found.corrected && <p className="muted small">Showing results for <b>{found.corrected}</b></p>}
            {tips.length > 0 && (
              <ul className="sb-tips">{tips.map((t, i) => <li key={t}><a {...link(shopUrl(t), i)}>{t}</a></li>)}</ul>
            )}
            {top.length > 0 ? (
              <>
                <ul className="sb-items">
                  {top.map((l, i) => (
                    <li key={l.id}>
                      <a {...link(`/product/${l.id}`, tips.length + i)}>
                        <img src={imgUrl(l.images[0], "170x135")} alt="" width="68" height="54" />
                        <span><b>{l.pageTitle}</b>{!l.sold && PRICES[l.id] ? <small><Price inr={PRICES[l.id]} /></small> : <small>Sold, similar made to order</small>}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p><a {...link(shopUrl(q))} className="btn">See all {found.items.length} {found.items.length === 1 ? "result" : "results"}</a></p>
              </>
            ) : (
              <p>Nothing matches “{q.trim()}” yet. Try a colour, a design such as “paisley”, or a size such as “4x6”. We also make pieces to order, so message us with your idea.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
