"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { closing } from "@/content/home-v1";

/**
 * The closing line, set very large, with taste-skill's `letters-assemble` moment (the page's
 * second moment): the letters start scattered, shifted and turned, and fly into the line once, the
 * first letters first, when the line comes into view. A one-time entrance rather than the kit's
 * scroll-scrubbed version, so it never runs backwards.
 *
 * The server renders the line whole. Only when the script runs, the line is still below the
 * screen, motion is allowed and the screen is wider than a phone does it scatter the letters, so
 * phones, reduced motion and no-script visitors see the line standing as written.
 */
type Part = { text: string; accent?: boolean };

// a small seeded generator: the same line scatters the same way every time
function seeded() {
  let a = 0x9e3779b1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function ClosingAssemble() {
  const root = useRef<HTMLElement>(null);
  const parts: Part[] = [
    { text: closing.heading.before },
    { text: closing.heading.accent, accent: true },
    { text: closing.heading.after },
  ];
  const label = parts.map((p) => p.text).join("");

  // letters, grouped by word so the line wraps only between words
  const rnd = seeded();
  let index = 0;
  const words: { chars: { ch: string; accent?: boolean; style: CSSProperties }[] }[] = [];
  let current: (typeof words)[number] = { chars: [] };
  for (const part of parts) {
    for (const ch of part.text) {
      if (ch === " ") {
        if (current.chars.length) words.push(current);
        current = { chars: [] };
        continue;
      }
      const x = (rnd() * 2 - 1) * 1.4;
      const y = (0.5 + rnd() * 1.2) * (rnd() < 0.55 ? 1 : -1);
      const r = (rnd() * 2 - 1) * 40;
      current.chars.push({
        ch,
        accent: part.accent,
        style: {
          "--x": `${x.toFixed(3)}em`,
          "--y": `${y.toFixed(3)}em`,
          "--r": `${r.toFixed(1)}deg`,
          "--i": index++,
        } as CSSProperties,
      });
    }
  }
  if (current.chars.length) words.push(current);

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
      { rootMargin: "0px 0px -30% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} aria-labelledby="closing-title" className="v1 v1--navy v1-closing" data-theme="dark">
      <Container>
        <h2 id="closing-title" className="v1-closing__type" aria-label={label}>
          {words.map((word, w) => (
            <Fragment key={w}>
              {w > 0 ? " " : null}
              <span className="v1-closing__word" aria-hidden>
                {word.chars.map((c, i) => (
                  <span key={i} className={c.accent ? "v1-ch v1-ch--accent" : "v1-ch"} style={c.style}>
                    {c.ch}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </h2>
        <div className="v1-closing__actions">
          <Link href="/contact/" className="v1-btn v1-btn--primary">
            Contact us
          </Link>
          <Link href="/careers/" className="v1-u">
            Careers
          </Link>
        </div>
      </Container>
    </section>
  );
}
