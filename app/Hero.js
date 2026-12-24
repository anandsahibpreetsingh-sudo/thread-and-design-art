"use client";
import { useEffect, useState } from "react";

const HOLD = 5000;

// Homepage banner: full-width photos that change by themselves behind the headline.
// A photo joins the rotation only after it has loaded, so a failed one is never shown blank.
export default function Hero({ slides, children }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [loaded, setLoaded] = useState([]);

  useEffect(() => {
    let alive = true;
    slides.forEach((s, i) => {
      const img = new Image();
      img.onload = () => alive && setLoaded((l) => (l.includes(i) ? l : [...l, i].sort((a, b) => a - b)));
      if (s.srcSet) {
        img.sizes = "100vw";
        img.srcset = s.srcSet;
      }
      img.src = s.src;
    });
    return () => {
      alive = false;
    };
  }, [slides]);

  useEffect(() => {
    if (!playing || !loaded.length) return;
    const t = setInterval(() => {
      if (!document.hidden) setAt((i) => loaded.find((x) => x > i) ?? loaded[0]);
    }, HOLD);
    return () => clearInterval(t);
  }, [playing, loaded]);

  return (
    <section className="hero">
      {slides.map((s, i) =>
        i === 0 || loaded.includes(i) ? (
          <div key={s.src} className={"hero-slide" + (i === at ? " on" : "")} aria-hidden={i !== at}>
            <img src={s.src} srcSet={s.srcSet} sizes="100vw" alt={s.alt} style={{ objectPosition: s.focus }} />
          </div>
        ) : null
      )}
      <div className="hero-text">{children}</div>
      <button type="button" className="hero-pause" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d={playing ? "M7.500 5v14M16.500 5v14" : "M8 5l11 7-11 7z"} fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
    </section>
  );
}
