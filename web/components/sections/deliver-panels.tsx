"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type DeliverItem = { title: string; body?: string; href?: string; icon?: ReactNode };

/**
 * "What we deliver here" on the pillar hub pages as expanding panels (owner's pick, 1 December
 * 2026, round 3 of the section review): the same motion as the Services index, so the two read
 * as one family. The panel the reader points at (or taps, or tabs to) opens wide in navy with its
 * description and link; the others narrow to their name and number. Below the large breakpoint
 * they stack and open like an accordion.
 */
export function DeliverPanels({ items }: { items: DeliverItem[] }) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hoverOpens = () => matchMedia("(hover: hover) and (min-width: 1024px)").matches;

  return (
    <div className="deliver-panels">
      {items.map((item, index) => {
        const open = index === active;
        const number = String(index + 1).padStart(2, "0");
        return (
          <article
            key={item.title}
            data-active={open ? "" : undefined}
            onMouseEnter={() => {
              if (!hoverOpens()) return;
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setActive(index), 110);
            }}
            onMouseLeave={() => clearTimeout(timer.current)}
            onClick={() => setActive(index)}
            className={cn(
              "deliver-panel relative flex flex-col gap-4 overflow-hidden rounded-feature border p-6 lg:p-7",
              open
                ? "theme-on-brand border-brand bg-brand text-on-brand"
                : "cursor-pointer border-border-subtle/70 bg-surface text-foreground hover:border-gold",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              {item.icon ? (
                <span
                  className={cn(
                    "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control",
                    open ? "bg-on-brand/10 text-gold-on-brand ring-1 ring-on-brand/15" : "icon-tile",
                  )}
                >
                  {item.icon}
                </span>
              ) : (
                <span />
              )}
              <span
                className={cn("label-caps pt-1 tabular-nums", open ? "text-gold-on-brand" : "text-foreground-muted")}
              >
                {number}
              </span>
            </div>
            <h3 className="heading-plain text-h3 font-medium leading-tight">
              <button type="button" aria-expanded={open} onClick={() => setActive(index)} className="text-left">
                {item.title}
              </button>
            </h3>
            <div className="deliver-panel-wrap">
              <div className="min-w-0 overflow-hidden">
                <div className="deliver-panel-text max-w-[52ch]">
                  {item.body ? <p className="text-[0.95rem] leading-relaxed text-on-brand/85">{item.body}</p> : null}
                  {item.href ? (
                    <Link
                      href={item.href}
                      tabIndex={open ? undefined : -1}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-on-brand hover:underline"
                    >
                      Read more <ArrowRight aria-hidden size={16} />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
            <span
              aria-hidden
              className="deliver-panel-num pointer-events-none absolute bottom-5 left-7 hidden font-display text-[4.2rem] font-medium leading-none text-border-subtle lg:block"
            >
              {number}
            </span>
          </article>
        );
      })}
    </div>
  );
}
