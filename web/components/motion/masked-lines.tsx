"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Hero headline, option 2 of the "Hero Choreography Options" the owner chose on 2026-11-30:
 * "Masked lines and a curtain reveal". Each LINE of the headline slides up from behind a mask, the
 * lines one after another (110 ms apart), like print coming off a press.
 *
 * Where a line breaks depends on the screen, so the words are rendered with their own masks and,
 * once laid out, every word is told which line it sits on (`--line`); the CSS delays each word by
 * its line, so a whole line rises together. The text is split on spaces only, never on letters, so
 * selection, search-in-page and screen readers read it as one sentence.
 *
 * Visible-first like the rest of the site's motion: nothing is hidden before hydration, without
 * JavaScript, or under reduced motion; see `.hero-lines` in globals.css.
 */
export function MaskedLines({
  text,
  accent,
  accentClassName = "accent",
  className,
}: {
  text: string;
  /** Optional trailing words in the accent style (PageHero's italic accent word). */
  accent?: string;
  accentClassName?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = Array.from(root.querySelectorAll<HTMLElement>(".hl-word"));
    let line = -1;
    let lastTop = Number.NEGATIVE_INFINITY;
    for (const word of words) {
      const top = word.offsetTop;
      if (top > lastTop + 4) {
        line += 1;
        lastTop = top;
      }
      word.style.setProperty("--line", String(line));
    }
  }, [text, accent]);

  const plain = text.split(" ").filter(Boolean);
  const extra = accent ? accent.split(" ").filter(Boolean) : [];
  const all = [...plain.map((w) => ({ w, accent: false })), ...extra.map((w) => ({ w, accent: true }))];

  return (
    <span ref={ref} className={cn("words hero-lines", className)}>
      {all.map(({ w, accent: isAccent }, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="hl-word">
            <span className={cn("hl-in", isAccent && accentClassName)}>{w}</span>
          </span>
          {/* The space sits between the masks, never inside one: an inline-block swallows a
              trailing space and the words would run together. */}
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
