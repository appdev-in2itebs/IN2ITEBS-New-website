"use client";

import { useEffect } from "react";

/**
 * Scroll reveals for the v1 services pages. Mounted once per page.
 *
 * Only when motion is allowed does it put `sv-motion` on <html>; the stylesheet hides a
 * [data-sv-reveal] block until this script marks it [data-in], once, as it comes into view. Without
 * script, or under prefers-reduced-motion, everything simply stands.
 */
export function SvMotion() {
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const root = document.documentElement;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("main [data-sv-reveal], main [data-sv-watch]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = "true";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    // anything already on screen stands at once, so nothing above the fold blinks
    for (const el of blocks) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.88) el.dataset.in = "true";
      else io.observe(el);
    }
    root.classList.add("sv-motion");
    return () => {
      io.disconnect();
      root.classList.remove("sv-motion");
    };
  }, []);
  return null;
}
