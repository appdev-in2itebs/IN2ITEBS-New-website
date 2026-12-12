"use client";

import { useEffect } from "react";
import { GLOBE_RUN } from "@/components/home-v1/hero-globe";

/**
 * The homepage's opening scene, from the hero to the white logos band (rounds 4 and 5; owner,
 * 12 December 2026: "seamless and smooth, look at how Apple does it"). The technique of Apple's
 * product pages, none of their code or assets:
 *
 * - One ground. The hero stays pinned behind the whole services section (this script sizes the
 *   track to it), and the section is see-through, so hero and services are one navy surface with
 *   no seam, edge or sheet.
 * - The hero's object carries on. Over the first screen of scroll the copy lifts 80px and fades
 *   (gone by 45%), while the globe glides from the right towards the centre, grows to 1.25 and
 *   settles at about a quarter strength with a soft blue light behind it: the section's background
 *   art for as long as the pillars run.
 * - Content arrives with one soft fade-up, once: the heading's two lines, the lede and the steps,
 *   40px and 1s on a long ease, about 120ms apart (CSS, triggered here). The photo frame grows
 *   from 0.9 to 1 with the scroll as it comes up.
 * - Navy to white through dots, never grey. Over the pinned section's last screen the pillar copy
 *   lifts away and white dots on the globe's own pitch grow from the foot of the screen upward
 *   until they merge into a solid white field (canvas 2D, drawn only while that screen runs),
 *   and the white logos band then follows with no edge. The header turns light as the field does.
 *
 * Scrubbed parts follow the scroll position, so everything runs both ways. One passive scroll
 * listener, at most one draw per frame; elements get transform and opacity only, written straight
 * onto them (nothing that causes layout); every read comes before any write.
 *
 * Why script and not CSS scroll-driven animations: the timelines belong to a pinned (sticky)
 * hero and stage, which view() timelines cannot express, and Safari before 26 has none.
 *
 * Phones, tablets and short screens: the same continuity, lighter. The globe lifts with the copy
 * and stays faint behind the section; the section's foot brightens to white (CSS).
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
const STAGGER = [0, 0, 110, 230, 370];
const PITCH = 14; // css px between halftone dots, close to the globe's own dot spacing
const PINNED = "(min-width: 1024px) and (min-height: 700px)";
/** the halftone's share of a screen of scroll (services-chapters.tsx and the CSS height agree) */
export const HALFTONE = 0.7;

export function SheetScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = document.querySelector<HTMLElement>("[data-hero-track]");
    const services = document.getElementById("services-at-a-glance");
    if (!track || !services) return;
    const inner = track.querySelector<HTMLElement>(".v1-hero__inner");
    const globe = track.querySelector<HTMLElement>(".v1-globe-lift");
    const chrome = track.querySelector<HTMLElement>(".v1-hero > div:not(.v1-globe-lift)");
    const glow = track.querySelector<HTMLElement>(".v1-hero__glow");
    const frameEl = services.querySelector<HTMLElement>("[data-frame]");
    const grid = services.querySelector<HTMLElement>(".v1-chapters__grid");
    const canvas = services.querySelector<HTMLCanvasElement>(".v1-halftone");
    const foot = services.querySelector<HTMLElement>(".v1-dawn-foot");
    let footH = foot?.offsetHeight ?? 0;
    const clients = services.nextElementSibling?.classList.contains("v1-clients")
      ? (services.nextElementSibling as HTMLElement)
      : null;
    const ctx = canvas?.getContext("2d") ?? null;
    const wide = window.matchMedia("(min-width: 1024px)");
    const pinned = window.matchMedia(PINNED);
    document.documentElement.dataset.sheet = "live";

    // the track holds the hero pinned for its own screen plus the whole services section
    const size = () => {
      const h = services.offsetHeight;
      track.style.height = `calc(100svh + ${h}px)`;
      services.style.marginTop = `${-h}px`;
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      onResize();
    });
    ro.observe(services);

    // the halftone field: white dots whose radius grows with the scroll, the lower rows first
    let cw = 0;
    let ch = 0;
    let drawn = -1;
    const halftone = (e: number) => {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      if (w !== cw || h !== ch) {
        cw = w;
        ch = h;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        drawn = -1;
      }
      const q = Math.round(e * 400) / 400;
      if (q === drawn) return;
      drawn = q;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (q <= 0) return;
      ctx.fillStyle = "#f7f8fa"; // the logos band's own off-white, so the field meets it with no edge
      if (q >= 1) {
        ctx.fillRect(0, 0, w, h);
        return;
      }
      const full = PITCH * 0.75; // past PITCH / sqrt 2 neighbours merge: a solid field
      const cols = Math.ceil(w / PITCH) + 1;
      const rows = Math.ceil(h / PITCH) + 1;
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const y = r * PITCH;
        // the wave rises from the foot of the screen; a row starts later the higher it sits
        const t = smooth(0, 1, q * 1.7 - (1 - y / h) * 0.7);
        if (t <= 0) continue;
        if (t >= 1) {
          ctx.rect(0, y - PITCH / 2, w, PITCH);
          continue;
        }
        const rad = full * t;
        for (let c = 0; c < cols; c++) {
          const x = c * PITCH + (r % 2 ? PITCH / 2 : 0);
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };
    let theme = "dark";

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
      const y = window.scrollY;
      if (y === last) return;
      last = y;
      const rect = services.getBoundingClientRect(); // the one read, before any write
      // 0 to 1 across the hero's pinned screen
      const p = clamp(y / vh);
      // 0 to 1 across the services section's last screen (the halftone), when it pins
      const e = pinned.matches ? clamp((-rect.top - (rect.height - vh - HALFTONE * vh)) / (HALFTONE * vh)) : 0;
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
      // the globe: the carried object, then the section's quiet background art
      if (globe) {
        let opacity: number;
        if (wide.matches) {
          const g = smooth(0, 0.9, p);
          // its centre sits at about 80% across and 66% down: glide it towards the middle
          const x = -0.28 * window.innerWidth * g;
          const gy = -0.12 * vh * g;
          const zoom = 1 + 0.25 * g + 0.6 * smooth(0, 0.6, e);
          globe.style.transform = p
            ? `translate3d(${x.toFixed(1)}px, ${gy.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`
            : "";
          opacity = (1 - 0.74 * g) * (1 - smooth(0, 0.6, e));
        } else {
          const g = smooth(0, 0.6, p);
          globe.style.transform = p ? `translate3d(0, ${(-0.12 * vh * g).toFixed(1)}px, 0)` : "";
          opacity = 1 - 0.72 * g;
        }
        globe.style.opacity = p ? opacity.toFixed(3) : "";
        const run = opacity > 0.01;
        if (run !== running) {
          running = run;
          window.dispatchEvent(new CustomEvent(GLOBE_RUN, { detail: run }));
        }
      }
      if (glow) glow.style.opacity = (smooth(0.2, 1, p) * (1 - smooth(0, 0.5, e))).toFixed(3);
      // the pillar copy and photo lift away before the dots reach them
      if (grid) {
        const out = smooth(0, 0.4, e);
        grid.style.transform = e ? `translate3d(0, ${(-60 * out).toFixed(1)}px, 0)` : "";
        grid.style.opacity = e ? (1 - out).toFixed(3) : "";
      }
      halftone(e);
      // the logos band, already in place over the field, comes up with the dots: scrubbed, so it
      // shows as soon as the field behind it is mostly off-white, and goes back with them
      if (clients) {
        const c = pinned.matches ? smooth(0.5, 0.8, e) : 1;
        clients.style.opacity = c < 1 ? c.toFixed(3) : "";
        clients.style.transform = c < 1 ? `translate3d(0, ${(40 * (1 - c)).toFixed(1)}px, 0)` : "";
        clients.style.visibility = c <= 0 ? "hidden" : "";
      }
      // pinned: in step with the dots; otherwise once the section's brightening foot is under the bar
      const next = (pinned.matches ? e > 0.6 : rect.bottom < footH * 0.6 + 48) ? "light" : "dark";
      if (next !== theme) {
        theme = next;
        services.dataset.theme = next;
        window.dispatchEvent(new Event("v1-theme"));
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
      footH = foot?.offsetHeight ?? 0;
      last = -1;
      onScroll();
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      track.style.height = "";
      services.style.marginTop = "";
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.sheet;
    };
  }, []);
  return null;
}
