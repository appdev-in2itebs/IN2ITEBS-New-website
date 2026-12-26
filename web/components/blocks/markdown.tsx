import Link from "next/link";
import type { ReactNode } from "react";
import { safeHref } from "@/lib/builder/blocks";

/**
 * The small text format of the Rich text block: "## " sub-headings, "- " bullet lists, blank lines
 * between paragraphs, **bold**, *italic* and [links](/path/). Turned into React elements, never
 * into HTML strings, so nothing an editor types can run as code.
 */
export function Markdown({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  const out: ReactNode[] = [];
  blocks.forEach((block, i) => {
    const lines = block.split("\n").filter((l) => l.trim());
    if (!lines.length) return;
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      out.push(
        <ul key={i}>
          {lines.map((l, j) => (
            <li key={j}>{inline(l.replace(/^\s*[-*]\s+/, ""))}</li>
          ))}
        </ul>,
      );
      return;
    }
    const h = lines[0].match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      const Tag = h[1].length === 2 ? "h3" : "h4";
      out.push(
        <Tag key={`${i}h`} className={Tag === "h3" ? "sv-h3" : undefined}>
          {inline(h[2])}
        </Tag>,
      );
      if (lines.length > 1) out.push(paragraph(`${i}p`, lines.slice(1)));
      return;
    }
    out.push(paragraph(i, lines));
  });
  return <>{out}</>;
}

function paragraph(key: string | number, lines: string[]) {
  return (
    <p key={key}>
      {lines.map((l, j) => (
        <span key={j}>
          {j ? <br /> : null}
          {inline(l)}
        </span>
      ))}
    </p>
  );
}

/** **bold**, *italic* and [text](link), in any order; anything else stays as typed. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={m.index}>{m[2]}</em>);
    else {
      const href = safeHref(m[4]);
      out.push(
        href ? (
          <Link key={m.index} href={href} className="bk-link">
            {m[3]}
          </Link>
        ) : (
          m[3]
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
