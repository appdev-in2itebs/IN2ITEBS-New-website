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
    const track = (el: HTMLElement) => {
      if (el.dataset.in) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.88) el.dataset.in = "true";
      else io.observe(el);
    };
    document.querySelectorAll<HTMLElement>("main [data-sv-reveal], main [data-sv-watch]").forEach(track);
    // Blocks React adds later (new list items after a content change, or a re-render that swaps
    // them) are tracked too; without this they stayed hidden and a section read as blank (18 Dec).
    const main = document.querySelector("main");
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of Array.from(record.addedNodes)) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches("[data-sv-reveal], [data-sv-watch]")) track(node);
          node.querySelectorAll<HTMLElement>("[data-sv-reveal], [data-sv-watch]").forEach(track);
        }
      }
    });
    if (main) mo.observe(main, { childList: true, subtree: true });
    root.classList.add("sv-motion");
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("sv-motion");
    };
  }, []);
  return null;
}
