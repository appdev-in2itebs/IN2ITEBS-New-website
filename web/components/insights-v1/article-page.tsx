import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, two } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { PackageScope } from "@/components/sections/package-scope";
import { relatedServices, relatedStories, toListItem } from "@/content/insights-v1";
import { pillarName, sectorName } from "@/content/our-work";
import type { InsightBlock } from "@/content/insight-bodies";
import type { Article } from "@/lib/cms/content";
import "@/components/services-v1/services-v1.css";
import "@/components/our-work/our-work.css";
import "@/components/insights-v1/insights-v1.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * A bold lead-in: the body marks some paragraphs `strong` because they open with a short claim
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

function Block({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="iv-prose__h2">{block.text}</h2>;
    case "listItem":
      return <p className="iv-prose__item">{block.text}</p>;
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
      // No images in the v1 article template; a body that carries one keeps its text alternative.
      return block.alt ? <p className="iv-prose__note">{block.alt}</p> : null;
    default:
      return <p>{block.strong ? <LeadIn text={block.text} /> : block.text}</p>;
  }
}

/**
 * One article (v1, December 2026). Navy text-only header with pillar, format, title, standfirst
 * and byline; the body set for reading at about 68 characters; the pillar's services; client
 * stories from the same pillar where there are any; the closing band. No images.
 */
export function ArticlePage({ article }: { article: Article }) {
  const item = toListItem(article);
  const blocks = article.body?.blocks ?? [];
  const services = relatedServices(article.pillar, blocks);
  const stories = relatedStories(article.pillar, article.topics);

  return (
    <>
      <SvMotion />
      <section
        aria-labelledby="sv-hero-title"
        className="sv sv--navy sv-hero iv-hero iv-hero--article"
        data-theme="dark"
      >
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container>
          <nav aria-label="Breadcrumb" className="sv-enter" style={d(150)}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/insights/">Insights</Link>
              </li>
              {item.pillar ? (
                <li>
                  <Link href={`/insights/?pillar=${item.pillar}`}>{item.pillarName}</Link>
                </li>
              ) : null}
            </ol>
          </nav>
          <div className="iv-article-head">
            <p className="iv-eyebrow sv-enter" style={d(250)}>
              {item.pillarName ? <span>{item.pillarName}</span> : null}
              {item.format ? <span>{item.format}</span> : null}
            </p>
            <h1 id="sv-hero-title" className="iv-article-head__title sv-enter" style={d(350)}>
              {article.title}
            </h1>
            <p className="iv-article-head__stand sv-enter" style={d(500)}>
              {item.standfirst}
            </p>
            <dl className="iv-article-head__meta sv-enter" style={d(620)}>
              {item.authorName ? (
                <div>
                  <dt>Author</dt>
                  <dd>
                    {item.authorName}
                    {item.authorRole ? <span>{item.authorRole}</span> : null}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt>Published</dt>
                <dd>{item.date ? <time dateTime={item.date}>{item.dateText}</time> : item.dateText}</dd>
              </div>
              <div>
                <dt>Reading time</dt>
                <dd>{item.minutes} min</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section aria-label="Article" className="sv iv-body">
        <Container>
          <div className="iv-prose">
            {blocks.map((block, n) => (
              <Block key={n} block={block} />
            ))}
          </div>
          <p className="iv-body__back">
            <Link href="/insights/" className="iv-link iv-link--back">
              All insights
            </Link>
          </p>
        </Container>
      </section>

      {services.length ? (
        <section aria-labelledby="iv-services" className="sv sv--off">
          <Container>
            <div className="sv-head sv-head--split" data-sv-reveal>
              <h2 id="iv-services" className="sv-h2">
                Related services
              </h2>
              <p className="sv-lede">From our {pillarName(article.pillar!)} practice.</p>
            </div>
            <ol className="sv-index">
              {services.map((s, n) => (
                <li key={s.href} data-sv-reveal style={i(n)}>
                  <Link href={s.href} className="sv-index__row">
                    <span className="sv-index__num" aria-hidden>
                      {two(n + 1)}
                    </span>
                    <span className="sv-index__name">{s.name}</span>
                    <span className="sv-index__body">{s.body}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      {stories.length ? (
        <section aria-labelledby="iv-stories" className="sv">
          <Container>
            <div className="sv-head sv-head--split" data-sv-reveal>
              <h2 id="iv-stories" className="sv-h2">
                Client stories
              </h2>
              <p className="sv-lede">
                <Link href={`/our-work/?service=${article.pillar}`} className="iv-link">
                  All {pillarName(article.pillar!)} stories
                </Link>
              </p>
            </div>
            <ul className="ow-featured">
              {stories.map((s, n) => (
                <li key={s.key} data-sv-reveal style={i(n)}>
                  <Link href={s.href!} className="ow-feature">
                    <span className="ow-feature__pillar">{s.what}</span>
                    <span className="ow-feature__client">{s.client}</span>
                    <span className="ow-feature__meta">{sectorName(s.sector)}</span>
                    <span className="ow-feature__line">{s.line}</span>
                    <span className="ow-feature__more">
                      Read the story
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <SvClosing
        heading="Plan your next change."
        accent="next change"
        body="Tell us what you are planning. We will put you in touch with a consultant who has done similar work."
      />
    </>
  );
}
