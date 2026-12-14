"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Pillar, Region, SectorSlug, WorkCard } from "@/content/our-work";

type Option<T extends string> = { id: T; name: string };

const PARAMS = { sector: "industry", pillar: "service", region: "region" } as const;

/**
 * The finder on Our work: industry, service pillar and region, plus a client search. Results
 * change in place. The filters are kept in the address (?industry=…&service=…&region=…) so a
 * sector page or a service page can link straight to its own stories.
 *
 * Full stories link to their page; short entries open in place and have no page.
 */
export function WorkFinder({
  cards,
  sectors,
  pillars,
  regions,
  copy,
}: {
  cards: (WorkCard & { sectorName: string; pillarName: string; regionNames: string })[];
  sectors: Option<SectorSlug>[];
  pillars: Option<Pillar>[];
  regions: Option<Region>[];
  copy: { search: string; empty: string; clear: string; shortNote: string };
}) {
  const [sector, setSector] = useState<SectorSlug | "">("");
  const [pillar, setPillar] = useState<Pillar | "">("");
  const [region, setRegion] = useState<Region | "">("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  // read filters from the address once, after hydration
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get(PARAMS.sector);
    const p = q.get(PARAMS.pillar);
    const r = q.get(PARAMS.region);
    if (s && sectors.some((o) => o.id === s)) setSector(s as SectorSlug);
    if (p && pillars.some((o) => o.id === p)) setPillar(p as Pillar);
    if (r && regions.some((o) => o.id === r)) setRegion(r as Region);
  }, [sectors, pillars, regions]);

  // write them back without adding history entries
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const set = (k: string, v: string) => (v ? q.set(k, v) : q.delete(k));
    set(PARAMS.sector, sector);
    set(PARAMS.pillar, pillar);
    set(PARAMS.region, region);
    const s = q.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  }, [sector, pillar, region]);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return cards.filter(
      (c) =>
        (!sector || c.sector === sector) &&
        (!pillar || c.pillar === pillar) &&
        (!region || c.regions.includes(region)) &&
        (!needle || c.client.toLowerCase().includes(needle)),
    );
  }, [cards, sector, pillar, region, query]);

  const filtered = Boolean(sector || pillar || region || query);

  return (
    <div className="ow-finder">
      <div className="ow-filters" role="search">
        <div className="ow-pillars" role="group" aria-label="Service">
          {pillars.map((p) => (
            <button
              key={p.id}
              type="button"
              className="ow-chip"
              aria-pressed={pillar === p.id}
              onClick={() => setPillar((v) => (v === p.id ? "" : p.id))}
            >
              {p.name}
            </button>
          ))}
        </div>
        <label className="ow-select">
          <span className="ow-select__label">Industry</span>
          <select value={sector} onChange={(e) => setSector(e.target.value as SectorSlug | "")}>
            <option value="">All industries</option>
            {sectors.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="ow-select">
          <span className="ow-select__label">Region</span>
          <select value={region} onChange={(e) => setRegion(e.target.value as Region | "")}>
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <label className="ow-search">
          <span className="sr-only">{copy.search}</span>
          <input
            type="search"
            value={query}
            placeholder={copy.search}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="ow-count" aria-live="polite">
        <span>
          {shown.length === cards.length ? `${cards.length} clients` : `${shown.length} of ${cards.length} clients`}
        </span>
        {filtered ? (
          <button
            type="button"
            className="ow-clear"
            onClick={() => {
              setSector("");
              setPillar("");
              setRegion("");
              setQuery("");
            }}
          >
            {copy.clear}
          </button>
        ) : null}
      </div>

      {shown.length ? (
        <ul className="ow-grid">
          {shown.map((c, n) => {
            const meta = (
              <span className="ow-card__meta">
                {c.sectorName} · {c.regionNames}
              </span>
            );
            if (c.href)
              return (
                <li key={c.key} style={{ "--i": Math.min(n, 8) } as CSSProperties}>
                  <Link href={c.href} className="ow-card ow-card--story">
                    {meta}
                    <span className="ow-card__client">{c.client}</span>
                    <span className="ow-card__what">
                      {c.pillarName}
                      {c.account ? " · Account story" : ""}
                    </span>
                    <span className="ow-card__line">{c.line}</span>
                    <span className="sv-arrow" aria-hidden>
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      >
                        <path d="M4 10h12M11 5l5 5-5 5" />
                      </svg>
                    </span>
                  </Link>
                </li>
              );
            const isOpen = open === c.key;
            const id = `ow-${c.key.replace(/[^a-z0-9]+/gi, "-")}`;
            return (
              <li key={c.key} style={{ "--i": Math.min(n, 8) } as CSSProperties}>
                <div className="ow-card ow-card--short" data-open={isOpen ? "true" : undefined}>
                  {meta}
                  <span className="ow-card__client">{c.client}</span>
                  <span className="ow-card__what">{c.what}</span>
                  <p id={id} className="ow-card__line" hidden={!isOpen}>
                    {c.line}
                  </p>
                  <button
                    type="button"
                    className="ow-card__toggle"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : c.key)}
                  >
                    {isOpen ? "Less" : "What we did"}
                    <span aria-hidden className="ow-card__plus" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="ow-empty">{copy.empty}</p>
      )}
    </div>
  );
}
