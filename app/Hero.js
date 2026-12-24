"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const HOLD = 6000;

// Homepage banner: the headline stays still while the photos change slowly beside it.
// Stops for anyone who hovers, tabs into it, presses pause or prefers less motion.
export default function Hero({ slides, children }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [ready, setReady] = useState(false); // later photos load once the first one is up
  const touch = useRef(null);
  const n = slides.length;
  const go = (i) => setAt((i + n) % n);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const t = setInterval(() => !document.hidden && setAt((i) => (i + 1) % n), HOLD);
    return () => clearInterval(t);
  }, [playing, held, at, n]);

  return (
    <section className="hero">
      <div className="hero-text">{children}</div>
      <div
        className="hero-show"
        role="group"
        aria-roledescription="carousel"
        aria-label="A selection of our pieces"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
        onBlur={() => setHeld(false)}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX);
          touch.current = null;
          if (Math.abs(dx) > 48) go(at + (dx < 0 ? 1 : -1));
        }}
      >
        {slides.map((s, i) => (
          <Link key={s.href} href={s.href} className={"hero-slide" + (i === at ? " on" : "")} aria-hidden={i !== at} tabIndex={i === at ? 0 : -1}>
            {(i === 0 || ready) && (
              <img src={s.src} srcSet={s.srcSet} sizes="(min-width: 900px) 58vw, 100vw" alt={s.alt} style={{ objectPosition: s.focus }} />
            )}
            <span>{s.name}</span>
          </Link>
        ))}
        <div className="hero-nav">
          <button type="button" onClick={() => go(at - 1)} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d={playing ? "M7.500 5v14M16.500 5v14" : "M8 5l11 7-11 7z"} fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          <button type="button" onClick={() => go(at + 1)} aria-label="Next photo">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
