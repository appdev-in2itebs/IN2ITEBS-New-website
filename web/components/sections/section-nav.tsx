"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type Anchor = { id: string; label: string };

/** Distance from the top of the window at which a section counts as the one being read. */
const READ_LINE = 180;

/**
 * The sticky navy bar under a page hero, now showing which section you are reading (review of
 * 1 December 2026: it listed the sections but never said where you were).
 *
 * The current section is the last one whose top has passed a line just under the header and this
 * bar. Its link is marked with `aria-current` and a light pill that slides between links; on a
 * phone, where the bar scrolls sideways, it also keeps the current link in view. Under reduced
 * motion the pill moves without sliding.
 */
export function SectionNav({ anchors }: { anchors: Anchor[] }) {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      let current: string | null = null;
      for (const anchor of anchors) {
        const el = document.getElementById(anchor.id);
        if (el && el.getBoundingClientRect().top - READ_LINE <= 0) current = anchor.id;
      }
      // At the very bottom of the page the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        const last = [...anchors].reverse().find((a) => document.getElementById(a.id));
        if (last) current = last.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [anchors]);

  useEffect(() => {
    const ul = list.current;
    const link = active ? ul?.querySelector<HTMLAnchorElement>(`a[href="#${CSS.escape(active)}"]`) : null;
    if (!ul || !link) return setPill(null);
    setPill({ left: link.offsetLeft, width: link.offsetWidth });
    // Keep the current link in view when the bar scrolls sideways on a phone.
    const overflowLeft = link.offsetLeft < ul.scrollLeft;
    const overflowRight = link.offsetLeft + link.offsetWidth > ul.scrollLeft + ul.clientWidth;
    if (overflowLeft || overflowRight) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      ul.scrollTo({ left: link.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
    }
  }, [active]);

  return (
    <div className="theme-on-brand sticky top-20 z-30 bg-brand/90 text-on-brand backdrop-blur-xl md:top-24">
      <Container>
        <ul
          ref={list}
          className="relative flex gap-1 overflow-x-auto py-2 text-sm font-semibold [scrollbar-width:none]"
        >
          {pill ? (
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-2 top-2 rounded-full bg-on-brand/15 ring-1 ring-gold-on-brand/40 transition-[transform,width] duration-500 ease-out motion-reduce:transition-none"
              style={{ width: pill.width, transform: `translateX(${pill.left}px)`, left: 0 }}
            />
          ) : null}
          {anchors.map((anchor) => {
            const current = anchor.id === active;
            return (
              // Not `relative`: the links must measure their offset from the list, where the pill lives.
              <li key={anchor.id} className="shrink-0">
                <a
                  href={`#${anchor.id}`}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full px-4 transition-colors hover:bg-on-brand/10 hover:text-on-brand",
                    current ? "text-on-brand" : "text-on-brand/70",
                  )}
                >
                  {anchor.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </div>
  );
}
