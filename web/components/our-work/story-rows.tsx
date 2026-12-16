import type { CSSProperties } from "react";
import Link from "next/link";

export type StoryRowItem = {
  key: string;
  client: string;
  line: string;
  /** Industry, service and place, shown beside the title (never stacked above it as a label). */
  meta: string[];
  /** Full stories link to their page; short notes have none. */
  href?: string;
};

const arrow = (
  <span className="sv-arrow iv-row__arrow" aria-hidden>
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  </span>
);

/**
 * One client row, in the same editorial list as Insights (components/insights-v1/insights-v1.css):
 * client and one line of what we did, with industry, service and place in the side column. A full
 * story is a link with the arrow; a short note is plain text. No hooks, so the client finder can
 * render it too.
 */
export function StoryRow({ item, index = 0, fresh = false }: { item: StoryRowItem; index?: number; fresh?: boolean }) {
  const body = (
    <>
      <span className="iv-row__main">
        <h3 className="iv-row__title">{item.client}</h3>
        <span className="iv-row__stand">{item.line}</span>
      </span>
      <span className="iv-row__by">
        {item.meta.map((m, k) => (
          <span key={m} className={k === 0 ? "iv-row__format" : undefined}>
            {m}
          </span>
        ))}
      </span>
    </>
  );
  return (
    // a row added by "Show all" rises in on its own; the rows already on screen stay still
    <li
      className="iv-rows__item"
      data-fresh={fresh ? "" : undefined}
      style={{ "--i": fresh ? Math.min(index - 10, 8) : Math.min(index, 8) } as CSSProperties}
    >
      {item.href ? (
        <Link href={item.href} className="iv-row ow-row">
          {body}
          {arrow}
        </Link>
      ) : (
        <div className="iv-row ow-row ow-row--note">{body}</div>
      )}
    </li>
  );
}

export function StoryRows({ items }: { items: StoryRowItem[] }) {
  return (
    <ul className="iv-rows ow-rows">
      {items.map((item, n) => (
        <StoryRow key={item.key} item={item} index={n} />
      ))}
    </ul>
  );
}
