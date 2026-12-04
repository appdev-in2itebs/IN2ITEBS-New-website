"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Leader } from "@/content/types";
import { leaderInitials } from "@/content/leadership";
import { LinkedInMark } from "@/components/ui/linkedin-mark";
import { cn } from "@/lib/utils";

/**
 * About › Leadership, layout D of the owner's leadership review (2026-11-30): a row of portraits,
 * and the chosen leader's full profile in one panel below. The section stays the same height
 * however long a bio grows, and no card is left half empty beside a longer one.
 *
 * Every panel is rendered, with the unchosen ones `hidden`, so all four bios are in the page's HTML
 * for search engines and for anyone without JavaScript the first leader still shows in full. The
 * portraits are a proper tab list: arrow keys, Home and End move between leaders.
 */
export function LeadershipSelector({ leaders }: { leaders: Leader[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  const go = (i: number) => {
    const next = (i + leaders.length) % leaders.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const moves: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1 };
    if (e.key in moves) go(moves[e.key]);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(leaders.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div role="tablist" aria-label="Choose a leader" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {leaders.map((leader, i) => {
          const selected = i === active;
          return (
            <button
              key={leader.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "group flex min-w-0 flex-col gap-3 rounded-surface border bg-surface p-3 text-left transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2",
                selected
                  ? "border-gold shadow-[inset_0_0_0_1px_oklch(var(--color-gold))]"
                  : "border-border-subtle hover:border-gold/60",
              )}
            >
              <Portrait leader={leader} dim={!selected} />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-display text-[1.05rem] font-medium leading-tight text-foreground">
                  {leader.name}
                </span>
                <span className="label-caps text-[0.62rem] leading-snug text-gold">{leader.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {leaders.map((leader, i) => (
        <div
          key={leader.slug}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-5 rounded-feature border border-border-subtle bg-surface p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action sm:p-8"
        >
          {/* The grid sits inside the panel: on the panel itself `lg:grid` would outrank `hidden`. */}
          <div className="lg:grid lg:grid-cols-3 lg:gap-10">
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.85rem)] font-medium leading-tight text-foreground">
                {leader.name}
              </h3>
              <span className="label-caps text-gold">{leader.title}</span>
              {leader.linkedin ? (
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline"
                >
                  <LinkedInMark />
                  <span>
                    LinkedIn<span className="sr-only"> profile for {leader.name}</span>
                  </span>
                </a>
              ) : null}
            </div>
            <div className="mt-4 flex flex-col gap-4 lg:col-span-2 lg:mt-0">
              {/* A bio may run to several paragraphs, separated by blank lines. */}
              {leader.bio
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((para, j) => (
                  <p key={j} className="leading-relaxed text-foreground-muted">
                    {para}
                  </p>
                ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The portrait, square; greyed a little until chosen. No cleared photograph yet → a monogram. */
function Portrait({ leader, dim }: { leader: Leader; dim: boolean }) {
  const tone = cn("transition-[filter] duration-200 motion-reduce:transition-none", dim && "grayscale-[35%]");
  return leader.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={leader.photo}
      alt=""
      className={cn(
        "aspect-square w-full rounded-control bg-logo-surface object-cover object-top ring-1 ring-border-subtle",
        tone,
      )}
    />
  ) : (
    <span
      aria-hidden
      className="flex aspect-square w-full items-center justify-center rounded-control bg-gold/10 font-display text-3xl font-medium text-gold ring-1 ring-gold/25"
    >
      {leaderInitials(leader.name)}
    </span>
  );
}
