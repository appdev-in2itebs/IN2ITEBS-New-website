"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { SectorSlug } from "@/content/our-work";

type WallName = { client: string; sector: SectorSlug | null; href?: string };

/**
 * Every named client in Our work, set in type on the navy hero (no logos, no photographs: owner,
 * 14 Dec 2026). Names with a story of their own are links and stand brighter. Pointing at an
 * industry below the wall lights that industry's clients; the names rise in as the page opens.
 */
export function NameWall({
  names,
  sectors,
  label,
}: {
  names: WallName[];
  sectors: { id: SectorSlug; name: string }[];
  label: string;
}) {
  const [active, setActive] = useState<SectorSlug | null>(null);
  const used = sectors.filter((s) => names.some((n) => n.sector === s.id));

  return (
    <div className="ow-wall" data-active={active ?? undefined}>
      <p className="ow-wall__label">{label}</p>
      <ul className="ow-wall__names">
        {names.map((n, k) => (
          <li
            key={n.client}
            className="ow-wall__item"
            data-sector={n.sector ?? "other"}
            data-lit={active && n.sector === active ? "true" : undefined}
            style={{ "--i": Math.min(k, 60) } as CSSProperties}
          >
            {n.href ? (
              <Link href={n.href} className="ow-wall__name ow-wall__name--story">
                {n.client}
              </Link>
            ) : (
              <span className="ow-wall__name">{n.client}</span>
            )}
          </li>
        ))}
      </ul>
      <ul className="ow-wall__legend" aria-label="Light the clients in one industry">
        {used.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className="ow-wall__sector"
              aria-pressed={active === s.id}
              onMouseEnter={() => setActive(s.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(s.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === s.id ? null : s.id))}
            >
              {s.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
