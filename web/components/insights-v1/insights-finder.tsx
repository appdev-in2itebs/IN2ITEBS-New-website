"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import type { InsightListItem, Pillar } from "@/content/insights-v1";
import { InsightRow } from "./insight-row";

const PARAM = "pillar";

/**
 * The pillar filter and the list under it. Filtering happens in place; the choice is kept in the
 * address (?pillar=advisory) without adding history entries, so a pillar page can link straight to
 * its own pieces. A pillar with nothing published yet says so rather than showing an empty list.
 */
export function InsightsFinder({
  items,
  pillars,
  counts,
}: {
  items: InsightListItem[];
  pillars: { id: Pillar; name: string; href: string }[];
  counts: Record<Pillar | "all", number>;
}) {
  const [pillar, setPillarState] = useState<Pillar | "">("");
  // rows rise in only when the visitor changes the filter, never on arrival
  const [changed, setChanged] = useState(false);
  const setPillar = (next: Pillar | "" | ((v: Pillar | "") => Pillar | "")) => {
    setChanged(true);
    setPillarState(next);
  };

  // read the filter from the address before the first paint, so a linked ?pillar= never flashes "All"
  useLayoutEffect(() => {
    const p = new URLSearchParams(window.location.search).get(PARAM);
    if (p && pillars.some((o) => o.id === p)) setPillarState(p as Pillar);
  }, [pillars]);

  // write it back without adding a history entry
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (pillar) q.set(PARAM, pillar);
    else q.delete(PARAM);
    const s = q.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  }, [pillar]);

  const shown = useMemo(() => (pillar ? items.filter((i) => i.pillar === pillar) : items), [items, pillar]);
  const current = pillars.find((p) => p.id === pillar);

  return (
    <div className="iv-finder">
      <div className="iv-filter" role="group" aria-label="Filter by service pillar">
        <button type="button" className="iv-chip" aria-pressed={!pillar} onClick={() => setPillar("")}>
          All <span className="iv-chip__n">{counts.all}</span>
        </button>
        {pillars.map((p) => (
          <button
            key={p.id}
            type="button"
            className="iv-chip"
            aria-pressed={pillar === p.id}
            onClick={() => setPillar((v) => (v === p.id ? "" : p.id))}
          >
            {p.name} <span className="iv-chip__n">{counts[p.id]}</span>
          </button>
        ))}
      </div>

      <p className="iv-count" aria-live="polite">
        {current
          ? `${shown.length} ${shown.length === 1 ? "piece" : "pieces"} in ${current.name}`
          : `${items.length} ${items.length === 1 ? "piece" : "pieces"}`}
      </p>

      {shown.length ? (
        // keyed on the filter so the rows rise in again when it changes
        <ul className="iv-rows" key={pillar || "all"} data-animate={changed ? "" : undefined}>
          {shown.map((item, n) => (
            <InsightRow key={item.slug} item={item} index={n} headingLevel={3} />
          ))}
        </ul>
      ) : current ? (
        <div className="iv-empty" data-animate={changed ? "" : undefined}>
          <p className="iv-empty__line">Nothing published under {current.name} yet.</p>
          <p className="iv-empty__body">Until there is, the {current.name} page sets out the work we do.</p>
          <div className="iv-empty__actions">
            <Link href={current.href} className="iv-link">
              {current.name} services
            </Link>
            <button type="button" className="iv-link" onClick={() => setPillar("")}>
              Show all insights
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
