"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { WhoBelief } from "@/content/about-sub";

/**
 * The Converge (brand device D, 12 December 2026), told as the page's one authored moment.
 *
 * The mark is four identical half-square triangles in a two by two grid, right angle top-right.
 * Here the four pieces start apart, one per conviction, and each settles into the grid as its
 * conviction is read. With the fourth in place the mark is whole: the converged enterprise.
 *
 * Without script, under reduced motion or on narrow screens the mark simply stands assembled and
 * each conviction carries its own small marker. Motion is transform and opacity only.
 */

/** The four pieces, in conviction order: light blue, steel blue, sky blue, sand. */
export const PIECES = ["#94B8D0", "#3F75A3", "#A3CBE6", "#C1BC9C"] as const;

/** Cell origins in a 200-unit grid, in conviction order, and the direction each piece starts from. */
const CELLS = [
  { x: 0, y: 0, dx: -1, dy: -1 },
  { x: 100, y: 0, dx: 1, dy: -1 },
  { x: 0, y: 100, dx: -1, dy: 1 },
  { x: 100, y: 100, dx: 1, dy: 1 },
] as const;

const tri = (x: number, y: number, s = 100) => `M${x} ${y}H${x + s}V${y + s}Z`;

/** A small marker: the mark's grid in outline, with one piece lit. */
export function PieceMarker({ index, size = 44 }: { index: number; size?: number }) {
  return (
    <svg className="wy-marker" width={size} height={size} viewBox="0 0 200 200" aria-hidden>
      <rect width="200" height="200" fill="#121E3B" />
      <g transform="translate(40 40) scale(0.6)" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="5">
        {CELLS.map((c, k) => (
          <path key={k} d={tri(c.x, c.y)} />
        ))}
      </g>
      <path transform="translate(40 40) scale(0.6)" d={tri(CELLS[index].x, CELLS[index].y)} fill={PIECES[index]} />
    </svg>
  );
}

export function ConvergeStory({ items }: { items: WhoBelief[] }) {
  // Assembled until script runs, so the mark is whole for anyone without it.
  const [step, setStep] = useState(items.length);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    if (!motion || !wide || !("IntersectionObserver" in window)) return;
    const seen = new Set<number>();
    const update = () => setStep(seen.size ? Math.max(...seen) + 1 : 0);
    setStep(0);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const n = Number((e.target as HTMLElement).dataset.n);
          // a conviction counts once its text crosses the middle band of the screen
          if (e.isIntersecting) seen.add(n);
          else if (e.boundingClientRect.top > 0) seen.delete(n);
        }
        update();
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="wy-story" data-step={step}>
      <div className="wy-stage" aria-hidden>
        <div className="wy-stage__panel">
          <svg viewBox="-100 -100 400 400" className="wy-stage__art">
            <g className="wy-stage__guides" stroke="#94B8D0" strokeOpacity="0.16" strokeWidth="1" fill="none">
              <path d="M-100 -100L300 300M300 -100L-100 300M100 -100V300M-100 100H300" />
              <rect x="0" y="0" width="200" height="200" strokeDasharray="3 6" />
            </g>
            {CELLS.map((c, k) => (
              <g
                key={k}
                className="wy-piece"
                data-placed={k < step ? "true" : undefined}
                style={{ "--dx": `${c.dx * 58}px`, "--dy": `${c.dy * 58}px` } as CSSProperties}
              >
                <path className="wy-piece__ghost" d={tri(c.x, c.y)} />
                <path className="wy-piece__fill" d={tri(c.x, c.y)} fill={PIECES[k]} />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <ol className="wy-beliefs">
        {items.map((item, k) => (
          <li
            key={item.title}
            ref={(el) => {
              refs.current[k] = el;
            }}
            data-n={k}
            data-current={k === step - 1 ? "true" : undefined}
            className="wy-belief"
          >
            <PieceMarker index={k} />
            <h3 className="sv-h3 wy-belief__title">{item.title}</h3>
            <p className="wy-belief__body">{item.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * The hero's drawing: the four pieces held apart, each in its own colour, on the mark's guides.
 * They drift a little closer as the page opens and stop short of meeting; the convictions below
 * complete the mark.
 */
export function HeroPieces() {
  return (
    <svg viewBox="-110 -110 420 420" className="wy-hero-art">
      <g stroke="#94B8D0" strokeOpacity="0.14" strokeWidth="1" fill="none">
        <path d="M-110 -110L310 310M310 -110L-110 310M100 -110V310M-110 100H310" />
      </g>
      {CELLS.map((c, k) => (
        <path
          key={k}
          className="wy-hero-art__piece"
          d={tri(c.x, c.y)}
          fill={PIECES[k]}
          style={{ "--dx": `${c.dx * 34}px`, "--dy": `${c.dy * 34}px`, "--k": k } as CSSProperties}
        />
      ))}
    </svg>
  );
}
