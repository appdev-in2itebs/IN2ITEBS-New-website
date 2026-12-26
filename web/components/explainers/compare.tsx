"use client";

import { useEffect, useRef, useState } from "react";
import type { ExplainerBase } from "./shared";

/**
 * Two figures, the usual hollow form of a number and the one we publish, each with the same four
 * slots underneath, shown as one card that turns over (owner's pick, 1 December 2026, option C of
 * the section review).
 *
 * A switch above the card picks the side. The card starts on the usual form and turns over to
 * ours once, shortly after it comes into view, so the reader sees the empty slots fill; after
 * that it is theirs to flip. The face that is turned away is hidden from assistive technology.
 * Under reduced motion the card neither turns on its own nor animates when switched.
 */
export type CompareSide = {
  label: string;
  value: string;
  caption: string;
  slots: { label: string; text: string }[];
  footnote?: string;
};

export type CompareSpec = ExplainerBase & {
  kind: "compare";
  left: CompareSide;
  right: CompareSide;
};

export function CompareExplainer({ spec }: { spec: CompareSpec }) {
  const [side, setSide] = useState<0 | 1>(0);
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    const element = box.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => {
          if (!touched.current) setSide(1);
        }, 1600);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const sides = [spec.left, spec.right];

  return (
    <div className="ex-flip" data-sr>
      <div className="ex-flip__switch" role="group" aria-label="Which figure to show" data-side={side}>
        <span aria-hidden className="ex-flip__thumb" />
        {sides.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={side === i}
            onClick={() => {
              touched.current = true;
              setSide(i as 0 | 1);
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div ref={box} className="ex-flip__box">
        <div className="ex-flip__card" data-side={side}>
          {sides.map((s, i) => (
            <div
              key={s.label}
              aria-hidden={side !== i || undefined}
              className={i === 0 ? "ex-compare__side ex-compare__side--left" : "ex-compare__side"}
            >
              <p className="ex__eyebrow">{s.label}</p>
              <p className="ex-compare__value font-display">{s.value}</p>
              <p className="ex-compare__caption">{s.caption}</p>
              <dl>
                {s.slots.map((slot) => (
                  <div key={slot.label}>
                    <dt>{slot.label}</dt>
                    <dd>{slot.text}</dd>
                  </div>
                ))}
              </dl>
              {s.footnote ? <p className="ex__footnote">{s.footnote}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
