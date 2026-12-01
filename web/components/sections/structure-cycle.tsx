"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Reason = { title: string; body: string };

/**
 * About, "One structure, built to compound", as a converging cycle (owner's pick, 1 December
 * 2026, round 3 of the section review).
 *
 * The four reasons sit around a central "One converged enterprise" circle, each joined to it by a
 * curve that draws in when the section arrives. Pointing at a reason lights its curve. The curves
 * are measured from the laid-out cards, so they follow the text however it wraps; below the large
 * breakpoint the cards stack under the circle and the curves are left out.
 */
export function StructureCycle({ reasons }: { reasons: Reason[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const [hot, setHot] = useState<number | null>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => {
      const core = element.querySelector<HTMLElement>("[data-cycle-core]");
      const cards = [...element.querySelectorAll<HTMLElement>("[data-cycle-card]")];
      if (!core || !matchMedia("(min-width: 1024px)").matches) return setPaths([]);
      const r = element.getBoundingClientRect();
      const c = core.getBoundingClientRect();
      const cx = c.left - r.left + c.width / 2;
      const cy = c.top - r.top + c.height / 2;
      setPaths(
        cards.map((card, i) => {
          const b = card.getBoundingClientRect();
          const x = i % 2 === 0 ? b.right - r.left : b.left - r.left;
          const y = b.top - r.top + b.height / 2;
          const mid = (x + cx) / 2;
          return `M${x},${y} C${mid},${y} ${mid},${cy} ${cx},${cy}`;
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Left column, right column, left, right: the reasons are read in rows.
  const place = [
    "lg:col-start-1 lg:row-start-1",
    "lg:col-start-3 lg:row-start-1",
    "lg:col-start-1 lg:row-start-2",
    "lg:col-start-3 lg:row-start-2",
  ];

  return (
    <Reveal className="r3-own cycle-in">
      <div
        ref={root}
        className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] lg:grid-rows-2 lg:gap-x-7"
      >
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              pathLength={1}
              className="cycle-link"
              data-hot={hot === i ? "" : undefined}
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </svg>
        <div
          data-cycle-core
          className="cycle-core theme-on-brand relative z-[1] mx-auto grid h-52 w-52 place-items-center rounded-full bg-brand p-6 text-center text-on-brand shadow-glass-hover lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <div>
            <p className="label-caps text-gold-on-brand">Three pillars</p>
            <p className="mt-2 font-display text-xl font-medium leading-snug">One converged enterprise</p>
          </div>
        </div>
        {reasons.map((reason, i) => (
          <div
            key={reason.title}
            data-cycle-card
            onMouseEnter={() => setHot(i)}
            onMouseLeave={() => setHot(null)}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "cycle-card relative z-[1] rounded-feature border border-border-subtle/70 bg-surface p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-glass-hover",
              place[i],
            )}
          >
            <h3 className="text-h3 font-medium text-foreground">{reason.title}</h3>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-foreground-muted">{reason.body}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
