import type { CSSProperties } from "react";
import Link from "next/link";
import type { Brief } from "@/lib/brief";
import { planSheet } from "@/content/plan-v1";

/**
 * The paper brief: a navy head with the company and the date, then one row per answer. Empty rows
 * show a faint rule; a row that fills writes in once from the left (plan-v1.css). Used live beside
 * the questions and, as a still example, in the hero.
 */
export function BriefSheet({
  brief,
  company,
  note,
  document,
  date,
  example = false,
  links = true,
}: {
  brief: Brief;
  company?: string;
  note?: string;
  document?: string;
  /** Pre-formatted, so the server and the browser print the same text. */
  date: string;
  example?: boolean;
  links?: boolean;
}) {
  const rows: { key: string; label: string; value: React.ReactNode; filled: boolean; optional?: boolean }[] = [
    {
      key: "change",
      label: planSheet.rows.change,
      filled: brief.change.length > 0,
      value: (
        <ul className="pn-sheet__list">
          {brief.change.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
    { key: "driver", label: planSheet.rows.driver, filled: !!brief.driver, value: brief.driver },
    { key: "start", label: planSheet.rows.start, filled: !!brief.start, value: brief.start },
    {
      key: "region",
      label: planSheet.rows.region,
      filled: !!brief.region,
      value: brief.industry ? `${brief.region}${brief.region ? " · " : ""}${brief.industry}` : brief.region,
    },
    {
      key: "practices",
      label: planSheet.rows.practices,
      filled: brief.practices.length > 0,
      value: (
        <span className="pn-sheet__chips">
          {brief.practices.map((p) => (
            <span key={p.id} className="pn-sheet__chip" data-pillar={p.id}>
              {p.label}
            </span>
          ))}
        </span>
      ),
    },
    {
      key: "starts",
      label: planSheet.rows.starts,
      filled: brief.starts.length > 0,
      value: (
        <ul className="pn-sheet__list">
          {brief.starts.map((s) => (
            <li key={s.href}>
              {links ? (
                <Link href={s.href} className="pn-sheet__link">
                  {s.label}
                </Link>
              ) : (
                s.label
              )}
            </li>
          ))}
        </ul>
      ),
    },
    {
      key: "tracks",
      label: planSheet.rows.tracks,
      filled: brief.tracks.length > 0,
      optional: true,
      value: (
        <ul className="pn-sheet__list">
          {brief.tracks.map((t) => (
            <li key={t.id}>
              {links ? (
                <Link href={t.href} className="pn-sheet__link">
                  {t.label}
                </Link>
              ) : (
                t.label
              )}{" "}
              <span className="pn-sheet__term">{t.term}</span>
            </li>
          ))}
        </ul>
      ),
    },
    { key: "document", label: planSheet.rows.document, filled: !!document, optional: true, value: document },
    { key: "note", label: planSheet.rows.note, filled: !!note, optional: true, value: note },
  ];

  // a row writes in again when its answer changes: its value remounts under a new key
  const sig: Record<string, string> = {
    change: brief.change.join("|"),
    practices: brief.practices.map((p) => p.id).join("|"),
    starts: brief.starts.map((x) => x.href).join("|"),
    tracks: brief.tracks.map((t) => t.id).join("|"),
  };

  return (
    <div className={example ? "pn-sheet pn-sheet--example" : "pn-sheet"}>
      <div className="pn-sheet__head">
        <span className="pn-sheet__brand">In2IT EBS</span>
        <span className="pn-sheet__date">{date}</span>
        <p className="pn-sheet__title">{planSheet.title}</p>
        <p className="pn-sheet__company" data-empty={company ? undefined : "true"}>
          {company || planSheet.companyEmpty}
        </p>
      </div>
      <dl className="pn-sheet__rows">
        {rows
          .filter((r) => r.filled || !r.optional)
          .map((r, i) => (
            <div
              key={r.key}
              className="pn-sheet__row"
              data-filled={r.filled ? "true" : undefined}
              style={{ "--i": i } as CSSProperties}
            >
              <dt>{r.label}</dt>
              <dd>
                {r.filled ? (
                  <span key={sig[r.key] ?? String(r.value)} className="pn-sheet__value">
                    {r.value}
                  </span>
                ) : (
                  <span className="pn-sheet__empty">
                    <span className="sr-only">{planSheet.empty}</span>
                  </span>
                )}
              </dd>
            </div>
          ))}
      </dl>
    </div>
  );
}
