"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's one effect: taste-skill's dotted globe, ported for In2IT EBS
 * (public/assets/fx/in2it-globe.js; the kit's own file is unchanged). Dots in Light Blue, the land
 * brighter than the sea; arcs lift only between the five office cities (Mumbai, Dubai,
 * Nairobi, Johannesburg, Singapore); the front sits near 60°E and turns slowly.
 *
 * Muted sand is the accent (owner, 26 Dec 2026): the light on the upper-left limb, the five offices,
 * and the leading end of each arc, which starts in Pale Blue. Nothing else on the globe is warm.
 *
 * - One WebGL context, made after the first paint (requestIdleCallback), so the headline paints
 *   first and stays the LCP element.
 * - The kit's lifecycle pauses it off screen and in a hidden tab; the pixel ratio is capped at 1.5.
 * - Under prefers-reduced-motion it draws one still frame; without WebGL it paints its CSS still.
 * - Loaded from /public as a plain ES module, so none of it lands in the page's JS bundle.
 */
type Mounted = { destroy: () => void; pause: () => void; resume: () => void };
/** sheet-scroll.tsx sends this when the globe has faded out (false) or comes back (true) */
export const GLOBE_RUN = "v1-globe-run";

const PALETTE = { bg: "#0D2149", ink: "#A3C4DA", accent: "#A3CBE6" };
const SAND = "#ECD6AA"; // --v1-sand
const BODY = "#24549C"; // the sphere: a clearer blue than the ground
const MODULE_URL = "/assets/fx/in2it-globe.js";

export function HeroGlobe() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let mounted: Mounted | null = null;
    let cancelled = false;

    const start = async () => {
      try {
        const mod = await import(/* webpackIgnore: true */ MODULE_URL);
        if (cancelled) return;
        const phone = window.matchMedia("(max-width: 1023px)").matches;
        mounted = mod.default.mount(el, {
          palette: PALETTE,
          warm: SAND,
          body: BODY,
          seed: "in2it-home",
          params: {
            speed: 1.6, // degrees a second: one turn in under four minutes
            spacing: phone ? 5.5 : 6.5,
            dot: 1.35,
            sea: 0.12,
            back: 0.07,
            arcs: 3,
            gain: 1.2,
            bow: 0.16,
            pulse: 5,
            glow: 0.7,
            tilt: 10,
            calm: 0, // the text sits beside the globe, not over it
            view: 60,
            bleed: 1,
          },
        });
        el.dataset.ready = "true";
      } catch {
        // No module, no WebGL and no canvas: the navy ground stands on its own.
      }
    };

    // after the first paint, so the headline stays the largest paint (LCP)
    const ric = typeof window.requestIdleCallback === "function";
    const idle = ric
      ? window.requestIdleCallback(() => void start(), { timeout: 1200 })
      : window.setTimeout(() => void start(), 300);

    // once the scroll has faded the globe out, stop drawing it; resume when it comes back
    const onRun = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail) mounted?.resume();
      else mounted?.pause();
    };
    window.addEventListener(GLOBE_RUN, onRun);

    return () => {
      window.removeEventListener(GLOBE_RUN, onRun);
      cancelled = true;
      if (ric) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      mounted?.destroy();
    };
  }, []);

  // the outer layer is moved by the scroll transition (sheet-scroll.tsx); the inner one carries the
  // entrance animation, so the two never fight over one transform
  return (
    <div aria-hidden className="v1-globe-lift">
      <div ref={host} className="v1-globe" />
    </div>
  );
}
