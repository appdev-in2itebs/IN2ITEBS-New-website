import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { PackageScope } from "@/components/sections/package-scope";
import type { InsightBlock } from "@/content/insight-bodies";

/**
 * The blocks of an article body. Figures render an image only when the piece carries one of its
 * own (the white paper's two diagrams); the listing, the cards and the article header stay
 * typographic.
 */

/** Inline **bold**, as the source document sets it. Everything else is plain text. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((part, n) => (n % 2 ? <strong key={n}>{part}</strong> : <Fragment key={n}>{part}</Fragment>))}</>;
}

/**
 * A bold lead-in: older bodies mark some paragraphs `strong` because they open with a short claim
 * ("Position management or job-based.") followed by the reasoning. Setting the whole paragraph in
 * bold makes a wall; setting only the opening sentence reads as intended.
 */
function LeadIn({ text }: { text: string }) {
  const m = text.match(/^(.+?[.?!])\s+(.*)$/s);
  if (!m) return <strong>{text}</strong>;
  return (
    <>
      <strong>{m[1]}</strong> {m[2]}
    </>
  );
}

function Body({ lead, text, strong }: { lead?: string; text: string; strong?: boolean }) {
  if (lead)
    return (
      <>
        <strong>{lead}</strong> <Rich text={text} />
      </>
    );
  return strong ? <LeadIn text={text} /> : <Rich text={text} />;
}

export function ArticleBlock({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "heading":
      return block.level === 3 ? (
        <h3 className="iv-prose__h3">{block.text}</h3>
      ) : (
        <h2 className="iv-prose__h2">{block.text}</h2>
      );
    case "listItem":
      return block.n ? (
        <p className="iv-prose__item iv-prose__item--num">
          <span aria-hidden className="iv-prose__n">
            {block.n}
          </span>
          <span className="sr-only">{block.n}. </span>
          <Body {...block} />
        </p>
      ) : (
        <p className="iv-prose__item">
          <Body {...block} />
        </p>
      );
    case "link":
      return (
        <p className="iv-prose__link">
          <Link href={block.href} className="iv-link">
            {block.text}
          </Link>
        </p>
      );
    case "scope":
      // Expanded from content/qpps.ts, so an article and the practice page cannot disagree.
      return <PackageScope packageName={block.package} />;
    case "image":
      // No pasted images in the v1 article template; a body that carries one keeps its text alternative.
      return block.alt ? <p className="iv-prose__note">{block.alt}</p> : null;
    case "figure":
      return (
        <figure className="iv-figure">
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(min-width: 1100px) 60rem, 100vw"
            className="iv-figure__img"
          />
          <figcaption className="iv-figure__cap">
            {block.label ? <span className="iv-figure__label">{block.label}</span> : null}
            {block.caption}
          </figcaption>
        </figure>
      );
    case "table":
      return (
        <div className="iv-table" role="region" aria-label={block.head.join(", ")} tabIndex={0}>
          <table data-cols={block.head.length}>
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={c}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <aside className="iv-callout">
          {block.title ? <p className="iv-callout__title">{block.title}</p> : null}
          {block.lead || block.text ? (
            <p className="iv-callout__text">
              {block.lead ? <strong>{block.lead}</strong> : null} {block.text ? <Rich text={block.text} /> : null}
            </p>
          ) : null}
          {block.items?.length ? (
            <ol className="iv-callout__list">
              {block.items.map((item) => (
                <li key={item.lead}>
                  <strong>{item.lead}</strong> <Rich text={item.text} />
                </li>
              ))}
            </ol>
          ) : null}
        </aside>
      );
    case "columns":
      return (
        <div className="iv-columns">
          {block.items.map((item) => (
            <div key={item.title} className="iv-columns__item">
              <p className="iv-columns__title">{item.title}</p>
              <p>
                <Rich text={item.text} />
              </p>
            </div>
          ))}
        </div>
      );
    case "note":
      return <p className="iv-prose__note">{block.text}</p>;
    default:
      return (
        <p>
          <Body {...block} />
        </p>
      );
  }
}
