"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { RoleRow } from "./role-row";
import type { Role } from "./types";

const ALL = "";

/**
 * The open roles, as editorial rows: title first, then where and how senior, then when it was
 * published. A row of place filters appears once the roles span more than one place, and a
 * search box once there are enough roles to need one. Everything is rendered on the server
 * first, so the list is complete without script.
 */
export function RolesList({ roles }: { roles: Role[] }) {
  const [place, setPlace] = useState(ALL);
  const [q, setQ] = useState("");

  const places = useMemo(() => {
    const count = new Map<string, number>();
    for (const r of roles) for (const p of new Set(r.places)) count.set(p, (count.get(p) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [roles]);

  const words = q.trim().toLowerCase();
  const shown = roles.filter(
    (r) =>
      (!place || r.places.includes(place)) &&
      (!words || `${r.title} ${r.department} ${r.location}`.toLowerCase().includes(words)),
  );
  const searchable = roles.length > 8;
  const reset = () => {
    setPlace(ALL);
    setQ("");
  };

  return (
    <div className="cr-roles">
      {places.length > 1 || searchable ? (
        <div className="cr-filters">
          {places.length > 1 ? (
            <div className="cr-chips" role="group" aria-label="Filter roles by location">
              <Chip label="All locations" count={roles.length} on={!place} onClick={() => setPlace(ALL)} />
              {places.map(([name, count]) => (
                <Chip key={name} label={name} count={count} on={place === name} onClick={() => setPlace(name)} />
              ))}
            </div>
          ) : null}
          {searchable ? (
            <label className="cr-search">
              <span className="sr-only">Search roles</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <circle cx="9" cy="9" r="5.5" />
                <path d="m13.2 13.2 3.3 3.3" strokeLinecap="round" />
              </svg>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by role or skill" />
            </label>
          ) : null}
        </div>
      ) : null}

      {/* the chips carry the counts; this line shows once a filter narrows the list */}
      <p className={shown.length === roles.length ? "sr-only" : "cr-count"} aria-live="polite">
        {shown.length === roles.length
          ? `${roles.length} open ${roles.length === 1 ? "role" : "roles"}`
          : `${shown.length} of ${roles.length} open roles`}
      </p>

      {shown.length ? (
        <ul className="cr-list">
          {shown.map((role, n) => (
            <li key={role.id} style={{ "--i": Math.min(n, 6) } as CSSProperties}>
              <RoleRow role={role} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="cr-nomatch">
          <p>No roles match.</p>
          <button type="button" className="av-u" onClick={reset}>
            Show all roles
          </button>
        </div>
      )}
    </div>
  );
}

function Chip({ label, count, on, onClick }: { label: string; count: number; on: boolean; onClick: () => void }) {
  return (
    <button type="button" className="cr-chip" aria-pressed={on} onClick={onClick}>
      {label}
      <span className="cr-chip__n">{count}</span>
    </button>
  );
}
