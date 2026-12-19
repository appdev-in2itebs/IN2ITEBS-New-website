"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";
import { closing } from "@/content/home-v1";

/**
 * The closing line, set very large. Until 16 Dec 2026 its letters flew in from a scatter
 * (taste-skill's `letters-assemble`); the owner found that too much, so the line and its actions
 * now rise 24px and fade in once, when they come into view (home-v1.css). The accent word keeps
 * its sand colour and is set upright, like the hero's.
 *
 * The server renders the line whole. Only when the script runs, the line is still below the
 * screen, motion is allowed and the screen is wider than a phone is it armed for the fade, so
 * phones, reduced motion and no-script visitors see it standing as written.
 */
export function ClosingLine() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 640px)").matches;
    if (!motion || el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.armed = "true";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          el.dataset.go = "true";
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} aria-labelledby="closing-title" className="v1 v1--navy v1-closing" data-theme="dark">
      <Container>
        <h2 id="closing-title" className="v1-closing__type">
          {closing.heading.before}
          <span className="v1-accent">{closing.heading.accent}</span>
          {closing.heading.after}
        </h2>
        <p className="v1-closing__body">{closing.body}</p>
        <div className="v1-closing__actions">
          <Link href="/contact/" className="v1-btn v1-btn--primary">
            Plan your next change
          </Link>
          <Link href="/careers/" className="v1-u">
            Explore careers
          </Link>
        </div>
      </Container>
    </section>
  );
}
