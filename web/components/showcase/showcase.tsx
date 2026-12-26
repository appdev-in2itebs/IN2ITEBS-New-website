"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { around, createShowcase, layer, type Showcase as Engine, type ShowcaseState } from "./engine";
import "./showcase.css";

export type ShowcaseItem = {
  key: string;
  href: string;
  /** Opens in a new tab (roles still on the Keka portal). */
  external?: boolean;
  /** What a screen reader is told when the arrows bring this card to the front. */
  name: string;
  card: ReactNode;
};

/**
 * A row of linked cards that moves by itself and that a visitor can drag, swipe, scroll sideways or
 * step through (owner, 26 Dec 2026). engine.ts has the movement; the page's own stylesheet arranges
 * the cards from `--d`, each card's distance from the front.
 *
 * It holds still while a pointer rests on it, while the keyboard is inside it, off screen and in a
 * hidden tab, and stops for good with the pause button. Under reduced motion it never moves by
 * itself and a new card simply appears. In the markup it is a plain list of links, all of them
 * there before any script runs; only the card in front is a tab stop, and the arrow keys move along
 * the rest.
 */
export function Showcase({
  label,
  status,
  noun,
  items,
  className,
  back = 0.8,
  seen,
  hold = 4200,
}: {
  /** Names the region, and stands under the row unless `status` replaces it. */
  label: string;
  status?: ReactNode;
  /** One card, for the arrows: "story", "article", "role". */
  noun: string;
  items: ShowcaseItem[];
  /** The page's class, which carries the arrangement. */
  className: string;
  /** How far past the front a card is still drawn. Above 1, cards wait on both sides. */
  back?: number;
  /** How far from the front a card can still be seen, where the arrangement hides the rest. */
  seen?: number;
  hold?: number;
}) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLUListElement>(null);
  const ruler = useRef<HTMLSpanElement>(null);
  const engine = useRef<Engine | null>(null);
  const count = items.length;
  const [state, setState] = useState<ShowcaseState>({ front: 0, turn: 0, counting: false, moving: false });
  const [playing, setPlaying] = useState(true);
  const [said, setSaid] = useState("");

  useEffect(() => {
    if (!root.current || !stage.current || !ruler.current || count < 2) return;
    const made = createShowcase({
      root: root.current,
      stage: stage.current,
      cards: Array.from(stage.current.children) as HTMLElement[],
      ruler: ruler.current,
      back,
      seen,
      hold,
      onState: setState,
    });
    engine.current = made;
    return () => {
      made.destroy();
      engine.current = null;
    };
  }, [count, back, seen, hold]);

  const step = (by: number) => {
    const to = engine.current?.step(by);
    if (to === undefined) return;
    setSaid(`${items[to].name}, ${to + 1} of ${count}`);
    return to;
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const to = step(e.key === "ArrowRight" ? 1 : -1);
    // on a card, the focus goes along with it
    if (to === undefined || !stage.current?.contains(document.activeElement)) return;
    stage.current.children[to].querySelector("a")?.focus({ preventScroll: true });
  };

  return (
    <section
      ref={root}
      className={cn("sc", className)}
      aria-roledescription="carousel"
      aria-label={label}
      data-moving={state.moving ? "" : undefined}
      style={{ "--n": count, "--hold": `${hold}ms` } as CSSProperties}
      onKeyDown={count > 1 ? onKeyDown : undefined}
    >
      <ul ref={stage} className="sc-stage" role="list">
        {items.map((item, i) => {
          const d = around(i, count, back);
          const link = { className: "sc-card__link", tabIndex: i === state.front ? undefined : -1, draggable: false };
          return (
            <li
              key={item.key}
              className="sc-card"
              data-front={i === state.front ? "" : undefined}
              style={{ "--d": d, "--i": i, zIndex: layer(d, back) } as CSSProperties}
            >
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" {...link}>
                  {item.card}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link href={item.href} {...link}>
                  {item.card}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <span ref={ruler} className="sc-ruler" aria-hidden />
      <div className="sc-bar">
        {count > 1 ? (
          <div className="sc-bar__buttons">
            <button
              type="button"
              className="sc-btn sc-btn--play"
              aria-label={playing ? "Pause movement" : "Start movement"}
              onClick={() => {
                engine.current?.play(!playing);
                setPlaying(!playing);
              }}
            >
              <svg
                className="sc-ring"
                viewBox="0 0 44 44"
                fill="none"
                aria-hidden
                data-on={state.moving ? undefined : ""}
              >
                <circle
                  key={state.turn}
                  cx="22"
                  cy="22"
                  r="21.25"
                  pathLength="1"
                  className="sc-ring__bar"
                  data-run={state.counting ? "" : undefined}
                />
              </svg>
              <svg
                className="sc-btn__icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
                data-on={playing ? "" : undefined}
              >
                <rect x="5.5" y="4.5" width="3" height="11" rx="0.8" />
                <rect x="11.5" y="4.5" width="3" height="11" rx="0.8" />
              </svg>
              <svg
                className="sc-btn__icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
                data-on={playing ? undefined : ""}
              >
                <path d="M7 4.9v10.2c0 .6.7 1 1.2.7l7.7-5.1a.8.8 0 0 0 0-1.4L8.2 4.2c-.5-.3-1.2 0-1.2.7Z" />
              </svg>
            </button>
            <button type="button" className="sc-btn" aria-label={`Previous ${noun}`} onClick={() => step(-1)}>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M16 10H4M9 5l-5 5 5 5" />
              </svg>
            </button>
            <button type="button" className="sc-btn" aria-label={`Next ${noun}`} onClick={() => step(1)}>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </button>
          </div>
        ) : null}
        <div className="sc-bar__label">{status ?? label}</div>
      </div>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </section>
  );
}
