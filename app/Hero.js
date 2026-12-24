"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Stitched from "./Stitched";

const HOLD = 6500;

// Homepage slideshow. Slides come from app/page.js.
// Moves on by itself, and stops for anyone who hovers, tabs into it, presses pause or prefers less motion.
export default function Hero({ slides }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [ready, setReady] = useState(false); // later photos load once the first one is up
  const touch = useRef(null);
  const n = slides.length;
  const go = useCallback((i) => setAt((i + n) % n), [n]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const running = playing && !held;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => !document.hidden && go(at + 1), HOLD);
    const wake = () => !document.hidden && go(at + 1);
    document.addEventListener("visibilitychange", wake);
    return () => {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [at, running, go]);

  return (
    <section
      className="show"
      aria-roledescription="carousel"
      aria-label="Our handmade pieces"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => (touch.current = [e.touches[0].clientX, e.touches[0].clientY])}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current[0];
        const dy = e.changedTouches[0].clientY - touch.current[1];
        touch.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) go(at + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => {
        const Title = i === 0 ? "h1" : "p";
        const on = i === at;
        return (
          <div key={s.stitch} className={`slide ${s.tone}${on ? " on" : ""}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} aria-hidden={!on}>
            <div className="slide-text">
              <Stitched name={s.stitch} alt={s.alt} eager={i === 0 || ready} />
              <Title className="slide-title">{s.title}</Title>
              <p className="slide-body">{s.body}</p>
              <div className="row">
                <Link href={s.href} className="btn">{s.cta}</Link>
                {s.href2 && <Link href={s.href2} className="btn ghost">{s.cta2}</Link>}
              </div>
            </div>
            <Link href={s.photoHref} className="slide-photo" tabIndex={-1}>
              {(i === 0 || ready) && (
                <img src={s.photo} srcSet={s.srcSet} sizes="(min-width: 900px) 52vw, 100vw" alt={s.photoAlt} style={{ objectPosition: s.focus }} fetchPriority={i === 0 ? "high" : "auto"} />
              )}
            </Link>
          </div>
        );
      })}

      <div className={`show-nav ${slides[at].tone}`}>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d={playing ? "M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" : "M8 5l11 7-11 7z"} fill="currentColor" />
          </svg>
        </button>
        <ol>
          {slides.map((s, i) => (
            <li key={s.stitch}>
              <button type="button" aria-label={`Show slide ${i + 1}: ${s.alt}`} aria-current={i === at} className={i < at ? "done" : i === at ? "now" : ""} onClick={() => go(i)}>
                <i key={at} style={{ animationDuration: `${HOLD}ms`, animationPlayState: running ? "running" : "paused" }} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => go(at - 1)} aria-label="Previous slide">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <button type="button" onClick={() => go(at + 1)} aria-label="Next slide">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
      </div>
    </section>
  );
}
