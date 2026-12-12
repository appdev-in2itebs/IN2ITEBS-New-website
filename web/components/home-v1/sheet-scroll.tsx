"use client";

import { useEffect } from "react";
import { GLOBE_RUN } from "@/components/home-v1/hero-globe";

/**
 * The homepage's opening scene, from the hero into the services section (rounds 4 to 6; owner,
 * 12 December 2026: "seamless and smooth, look at how Apple does it"). The technique of Apple's
 * product pages, none of their code or assets:
 *
 * - One ground. The hero stays pinned behind the whole services section (this script sizes the
 *   track to it) and the section is see-through, so hero and services are one navy surface with
 *   no seam, edge or sheet.
 * - The hero's object carries on, then hands over. Over the first screen of scroll the copy lifts
 *   80px and fades (gone by 45%) while the globe glides towards the centre, grows and fades out;
 *   a muted blue dot pattern (CSS) comes up in its place as the services background, and the
 *   globe stops drawing once it is gone (GLOBE_RUN).
 * - Content arrives with one soft fade-up, once: the heading's two lines, the lede and the steps,
 *   40px and 1s on a long ease, about 120ms apart (CSS, triggered here); the logos band's heading
 *   and grid the same way. The photo frame grows from 0.9 to 1 with the scroll as it comes up.
 * - Navy to off-white is a long, still gradient at the head of the logos band (CSS); the
 *   visitor's own scroll is the transition. This script only turns the header light once the
 *   gradient under it is past its middle.
 *
 * Scrubbed parts follow the scroll position, so everything runs both ways. One passive scroll
 * listener, at most one update per frame; elements get transform and opacity only, written
 * straight onto them (nothing that causes layout); every read comes before any write.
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
    const dots = track.querySelector<HTMLElement>(".v1-hero__dots");
    const clients = services.nextElementSibling?.classList.contains("v1-clients")
      ? (services.nextElementSibling as HTMLElement)
      : null;
    const wide = window.matchMedia("(min-width: 1024px)");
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
    // the logos band's heading and grid, once, as they arrive on the gradient's light end
    const head = clients?.querySelector<HTMLElement>(":scope > .v1-split") ?? null;
    const io2 = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io2.disconnect();
        head?.setAttribute("data-in", "");
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    if (head) io2.observe(head);
    const band = clients?.querySelector<HTMLElement>(".v1-band") ?? null;

    let frame = 0;
    let last = -1;
    let running = true;
    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      if (y === last) return;
      last = y;
      // the reads, before any write: where the gradient band sits under the header
      const bandRect = band?.getBoundingClientRect();
      // 0 to 1 across the hero's pinned screen
      const p = clamp(y / vh);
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
      // the globe: the carried object, drifting off and fading as the services take the screen
      if (globe) {
        let opacity: number;
        if (wide.matches) {
          const g = smooth(0, 0.9, p);
          // its centre sits at about 80% across and 66% down: glide it towards the middle
          const x = -0.28 * window.innerWidth * g;
          const gy = -0.12 * vh * g;
          globe.style.transform = p
            ? `translate3d(${x.toFixed(1)}px, ${gy.toFixed(1)}px, 0) scale(${(1 + 0.25 * g).toFixed(4)})`
            : "";
          opacity = 1 - smooth(0, 0.85, p);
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
      // the dot pattern and a soft light come up in its place
      if (dots) dots.style.opacity = smooth(0.35, 1, p).toFixed(3);
      if (glow) glow.style.opacity = smooth(0.2, 1, p).toFixed(3);
      // the header turns light once the gradient under it is past its middle
      if (clients && bandRect) {
        const next = 48 > bandRect.top + bandRect.height * 0.52 ? "light" : "dark";
        if (next !== theme) {
          theme = next;
          clients.dataset.theme = next;
          window.dispatchEvent(new Event("v1-theme"));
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
      ro.disconnect();
      track.style.height = "";
      services.style.marginTop = "";
      io.disconnect();
      io2.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.sheet;
    };
  }, []);
  return null;
}
