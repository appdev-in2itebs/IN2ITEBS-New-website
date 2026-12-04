"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Sector = { slug: string; name: string };

/**
 * Industries, "The sectors where we go deep", as an index with a picture beside it (owner's pick,
 * 1 December 2026, round 3 of the section review).
 *
 * The nine identical pale cards it replaces gave a reader nothing to tell the sectors apart. Now
 * the sectors are a list, and the photograph on the right changes as the reader moves down it,
 * with a clear link to the sector under the picture. Every row is itself a link, so keyboard and
 * touch users go straight to the page. On narrow screens the picture sits above the list.
 */
export function SectorIndex({ sectors }: { sectors: Sector[] }) {
  const [active, setActive] = useState(0);
  const current = sectors[active];

  return (
    <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-stretch">
      <ul className="border-t border-border-subtle">
        {sectors.map((sector, i) => (
          <li key={sector.slug} style={{ "--i": i } as CSSProperties}>
            <Link
              href={`/industries/${sector.slug}/`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "group flex min-h-[3.25rem] items-center justify-between gap-3 border-b border-border-subtle font-display text-[1.15rem] font-medium leading-snug transition-[color,padding] duration-500 ease-out",
                i === active ? "pl-3.5 text-foreground" : "pl-1.5 text-foreground-muted hover:text-foreground",
              )}
            >
              {sector.name}
              <ArrowRight
                aria-hidden
                size={16}
                className={cn(
                  "mr-1.5 shrink-0 text-gold transition-[opacity,transform] duration-300",
                  i === active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                )}
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="relative order-first min-h-[16rem] overflow-hidden rounded-feature bg-brand lg:order-none lg:min-h-[24rem]">
        {sectors.map((sector, i) => (
          <Image
            key={sector.slug}
            src={`/hero/photos/industries-${sector.slug}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 40rem, 100vw"
            className={cn(
              "object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
              i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
            )}
          />
        ))}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/10 to-transparent" />
        <div className="absolute inset-x-6 bottom-6 grid gap-3 text-on-brand md:inset-x-8 md:bottom-7">
          <p key={current.slug} className="text-[clamp(1.4rem,2.4vw,2rem)] font-display font-medium leading-tight">
            {current.name}
          </p>
          <Link
            href={`/industries/${current.slug}/`}
            tabIndex={-1}
            className="inline-flex min-h-10 items-center gap-2 justify-self-start rounded-full bg-gold-soft px-4 text-sm font-semibold text-brand transition-colors hover:bg-on-brand"
          >
            See clients in this sector <ArrowRight aria-hidden size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
