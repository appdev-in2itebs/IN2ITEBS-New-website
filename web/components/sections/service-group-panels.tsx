"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIconTile } from "@/components/sections/service-icon";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/content/types";
import type { serviceGroups } from "@/content/legacy-services";

type Group = (typeof serviceGroups)[number];

/** A group's services, children folded in under their parent so every link is one row. */
function flatten(items: NavItem[], depth = 0): { item: NavItem; depth: number }[] {
  return items.flatMap((item) => [{ item, depth }, ...(item.children ? flatten(item.children, depth + 1) : [])]);
}

/**
 * The Services index's three groups as expanding panels (owner's pick, 1 December 2026, option A
 * of the section review).
 *
 * The three equal boxes it replaces left Advisory and Digital, Data & AI half empty beside
 * Enterprise Platforms' eleven services, and the services never looked clickable. Now the panel
 * the reader points at (or clicks, or reaches from the sticky navigation's anchor) opens wide in
 * navy and its services fade in one after another; the other two narrow to their name and how many
 * services they hold. Below the large breakpoint they stack and open like an accordion.
 *
 * Each panel keeps the group's slug as its id, which is what the sticky navigation links to.
 */
export function ServiceGroupPanels({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState(0);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    // Arriving on /services/#advisory, or clicking that anchor, opens the panel it names.
    const fromHash = () => {
      const index = groups.findIndex((group) => `#${group.slug}` === window.location.hash);
      if (index >= 0) setActive(index);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  const hoverOpens = () =>
    typeof window !== "undefined" && matchMedia("(hover: hover) and (min-width: 1024px)").matches;

  return (
    <div className="group-panels">
      {groups.map((group, index) => {
        const open = index === active;
        const rows = flatten(group.items);
        const panelId = `${group.slug}-services`;
        return (
          <article
            key={group.slug}
            id={group.slug}
            data-active={open ? "" : undefined}
            onMouseEnter={() => {
              if (!hoverOpens()) return;
              clearTimeout(hoverTimer.current);
              hoverTimer.current = setTimeout(() => setActive(index), 110);
            }}
            onMouseLeave={() => clearTimeout(hoverTimer.current)}
            onClick={() => setActive(index)}
            className={cn(
              "group-panel relative scroll-mt-32 overflow-hidden rounded-feature border",
              open
                ? "border-brand bg-brand text-on-brand"
                : "cursor-pointer border-border-subtle/70 bg-surface text-foreground hover:border-gold",
            )}
          >
            <div aria-hidden className="group-panel-glow pointer-events-none absolute inset-0" />
            <div className="relative flex items-start gap-4 p-6 lg:p-7">
              <ServiceIconTile
                icon={group.icon}
                className={cn(open && "border-on-brand/25 bg-on-brand/[0.07] text-gold-soft")}
              />
              <div className="min-w-0">
                <h2 className="heading-plain text-h3 font-medium">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setActive(index)}
                    className="text-left"
                  >
                    {group.name}
                  </button>
                </h2>
                <p
                  className={cn("mt-1 text-xs font-semibold tracking-[0.04em]", open ? "text-gold-soft" : "text-gold")}
                >
                  {rows.length} services
                </p>
              </div>
            </div>

            {/* The closed panels show their size, so the narrow column is not an empty box. */}
            <p aria-hidden className="group-panel-big pointer-events-none absolute bottom-5 left-7 hidden lg:block">
              <span className="block font-display text-[5.5rem] font-medium leading-none text-border-subtle">
                {rows.length}
              </span>
              <span className="label-caps mt-1 block text-foreground-muted">services</span>
            </p>

            <div id={panelId} className="group-panel-wrap relative">
              <div className="min-w-0 overflow-hidden">
                <div className="max-w-[45rem] px-6 pb-7 lg:pl-[5.25rem] lg:pr-7">
                  <p className="group-panel-intro max-w-[52ch] text-sm leading-relaxed text-on-brand/80">
                    {group.blurb}
                  </p>
                  <ul className="group-panel-list mt-5 gap-x-7 sm:columns-2">
                    {rows.map(({ item, depth }, i) => (
                      <li
                        key={`${item.label}-${i}`}
                        style={{ "--i": i } as CSSProperties}
                        className="break-inside-avoid"
                      >
                        <Link
                          href={item.href}
                          tabIndex={open ? undefined : -1}
                          className={cn(
                            "group/link flex min-h-10 items-center justify-between gap-3 border-b border-on-brand/10 py-2 text-[0.92rem] text-on-brand/90 transition-[color,padding] duration-300 hover:pl-1.5 hover:text-gold-soft",
                            depth > 0 && "pl-4 text-on-brand/75",
                          )}
                        >
                          {item.label}
                          <ArrowRight
                            aria-hidden
                            size={15}
                            className="shrink-0 -translate-x-1.5 opacity-0 transition-[opacity,transform] duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={group.href}
                    tabIndex={open ? undefined : -1}
                    className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-soft hover:underline"
                  >
                    All of {group.name} <ArrowRight aria-hidden size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
