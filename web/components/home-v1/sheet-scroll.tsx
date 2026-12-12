"use client";

import { useEffect } from "react";

/**
 * The homepage's signature transition (round 3): the white services section rises over the pinned
 * navy hero like a sheet, and later navy bands arrive the same way, with their top corners
 * flattening as they reach the top of the screen.
 *
 * Driven by scroll position, so it scrubs both ways. One passive scroll listener, at most one
 * write per animation frame, and only transform, opacity and clip-path are written, straight onto
 * the few elements that move (no custom properties cascading through the page, nothing that
 * causes layout).
 *
 * Why script and not CSS scroll-driven animations: the hero's timeline is the first screen of
 * scroll while it is pinned, which a view() timeline cannot express on a sticky element, and
 * Safari before 26 has no scroll timelines at all. The rAF loop is a few dozen lines and runs only
 * while one of these pieces is on screen.
 *
 * Reduced motion: nothing here runs, the CSS drops the pin and every section simply follows the
 * one before it with its content shown at once.
 */
const RADIUS = 40;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function SheetScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = document.querySelector<HTMLElement>("[data-hero-track]");
    const sheet = document.getElementById("services-at-a-glance");
    if (!track || !sheet) return;
    const hero = track.querySelector<HTMLElement>(".v1-hero");
    const inner = track.querySelector<HTMLElement>(".v1-hero__inner");
    const dim = track.querySelector<HTMLElement>(".v1-hero__dim");
    const globe = track.querySelector<HTMLElement>(".v1-globe-lift");
    const shadow = track.querySelector<HTMLElement>(".v1-sheet-shadow");
    const chrome = hero?.querySelector<HTMLElement>(":scope > div:not(.v1-globe-lift)") ?? null;
    // the services content, in the order it arrives: [element, start of its window, mask line?]
    const risers = [...sheet.querySelectorAll<HTMLElement>("[data-rise]")].map((el) => ({
      el,
      at: Number(el.dataset.rise) || 0,
      line: el.classList.contains("v1-line__rise"),
    }));
    // the later navy sheets (trust, closing): only their corners move
    const others = [...document.querySelectorAll<HTMLElement>("[data-sheet]")];
    document.documentElement.dataset.sheet = "live";

    let frame = 0;
    let last = -1;
    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      // every read before any write, so the frame never forces a layout
      const tops = others.map((el) => el.getBoundingClientRect().top);
      const p = clamp(window.scrollY / vh);
      if (p !== last && !(p === 1 && last === 1)) {
        last = p;
        const e = ease(p);
        // the hero recedes under the sheet
        if (hero) hero.style.transform = p ? `scale(${(1 - 0.07 * e).toFixed(4)})` : "";
        if (inner) {
          inner.style.transform = p ? `translateY(${(-0.1 * vh * p).toFixed(1)}px)` : "";
          // faint before it can slide under the logo row
          inner.style.opacity = p ? Math.max(0, 1 - 1.4 * p).toFixed(3) : "";
        }
        if (chrome) {
          chrome.style.opacity = p ? Math.max(0, 1 - 1.6 * p).toFixed(3) : "";
          chrome.style.visibility = p > 0.62 ? "hidden" : "";
        }
        if (dim) dim.style.opacity = (0.4 * p).toFixed(3);
        if (globe) {
          globe.style.transform = p
            ? `translateY(${(-0.22 * vh * e).toFixed(1)}px) scale(${(1 + 0.04 * e).toFixed(4)})`
            : "";
          globe.style.opacity = p ? (1 - 0.35 * p).toFixed(3) : "";
        }
        if (shadow) shadow.style.opacity = (1 - p).toFixed(3);
        // the sheet's corners flatten over the last stretch, so the pinned chapters start flush
        const r = RADIUS * clamp((1 - p) / 0.3);
        sheet.style.clipPath = r > 0.5 ? `inset(0 round ${r.toFixed(1)}px ${r.toFixed(1)}px 0 0)` : "";
        // its content arrives as the top edge passes about 70% of the screen
        for (const { el, at, line } of risers) {
          const t = ease(clamp((p - at) / 0.3));
          if (line) el.style.transform = t < 1 ? `translateY(${((1 - t) * 105).toFixed(1)}%)` : "";
          else {
            el.style.transform = t < 1 ? `translateY(${((1 - t) * 48).toFixed(1)}px)` : "";
            el.style.opacity = t < 1 ? t.toFixed(3) : "";
          }
        }
      }
      others.forEach((el, i) => {
        const top = tops[i];
        if (top > vh || top < -vh) return;
        // full corners while the band's top is in the lower part of the screen, flat by 40%
        const r = RADIUS * clamp((top - vh * 0.4) / (vh * 0.5));
        el.style.clipPath = r > 0.5 ? `inset(0 round ${r.toFixed(1)}px ${r.toFixed(1)}px 0 0)` : "";
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete document.documentElement.dataset.sheet;
    };
  }, []);
  return null;
}
