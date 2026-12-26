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
 * 1. Enter, one screen. At rest the tiles' tops wait along the foot of the hero, upright and level
 *    (owner, 25 Dec 2026: a tilted, bowed row looked like a hand of playing cards), with their heading
 *    small and close above them, so it is plain what they are (owner, 26 Dec 2026). The copy lifts and
 *    fades; heading and tiles come up together, at the pace of the scroll at first and slowing into
 *    place, the heading growing to its full size and its link to all insights appearing.
 *    The globe glides from the right to the middle and dims, so it ends up standing behind the row.
 * 2. Hold, under half a screen. The row stands still, to be read and hovered.
 * 3. Leave, one screen. The row goes up with the page, still level, and the services come up right
 *    behind it, while the globe moves over to where their formation is gathering, fades and hands
 *    the scene to it.
 *
 * The tiles are held the whole way up and moved by transform alone, never by the page's own scroll
 * plus a correction: two sources of movement would shiver against each other.
 *
 * Phones and tablets: nothing is held. The hero is a little shorter than the screen, so the insights'
 * heading and the tops of the tiles close the first screen (owner, 26 Dec 2026), and the page scrolls
 * as usual: holding the hero there would slide that heading straight over the buttons above it. The
 * copy and the globe only fade as they go.
 *
 * Wide windows under 600px tall: the hero is held, the copy lifts and fades, the globe goes with it,
 * and the insights follow as an ordinary band.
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
/** where the tiles' tops wait at the foot of the hero, as a share of the screen's height */
const WAIT = 0.87;
/** the waiting heading: its share of its full size, and how close it sits to the tiles, in pixels */
const SMALL = 0.72;
const NEAR = 24;
/** how far the hero's copy lifts as it fades, and how near the top it may get (the menu), in pixels */
const COPY_LIFT = 80;
const COPY_TOP = 72;
/** the share of a screen's scroll in which the row comes to rest */
const RISE = 0.96;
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
    const h1 = inner?.querySelector<HTMLElement>(".v1-h1") ?? null;
    const actions = inner?.querySelector<HTMLElement>(".v1-hero__actions") ?? null;
    const globe = track.querySelector<HTMLElement>(".v1-globe-lift");
    const chrome = track.querySelector<HTMLElement>(".v1-hero > div:not(.v1-globe-lift)");
    const glow = track.querySelector<HTMLElement>(".v1-hero__glow");
    const insights = scene.querySelector<HTMLElement>("[data-insights]");
    const stage = insights?.querySelector<HTMLElement>(".v1-hi__stage") ?? null;
    const head = insights?.querySelector<HTMLElement>("[data-insights-head]") ?? null;
    const title = head?.querySelector<HTMLElement>(".v1-hi__title") ?? null;
    const all = head?.querySelector<HTMLElement>(".v1-hi__all") ?? null;
    const tiles = [...(insights?.querySelectorAll<HTMLElement>(".v1-hi__item") ?? [])];
    const clients = scene.nextElementSibling?.classList.contains("v1-clients")
      ? (scene.nextElementSibling as HTMLElement)
      : null;
    const wide = window.matchMedia("(min-width: 1024px)");
    const overlay = window.matchMedia(OVERLAY);
    document.documentElement.dataset.sheet = "live";

    // Sizes, read once per layout. rest: the row's top in the held stage; leave: the scroll position
    // at which the stage lets go; exit: how far from there until the services hold; near: how much
    // closer to the tiles the heading waits; lift, fade: how far the hero's copy goes up and the share of a
    // screen in which it is gone.
    const at = { over: false, vh: 1, vw: 1, rest: 0, leave: 0, exit: 1, near: 0, lift: COPY_LIFT, fade: 0.36 };
    const topIn = (el: HTMLElement | null, root: HTMLElement) => {
      let top = 0;
      for (; el && el !== root; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      return top;
    };
    const size = () => {
      at.over = overlay.matches && !!stage && tiles.length > 0;
      const h = scene.offsetHeight;
      // phones and tablets scroll as usual; else the scene starts at the top of the hero when its insights are laid over it, else just below
      track.style.height = !wide.matches ? "" : at.over ? `${h}px` : `calc(100svh + ${h}px)`;
      scene.style.marginTop = wide.matches ? `${-h}px` : "";
      at.vh = window.innerHeight;
      at.lift = COPY_LIFT;
      at.vw = document.documentElement.clientWidth;
      if (at.over && insights && stage) {
        at.rest = topIn(tiles[0], stage);
        at.leave = insights.offsetHeight - stage.offsetHeight;
        const services = insights.nextElementSibling as HTMLElement | null;
        at.exit = Math.max(1, (services?.offsetTop ?? insights.offsetHeight) - at.leave);
        // the copy is gone by the time the heading comes up to where its buttons were: sooner on a
        // short screen, where the two start close together
        if (head && title && h1 && actions) {
          at.lift = Math.min(COPY_LIFT, Math.max(24, topIn(h1, track) - COPY_TOP));
          at.near = at.rest - topIn(head, stage) - head.offsetHeight - NEAR;
          const way = Math.max(1, WAIT * at.vh - at.rest);
          const waits = WAIT * at.vh - NEAR - SMALL * title.offsetHeight;
          const room = waits - (topIn(actions, track) + actions.offsetHeight) + at.lift;
          at.fade = Math.min(0.36, Math.max(0.14, (RISE * 2 * Math.asin(clamp(room / way))) / Math.PI));
        }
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
      // the hero's copy lifts and fades, out of the way before the row reaches it; on a phone the page
      // carries it up, and it stays readable until it is well on its way
      const out = wide.matches ? smooth(0, over ? at.fade : 0.45, p) : smooth(0.12, 0.62, p);
      if (inner) {
        inner.style.transform = p && wide.matches ? `translate3d(0, ${(-at.lift * out).toFixed(1)}px, 0)` : "";
        inner.style.opacity = p ? (1 - out).toFixed(3) : "";
        inner.style.pointerEvents = out > 0.6 ? "none" : "";
      }
      if (chrome) {
        const c = smooth(0, 0.3, p);
        chrome.style.opacity = p ? (1 - c).toFixed(3) : "";
        chrome.style.visibility = c >= 1 ? "hidden" : "";
      }
      // heading and tiles, as one level row: from the foot of the hero into place, slowing as they
      // arrive; on the way out the page itself carries them up
      if (stage) {
        const left = over ? 1 - Math.sin((clamp(p / RISE) * Math.PI) / 2) : 0;
        const away = over ? t * t * (3 - 2 * t) : 0;
        const dy = (WAIT * vh - at.rest) * left - LIFT * vh * away;
        const move = (d: number) => (Math.abs(d) < 0.05 ? "" : `translate3d(0, ${d.toFixed(1)}px, 0)`);
        for (const li of tiles) li.style.transform = move(dy);
        if (head) head.style.transform = move(dy + at.near * left);
        if (title) title.style.transform = left > 0.001 ? `scale(${mix(1, SMALL, left).toFixed(4)})` : "";
        if (all) {
          const a = over ? smooth(0.4, 0.85, p) : 1;
          all.style.opacity = a < 1 ? a.toFixed(3) : "";
          all.style.pointerEvents = a < 0.5 ? "none" : "";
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
          globe.style.transform = "";
          opacity = 1 - smooth(0.05, 0.6, p);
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
