"use client";

import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import type { Pillar, Region, SectorSlug } from "@/content/our-work";
import { FilterSelect } from "./filter-select";
import { StoryRow, type StoryRowItem } from "./story-rows";

type Option<T extends string> = { id: T; name: string };

export type FinderItem = StoryRowItem & { sector: SectorSlug | null; pillar: Pillar; regions: Region[] };

const PARAMS = { sector: "industry", pillar: "service", region: "region" } as const;
/** Rows shown before "Show all", when no filter is set. */
const FIRST = 10;

/**
 * The list on Our work, filtered in place by service (the three practices), industry and region,
 * plus a client search. The filters live in the address (?service=…&industry=…&region=…) without
 * adding history entries, so an industry or service page can link straight to its own stories.
 * Rows rise in only after the visitor changes something, never on arrival (as on Insights).
 */
export function WorkFinder({
  items,
  sectors,
  pillars,
  regions,
  copy,
}: {
  items: FinderItem[];
  sectors: Option<SectorSlug>[];
  pillars: Option<Pillar>[];
  regions: Option<Region>[];
  copy: {
    search: string;
    allIndustries: string;
    allRegions: string;
    empty: string;
    clear: string;
    moreLabel: string;
  };
}) {
  const [sector, setSector] = useState<SectorSlug | "">("");
  const [pillar, setPillar] = useState<Pillar | "">("");
  const [region, setRegion] = useState<Region | "">("");
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const [changed, setChanged] = useState(false);
  const touch = () => setChanged(true);

  // read the filters from the address before the first paint, so a linked filter never flashes the full list
  useLayoutEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get(PARAMS.sector);
    const p = q.get(PARAMS.pillar);
    const r = q.get(PARAMS.region);
    if (s && sectors.some((o) => o.id === s)) setSector(s as SectorSlug);
    if (p && pillars.some((o) => o.id === p)) setPillar(p as Pillar);
    if (r && regions.some((o) => o.id === r)) setRegion(r as Region);
  }, [sectors, pillars, regions]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const set = (k: string, v: string) => (v ? q.set(k, v) : q.delete(k));
    set(PARAMS.sector, sector);
    set(PARAMS.pillar, pillar);
    set(PARAMS.region, region);
    const s = q.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  }, [sector, pillar, region]);

  const needle = query.trim().toLowerCase();
  const filtered = Boolean(sector || pillar || region || needle);
  const matches = useMemo(
    () =>
      items.filter(
        (c) =>
          (!sector || c.sector === sector) &&
          (!pillar || c.pillar === pillar) &&
          (!region || c.regions.includes(region)) &&
          (!needle || c.client.toLowerCase().includes(needle)),
      ),
    [items, sector, pillar, region, needle],
  );
  const counts = useMemo(() => {
    const base = items.filter(
      (c) =>
        (!sector || c.sector === sector) &&
        (!region || c.regions.includes(region)) &&
        (!needle || c.client.toLowerCase().includes(needle)),
    );
    return {
      all: base.length,
      ...Object.fromEntries(pillars.map((p) => [p.id, base.filter((c) => c.pillar === p.id).length])),
    } as Record<Pillar | "all", number>;
  }, [items, pillars, sector, region, needle]);
  // what each industry and each region would show, given the other filters
  const sectorBase = useMemo(
    () =>
      items.filter(
        (c) =>
          (!pillar || c.pillar === pillar) &&
          (!region || c.regions.includes(region)) &&
          (!needle || c.client.toLowerCase().includes(needle)),
      ),
    [items, pillar, region, needle],
  );
  const regionBase = useMemo(
    () =>
      items.filter(
        (c) =>
          (!pillar || c.pillar === pillar) &&
          (!sector || c.sector === sector) &&
          (!needle || c.client.toLowerCase().includes(needle)),
      ),
    [items, pillar, sector, needle],
  );
  const sectorOptions = sectors.map((s) => ({ ...s, count: sectorBase.filter((c) => c.sector === s.id).length }));
  const regionOptions = regions.map((r) => ({
    ...r,
    count: regionBase.filter((c) => c.regions.includes(r.id)).length,
  }));

  const shown = filtered || all ? matches : matches.slice(0, FIRST);
  const clear = () => {
    touch();
    setSector("");
    setPillar("");
    setRegion("");
    setQuery("");
  };
  const listKey = [sector, pillar, region, needle].join("|");

  return (
    <div className="iv-finder ow-finder">
      <div className="iv-filter" role="group" aria-label="Filter by service">
        <button
          type="button"
          className="iv-chip"
          aria-pressed={!pillar}
          onClick={() => {
            touch();
            setPillar("");
          }}
        >
          All <span className="iv-chip__n">{counts.all}</span>
        </button>
        {pillars.map((p) => (
          <button
            key={p.id}
            type="button"
            className="iv-chip"
            aria-pressed={pillar === p.id}
            onClick={() => {
              touch();
              setPillar((v) => (v === p.id ? "" : p.id));
            }}
          >
            {p.name} <span className="iv-chip__n">{counts[p.id]}</span>
          </button>
        ))}
      </div>

      <div className="ow-fields">
        <FilterSelect
          label="Industry"
          allLabel={copy.allIndustries}
          allCount={sectorBase.length}
          value={sector}
          options={sectorOptions}
          onChange={(v) => {
            touch();
            setSector(v);
          }}
        />
        <FilterSelect
          label="Region"
          allLabel={copy.allRegions}
          allCount={regionBase.length}
          value={region}
          options={regionOptions}
          onChange={(v) => {
            touch();
            setRegion(v);
          }}
        />
        <label className="ow-field ow-field--search">
          <span className="sr-only">{copy.search}</span>
          <input
            type="search"
            value={query}
            placeholder={copy.search}
            autoComplete="off"
            onChange={(e) => {
              touch();
              setQuery(e.target.value);
            }}
          />
        </label>
      </div>

      <p className="iv-count" aria-live="polite">
        {matches.length} {matches.length === 1 ? "client" : "clients"}
        {filtered ? (
          <button type="button" className="ow-clear" onClick={clear}>
            {copy.clear}
          </button>
        ) : null}
      </p>

      {shown.length ? (
        <ul className="iv-rows ow-rows" key={listKey} data-animate={changed ? "" : undefined}>
          {shown.map((item, n) => (
            <StoryRow key={item.key} item={item} index={n} fresh={all && !filtered && n >= FIRST} />
          ))}
        </ul>
      ) : (
        <div className="iv-empty" data-animate={changed ? "" : undefined}>
          <p className="iv-empty__line">{copy.empty}</p>
          <div className="iv-empty__actions">
            <button type="button" className="iv-link" onClick={clear}>
              {copy.clear}
            </button>
          </div>
        </div>
      )}

      {!filtered && !all && matches.length > FIRST ? (
        <p className="ow-more">
          <button type="button" className="ow-more__btn" onClick={() => setAll(true)}>
            {copy.moreLabel}
          </button>
        </p>
      ) : null}
    </div>
  );
}
