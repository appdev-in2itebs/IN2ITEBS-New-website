"use client";

import { useEffect } from "react";
import { GLOBE_RUN } from "@/components/home-v1/hero-globe";

/**
 * The homepage's opening scene: hero, latest insights, services (owner, 25 December 2026: "an
 * elegant and smooth way to handle the transition between the landing, insights carousel and second
 * section, similar to what Apple does"; the hero to services part dates from 12 December). The
 * technique of Apple's product pages, none of their code or assets.
 *
 * One ground. The hero stays pinned behind the whole scene (this script sizes the track to it) and
 * the scene is see-through, so everything stands on one navy with no seam, edge or sheet.
 *
 * From 1024px the insights' stage is laid over the hero and held there too, and the scroll plays:
 *
 * 1. Enter, one screen. At rest the tiles' tops wait along the foot of the hero, bowed like the
 *    globe's own edge. The copy lifts and fades; the tiles come up, at the pace of the scroll at
 *    first and slowing into place, the bow flattening into a straight row. The globe glides from
 *    the right to the middle and dims, so it ends up standing behind the row.
 * 2. Hold, under half a screen. The row stands still, to be read and hovered.
 * 3. Leave, one screen. The row goes up with the page, bowing again as it goes, and the services come
 *    up right behind it, while the globe moves over to where their formation is gathering, fades and
 *    hands the scene to it.
 *
 * The tiles are held the whole way up and moved by transform alone, never by the page's own scroll
 * plus a correction: two sources of movement would shiver against each other.
 *
 * Phones and tablets (and wide windows under 600px tall): the copy lifts and fades, the globe goes
 * with it, and the insights follow as an ordinary band.
 *
 * Content below arrives with one soft fade-up, once: the services heading and steps, 40px and 1s on
 * a long ease, about 120ms apart (CSS, triggered here); the logos band's heading and grid the same
 * way. The services end and the off-white logos band begins with a clean edge (round 7).
 *
 * Scrubbed parts follow the scroll position, so everything runs both ways. One passive scroll
 * listener, at most one update per frame; elements get transform and opacity only, written
 * straight onto them (nothing that causes layout); sizes are read on resize, not while scrolling.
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
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const STAGGER = [0, 0, 110, 230, 370];
/** the insights laid over the hero: home-v1.css "1b" has the same query */
const OVERLAY = "(min-width: 1024px) and (min-height: 600px) and (scripting: enabled)";
/** where the middle tile's top waits at the foot of the hero, as a share of the screen's height */
const WAIT = 0.87;
/** how much lower the outermost tiles wait than the middle one, and how far they lean (degrees) */
const BOW = 0.055;
const LEAN = 2.4;
/** the little extra the row rises on its way out, so it is clear of the screen as the services hold */
const LIFT = 0.1;

export function SheetScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = document.querySelector<HTMLElement>("[data-hero-track]");
    const scene = document.querySelector<HTMLElement>("[data-scene]");
    // the scene has to follow the hero directly (the page builder can move either)
    if (!track || !scene || track.nextElementSibling !== scene) return;
    const inner = track.querySelector<HTMLElement>(".v1-hero__inner");
    const globe = track.querySelector<HTMLElement>(".v1-globe-lift");
    const chrome = track.querySelector<HTMLElement>(".v1-hero > div:not(.v1-globe-lift)");
    const glow = track.querySelector<HTMLElement>(".v1-hero__glow");
    const insights = scene.querySelector<HTMLElement>("[data-insights]");
    const stage = insights?.querySelector<HTMLElement>(".v1-hi__stage") ?? null;
    const head = insights?.querySelector<HTMLElement>("[data-insights-head]") ?? null;
    const tiles = [...(insights?.querySelectorAll<HTMLElement>(".v1-hi__item") ?? [])];
    const clients = scene.nextElementSibling?.classList.contains("v1-clients")
      ? (scene.nextElementSibling as HTMLElement)
      : null;
    const wide = window.matchMedia("(min-width: 1024px)");
    const overlay = window.matchMedia(OVERLAY);
    document.documentElement.dataset.sheet = "live";

    // Sizes, read once per layout. rest: the row's top in the held stage; leave: the scroll position
    // at which the stage lets go; exit: how far from there until the services hold; shown: how many
    // tiles this width shows.
    const at = { over: false, vh: 1, vw: 1, rest: 0, leave: 0, exit: 1, shown: 0 };
    const size = () => {
      at.over = overlay.matches && !!stage && tiles.length > 0;
      const h = scene.offsetHeight;
      // the scene starts at the top of the hero when its insights are laid over it, else just below
      track.style.height = at.over ? `${h}px` : `calc(100svh + ${h}px)`;
      scene.style.marginTop = `${-h}px`;
      at.vh = window.innerHeight;
      at.vw = document.documentElement.clientWidth;
      if (at.over && insights && stage) {
        at.rest = 0;
        for (let el: HTMLElement | null = tiles[0]; el && el !== stage; el = el.offsetParent as HTMLElement | null)
          at.rest += el.offsetTop;
        at.leave = insights.offsetHeight - stage.offsetHeight;
        const services = insights.nextElementSibling as HTMLElement | null;
        at.exit = Math.max(1, (services?.offsetTop ?? insights.offsetHeight) - at.leave);
        at.shown = tiles.filter((li) => li.offsetWidth > 0).length;
      }
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      onResize();
    });
    ro.observe(scene);

    // the services heading block fades up once, as it comes into view
    const text = scene.querySelector<HTMLElement>(".v1-chapters__text");
    const risers = [...scene.querySelectorAll<HTMLElement>("[data-rise]")];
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
    // the logos band's heading and grid, once, as they come into view
    const heads = [
      clients?.querySelector<HTMLElement>(":scope > .v1-split"),
      document.querySelector<HTMLElement>(".v1-partners > .v1-split .v1-partners__head"),
    ].filter((el): el is HTMLElement => !!el);
    const io2 = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io2.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    heads.forEach((el) => io2.observe(el));

    let frame = 0;
    let last = -1;
    let running = true;
    let held = false;
    const draw = () => {
      frame = 0;
      const { vh, vw, over } = at;
      const y = window.scrollY;
      if (y === last) return;
      last = y;
      // 0 to 1 across the hero's own screen, then 0 to 1 as the insights leave
      const p = clamp(y / vh);
      const t = over ? clamp((y - at.leave) / at.exit) : 0;
      // the hero's copy lifts and fades, out of the way before the tiles reach it
      const out = smooth(0, over ? 0.36 : 0.45, p);
      if (inner) {
        inner.style.transform = p ? `translate3d(0, ${(-80 * out).toFixed(1)}px, 0)` : "";
        inner.style.opacity = p ? (1 - out).toFixed(3) : "";
        inner.style.pointerEvents = out > 0.6 ? "none" : "";
      }
      if (chrome) {
        const c = smooth(0, 0.3, p);
        chrome.style.opacity = p ? (1 - c).toFixed(3) : "";
        chrome.style.visibility = c >= 1 ? "hidden" : "";
      }
      // the tiles: from the foot of the hero into their row, slowing as they arrive; on the way out
      // the page itself carries them up and they bow again, the middle one leading
      if (stage) {
        const left = over ? 1 - Math.sin((clamp(p / 0.96) * Math.PI) / 2) : 0;
        const away = over ? t * t * (3 - 2 * t) : 0;
        const bow = left + away * 1.1;
        const mid = (at.shown - 1) / 2;
        tiles.forEach((li, i) => {
          if (bow < 0.0005) {
            li.style.transform = "";
            return;
          }
          const side = mid ? (i - mid) / mid : 0; // -1 at the left end, 1 at the right
          const dy = (WAIT * vh - at.rest) * left + BOW * vh * side * side * bow - LIFT * vh * away;
          li.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) rotate(${(LEAN * side * bow).toFixed(3)}deg)`;
        });
        if (head) {
          const h = over ? smooth(0.55, 0.95, p) : 1;
          head.style.opacity = h < 1 ? h.toFixed(3) : "";
          head.style.transform = h < 1 ? `translate3d(0, ${(28 * (1 - h)).toFixed(1)}px, 0)` : "";
          head.style.pointerEvents = h < 0.5 ? "none" : ""; // unseen, it lies over the hero's copy
        }
        const now = over && p > 0.35 && t < 0.4;
        if (now !== held) {
          held = now;
          if (held) document.documentElement.dataset.row = "held";
          else delete document.documentElement.dataset.row;
        }
      }
      // the globe: the object carried through the scene
      if (globe) {
        let opacity: number;
        if (over) {
          // its centre stands at about 80% across and 66% down (in2it-globe.js, place)
          const g = smooth(0, 1, p);
          const e = smooth(0, 1, t);
          const x = mix(-0.3 * g, -0.1, e) * vw;
          const gy = -0.08 * vh * g;
          const s = mix(1 + 0.12 * g, 0.86, e);
          globe.style.transform = p
            ? `translate3d(${x.toFixed(1)}px, ${gy.toFixed(1)}px, 0) scale(${s.toFixed(4)})`
            : "";
          opacity = mix(1, 0.6, g) * (1 - smooth(0.1, 0.72, t));
        } else if (wide.matches) {
          const g = smooth(0, 0.9, p);
          globe.style.transform = p
            ? `translate3d(${(-0.28 * vw * g).toFixed(1)}px, ${(-0.12 * vh * g).toFixed(1)}px, 0) scale(${(1 + 0.25 * g).toFixed(4)})`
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
      // the hero's glow goes with the globe, so the services ground is one solid navy (no dot
      // pattern since 16 Dec 2026: the owner asked for a plain navy behind the pillar visuals)
      if (glow) glow.style.opacity = p ? (1 - smooth(0, 0.8, p)).toFixed(3) : "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      last = -1;
      onScroll();
    };
    // The keyboard follows the scene: a link in the copy brings the hero back, a tile brings the row
    // into place (both are held in place, so the browser sees nothing it needs to scroll to).
    const onFocus = (event: FocusEvent) => {
      const el = event.target;
      if (!at.over || !(el instanceof HTMLElement) || !el.matches(":focus-visible")) return;
      const y = window.scrollY;
      if (inner?.contains(el) && y > at.vh * 0.1) window.scrollTo({ top: 0, behavior: "instant" });
      else if (stage?.contains(el) && (y < at.vh * 0.96 || y > at.leave + at.vh * 0.1))
        window.scrollTo({ top: at.vh, behavior: "instant" });
    };
    draw();
    document.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      track.style.height = "";
      scene.style.marginTop = "";
      io.disconnect();
      io2.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.sheet;
      delete document.documentElement.dataset.row;
    };
  }, []);
  return null;
}
