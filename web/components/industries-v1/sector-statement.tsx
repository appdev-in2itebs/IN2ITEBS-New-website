"use client";

import { useEffect, useRef } from "react";

/**
 * The sector page's one moment: a single large statement that turns from half ink to ink word by
 * word as it crosses the middle of the screen, the accent words to the accent blue. It runs back
 * on the way up. Only colour changes, so nothing moves or reflows.
 *
 * Without script, and under reduced motion, the whole statement is in ink: the half-ink rest state
 * is only applied under `.sv-motion` (set by SvMotion when motion is allowed).
 */
export function SectorStatement({ text, accent }: { text: string; accent?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  const words = text.split(" ");
  const strip = (w: string) => w.replace(/[.,;:!?]+$/, "");
  const accentWords = accent ? accent.split(" ") : [];
  const from = accentWords.length
    ? words.findIndex((_, k) => accentWords.every((a, j) => strip(words[k + j] ?? "") === a))
    : -1;
  const isAccent = (k: number) => from >= 0 && k >= from && k < from + accentWords.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let raf = 0;
    let lit = -1;
    let listening = false;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the statement's top reaches 85% of the screen, 1 when its foot passes 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = (start - r.top) / (start - end + r.height);
      const n = Math.round(Math.min(1, Math.max(0, p)) * spans.length);
      if (n === lit) return;
      lit = n;
      spans.forEach((s, k) => s.toggleAttribute("data-on", k < n));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !listening) {
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll);
          listening = true;
          update();
        } else if (!entry.isIntersecting && listening) {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          listening = false;
          update();
        }
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(el);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className="iv-say__text">
      {words.map((word, k) => (
        <span key={k}>
          <span data-w="" data-accent={isAccent(k) ? "" : undefined}>
            {word}
          </span>
          {k < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}
