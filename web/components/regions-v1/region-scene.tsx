"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { buildModel, drawRegion, type RegionMapData } from "./region-map";

/** how long the map takes to catch up with the scroll (s), so wheel steps arrive as one glide */
const FOLLOW = 0.14;
/** the pieces settling into the country on arrival, and one piece running each route (s) */
const ENTER = 1.7;
const RUN = 3.4;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * The first screens of a country page: the hero and three short chapters over one live map
 * (region-map.ts). The map is held in the window while the words scroll past it as usual; the
 * scroll only sets where its camera should be. Nothing is pinned or taken over.
 *
 * From 1024px the map fills the scene behind the words, its subject to their right (to their left
 * on the Arabic page). Below that it is a band that holds under the header while the chapters
 * scroll up beneath it. Children: the hero, then the chapters, each marked data-stop.
 *
 * Reduced motion: the map cuts from stop to stop, with no travel, arrival or moving pieces.
 *
 * Smoothness: one requestAnimationFrame loop eases the drawn state towards the scroll, draws one
 * canvas, writes the names' transforms, and stops when there is nothing left to move.
 */
export function RegionScene({
  data,
  names,
  rtl = false,
  hero,
  children,
}: {
  data: RegionMapData;
  /** The places' names as shown, in the order of data.places. */
  names: string[];
  rtl?: boolean;
  hero: ReactNode;
  children: ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const model = useMemo(() => buildModel(data), [data]);

  useEffect(() => {
    const root = scene.current;
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !stage || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wideQuery = window.matchMedia("(min-width: 1024px)");
    const marks = [...root.querySelectorAll<HTMLElement>("[data-stop]")];
    const labels = [...stage.querySelectorAll<HTMLElement>(".rg-name")];

    let w = 0;
    let h = 0;
    let target = 0;
    let stop = -1; // -1: land on the target at once
    let enter = still.matches ? 1 : 0;
    let run = 0;
    let visible = false;
    let raf = 0;
    let measuring = 0;
    let last = 0;

    const measure = () => {
      measuring = 0;
      const vh = window.innerHeight;
      if (wideQuery.matches) {
        // a stop is reached as its words reach the middle of the window
        const mid = marks.map((el) => {
          const r = el.getBoundingClientRect();
          return r.top + r.height / 2;
        });
        const line = vh / 2;
        let x = 0;
        for (let i = 1; i < mid.length; i++) x += clamp((line - mid[i - 1]) / (mid[i] - mid[i - 1]));
        target = x;
      } else {
        // each stop turns as its words cross the space left under the band
        const band = stage.getBoundingClientRect();
        const line = band.bottom + (vh - band.bottom) * 0.5;
        const reach = Math.max(140, vh * 0.36);
        let x = 0;
        for (let i = 1; i < marks.length; i++) {
          const k = clamp((line - marks[i].getBoundingClientRect().top + reach / 2) / reach);
          x += i === 1 ? Math.min(k, clamp((window.scrollY - 40) / reach)) : k;
        }
        target = x;
        stage.toggleAttribute("data-held", band.top <= (parseFloat(getComputedStyle(stage).top) || 0) + 0.5);
      }
      if (still.matches) target = Math.round(target);
      kick();
    };

    const render = () => {
      const wide = wideQuery.matches;
      const ax = wide ? (rtl ? 0.27 : 0.73) : 0.5;
      const at = drawRegion(ctx, model, w, h, { enter, stop, ax, wide, run });
      labels.forEach((el, i) => {
        const { x, y, a } = at[i];
        el.style.opacity = a.toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      let moving = false;
      if (enter < 1) {
        enter = Math.min(1, enter + dt / ENTER);
        moving = true;
      }
      const d = target - stop;
      if (stop < 0 || still.matches || Math.abs(d) < 0.0006) stop = target;
      else {
        stop += d * (1 - Math.exp(-dt / FOLLOW));
        moving = true;
      }
      if (still.matches || Math.abs(stop - 2) > 0.18) run = 0;
      else if (run < 1) {
        run = Math.min(1, run + dt / RUN);
        moving = true;
      }
      render();
      if (moving && visible) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      if (!raf && visible && w) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!measuring) measuring = requestAnimationFrame(measure);
    };
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      // at most 2x, and about three million pixels, so a very large screen stays light to draw
      const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3e6 / Math.max(1, w * h))));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stop = -1;
      measure();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(stage);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onStill = () => {
      enter = 1;
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    still.addEventListener("change", onStill);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(measuring);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      still.removeEventListener("change", onStill);
    };
  }, [model, rtl]);

  return (
    <div ref={scene} className="sv sv--navy rg-scene" data-theme="dark">
      {hero}
      <div className="rg-stage" aria-hidden dir="ltr">
        <canvas ref={canvasRef} className="rg-stage__map" />
        {data.places.map((p, i) => (
          <span key={p.city} className="rg-name" data-role={p.role} data-side={p.side}>
            <span>{names[i]}</span>
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}
