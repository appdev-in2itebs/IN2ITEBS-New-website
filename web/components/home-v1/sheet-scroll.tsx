"use client";

import { useEffect } from "react";
import { GLOBE_RUN } from "@/components/home-v1/hero-globe";

/**
 * The hero-to-services scene (round 4; owner, 12 December 2026: "more seamless and smooth, look
 * at how Apple does it"). The technique of Apple's product pages, none of their code or assets:
 *
 * - One ground. The hero and the services section share the same navy, so there is no seam, edge
 *   or sheet between them. The services section is laid over the pinned hero's second screen, and
 *   its top screen is see-through (CSS), so the hero itself is that ground.
 * - The hero's object carries on. Over the first screen of scroll the copy lifts 80px and fades
 *   (gone by 45%), while the globe stays put, glides from the right towards the centre, grows to
 *   1.25 and dims to about a fifth: the quiet backdrop behind the services heading. It fades out as
 *   the pillar chapters start, and then stops drawing (GLOBE_RUN).
 * - Content arrives with one soft fade-up, once: the services label, the heading's two lines, the
 *   lede and the steps, 40px and 1s on a long ease, about 120ms apart (CSS, triggered here).
 * - Big media scales in with the scroll: the photo frame grows from 0.9 to 1, its opacity from
 *   0.5 to 1, as it comes up.
 *
 * Scrubbed parts follow the scroll position, so they run both ways. One passive scroll listener,
 * at most one write per frame, transform and opacity only, written straight onto the few elements
 * that move (no custom properties cascading, nothing that causes layout).
 *
 * Why script and not CSS scroll-driven animations: the timeline is the first screen of scroll
 * while the hero is pinned, which a view() timeline cannot express on a sticky element, and Safari
 * before 26 has no scroll timelines. The loop works only while the scene is on screen.
 *
 * Phones and tablets: the same continuity, lighter. The globe lifts and fades with the copy
 * instead of gliding to the centre, and the pillar photographs stand above their text, still.
 *
 * Reduced motion: nothing here runs; the CSS drops the pin and every section simply follows the
 * one before it, with its content shown at once.
 */
const clamp = (v: number) => Math.min(1, Math.max(0, v));
// scrubbed values ease at both ends, so nothing starts or stops abruptly under the finger
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const STAGGER = [0, 110, 220, 340, 480];

export function SheetScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = document.querySelector<HTMLElement>("[data-hero-track]");
    const services = document.getElementById("services-at-a-glance");
    if (!track || !services) return;
    const inner = track.querySelector<HTMLElement>(".v1-hero__inner");
    const globe = track.querySelector<HTMLElement>(".v1-globe-lift");
    const chrome = track.querySelector<HTMLElement>(".v1-hero > div:not(.v1-globe-lift)");
    const frameEl = services.querySelector<HTMLElement>("[data-frame]");
    const wide = window.matchMedia("(min-width: 1024px)");
    document.documentElement.dataset.sheet = "live";

    // the services heading block fades up once, as it comes into view
    const text = services.querySelector<HTMLElement>(".v1-chapters__text");
    const risers = [...services.querySelectorAll<HTMLElement>("[data-rise]")];
    risers.forEach((el) => {
      el.style.transitionDelay = `${STAGGER[Number(el.dataset.rise)] ?? 0}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        risers.forEach((el) => el.setAttribute("data-in", ""));
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    if (text) io.observe(text);

    let frame = 0;
    let last = -1;
    let running = true;
    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      // 0 to 1 across the pinned screen, on to 1.4 as the chapters start
      const p = Math.min(1.4, Math.max(0, window.scrollY / vh));
      if (p === last) return;
      last = p;
      // the hero's copy lifts and fades, gone by 45%
      const out = smooth(0, 0.45, p);
      if (inner) {
        inner.style.transform = p ? `translate3d(0, ${(-80 * out).toFixed(1)}px, 0)` : "";
        inner.style.opacity = p ? (1 - out).toFixed(3) : "";
        inner.style.visibility = out >= 1 ? "hidden" : "";
      }
      if (chrome) {
        const c = smooth(0, 0.3, p);
        chrome.style.opacity = p ? (1 - c).toFixed(3) : "";
        chrome.style.visibility = c >= 1 ? "hidden" : "";
      }
      // the globe: the carried object
      if (globe) {
        let opacity: number;
        if (wide.matches) {
          const g = smooth(0, 0.9, p);
          // its centre sits at about 80% across and 66% down: glide it towards the middle
          const x = -0.28 * window.innerWidth * g;
          const y = -0.12 * vh * g;
          globe.style.transform = p
            ? `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(1 + 0.25 * g).toFixed(4)})`
            : "";
          opacity = (1 - 0.78 * g) * (1 - smooth(1.0, 1.35, p));
        } else {
          const g = smooth(0, 0.6, p);
          globe.style.transform = p ? `translate3d(0, ${(-0.12 * vh * g).toFixed(1)}px, 0)` : "";
          opacity = 1 - g;
        }
        globe.style.opacity = p ? opacity.toFixed(3) : "";
        const run = opacity > 0.01;
        if (run !== running) {
          running = run;
          window.dispatchEvent(new CustomEvent(GLOBE_RUN, { detail: run }));
        }
      }
      // the photo frame scales in as it comes up (pinned layout only)
      if (frameEl && wide.matches) {
        const f = smooth(0.35, 1, p);
        frameEl.style.transform = f < 1 ? `scale(${(0.9 + 0.1 * f).toFixed(4)})` : "";
        frameEl.style.opacity = f < 1 ? (0.5 + 0.5 * f).toFixed(3) : "";
      } else if (frameEl) {
        frameEl.style.transform = "";
        frameEl.style.opacity = "";
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      last = -1;
      onScroll();
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.sheet;
    };
  }, []);
  return null;
}
