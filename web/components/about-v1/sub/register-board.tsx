"use client";

import { useState } from "react";

type Status = "delivered" | "partner" | "building" | "ahead";
type Row = { area: string; capability: string; status: Status; note: string };

/**
 * The capability register, filterable by status (v1, December 2026). The page's HTML carries
 * every line (the filter starts on All), so the register reads in full without script and to
 * every crawler; the buttons only narrow what is shown. A polite live region says how many lines
 * are showing after each change.
 */
export function RegisterBoard({
  rows,
  order,
  labels,
  allLabel,
  groupLabel,
}: {
  rows: Row[];
  order: Status[];
  labels: Record<Status, string>;
  allLabel: string;
  groupLabel: string;
}) {
  const [filter, setFilter] = useState<Status | "all">("all");
  const shown = filter === "all" ? rows : rows.filter((r) => r.status === filter);
  const areas = [...new Set(rows.map((r) => r.area))];
  const options: { key: Status | "all"; label: string; count: number }[] = [
    { key: "all", label: allLabel, count: rows.length },
    ...order.map((s) => ({ key: s, label: labels[s], count: rows.filter((r) => r.status === s).length })),
  ];

  return (
    <div className="as-board-reg">
      <div role="group" aria-label={groupLabel} className="as-filters">
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={filter === o.key}
            className="as-filter"
            data-status={o.key}
            onClick={() => setFilter(o.key)}
          >
            {o.key !== "all" ? <span className={`as-sglyph as-sglyph--${o.key}`} aria-hidden /> : null}
            {o.label}
            <span className="as-filter__count">{o.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filter === "all"
          ? `Showing all ${rows.length} capabilities.`
          : `Showing ${shown.length} of ${rows.length}: ${labels[filter]}.`}
      </p>
      {areas.map((area) => {
        const lines = shown.filter((r) => r.area === area);
        if (!lines.length) return null;
        return (
          <section key={area} className="as-area" aria-label={area}>
            <h3 className="as-area__name">{area}</h3>
            <ul className="as-caps">
              {lines.map((r) => (
                <li key={r.capability} className="as-cap" data-status={r.status}>
                  <span className={`as-sglyph as-sglyph--${r.status}`} aria-hidden />
                  <span className="as-cap__name">{r.capability}</span>
                  <span className={`as-pill as-pill--${r.status}`}>{labels[r.status]}</span>
                  <p className="as-cap__note">{r.note}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
