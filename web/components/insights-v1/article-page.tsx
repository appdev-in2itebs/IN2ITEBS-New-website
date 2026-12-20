import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { ArticleBlock } from "@/components/insights-v1/article-blocks";
import { READER_OPEN_SCRIPT, ReadingGate } from "@/components/insights-v1/reading-gate";
import { readingMinutes, relatedServices, relatedStories, splitForGate, toListItem } from "@/content/insights-v1";
import { pillarName, rowMeta } from "@/content/our-work";
import { StoryRows } from "@/components/our-work/story-rows";
import type { Article } from "@/lib/cms/content";
import "@/components/services-v1/services-v1.css";
import "@/components/our-work/our-work.css";
import "@/components/insights-v1/insights-v1.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * One article (v1, December 2026). Navy text-only header with pillar, format, title, standfirst
 * and byline; the body set for reading at about 68 characters; the pillar's services; client
 * stories from the same pillar where there are any; the closing band. No images, except the
 * figures a piece carries itself.
 *
 * The reading gate (owner, 20 Dec 2026): the first two paragraphs show, the last of them fading
 * to white, then an email form. The rest is rendered here, hidden by CSS until the reader opens
 * it, so search engines index the whole piece (declared as gated in ArticleJsonLd) and nothing
 * loads late. A body too short to hold anything back shows whole, with no form.
 */
export function ArticlePage({ article }: { article: Article }) {
  const item = toListItem(article);
  const blocks = article.body?.blocks ?? [];
  const services = relatedServices(article.pillar, blocks);
  const stories = relatedStories(article.pillar, article.topics);
  const { preview, rest } = splitForGate(blocks);
  const gated = rest.length > 0;
  const sections = rest.flatMap((b) => (b.type === "heading" && b.level !== 3 ? [b.text] : []));
  const SHOWN = 8;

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
          <div className="iv-article-head">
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
            <h1 id="sv-hero-title" className="iv-article-head__title sv-enter" style={d(250)}>
              {article.title}
            </h1>
            <p className="iv-article-head__stand sv-enter" style={d(400)}>
              {item.standfirst}
            </p>
            <dl className="iv-article-head__meta sv-enter" style={d(520)}>
              {item.pillar ? (
                <div>
                  <dt>Practice</dt>
                  <dd>
                    <Link href={`/insights/?pillar=${item.pillar}`}>{item.pillarName}</Link>
                    {item.format ? <span>{item.format}</span> : null}
                  </dd>
                </div>
              ) : null}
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
          {gated ? (
            <>
              {/* Before the text paints: a reader who has already given an email skips the form. */}
              <script dangerouslySetInnerHTML={{ __html: READER_OPEN_SCRIPT }} />
              <noscript>
                <style>{`.iv-rest{display:block!important}.iv-gate{display:none!important}.iv-preview{-webkit-mask-image:none!important;mask-image:none!important}`}</style>
              </noscript>
            </>
          ) : null}
          <div className={gated ? "iv-prose iv-preview" : "iv-prose"}>
            {preview.map((block, n) => (
              <ArticleBlock key={n} block={block} />
            ))}
          </div>
          {gated ? (
            <>
              <ReadingGate
                slug={article.slug}
                noun={article.format === "White paper" ? "white paper" : "article"}
                minutesLeft={readingMinutes(rest)}
                sections={sections.length > SHOWN ? sections.slice(0, SHOWN - 1) : sections}
                more={sections.length > SHOWN ? sections.length - SHOWN + 1 : 0}
              />
              <div className="iv-prose iv-rest" id="article-rest">
                {rest.map((block, n) => (
                  <ArticleBlock key={n} block={block} />
                ))}
              </div>
            </>
          ) : null}
          <p className="iv-body__back">
            <Link href="/insights/" className="iv-link iv-link--back">
              Explore all insights
            </Link>
          </p>
        </Container>
      </section>

      {services.length ? (
        <section aria-labelledby="iv-services" className="sv sv--off">
          <Container>
            <div className="sv-head sv-head--split">
              <h2 id="iv-services" className="sv-h2">
                Related services
              </h2>
              <p className="sv-lede">From our {pillarName(article.pillar!)} practice.</p>
            </div>
            <ol className="sv-index">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="sv-index__row iv-index__row">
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
            <div className="sv-head sv-head--split">
              <h2 id="iv-stories" className="sv-h2">
                Client stories
              </h2>
              <p className="sv-lede">
                <Link href={`/our-work/?service=${article.pillar}`} className="iv-link">
                  All {pillarName(article.pillar!)} stories
                </Link>
              </p>
            </div>
            <StoryRows
              items={stories.map((s) => ({
                key: s.key,
                client: s.client,
                line: s.line,
                meta: rowMeta(s.sector, s.pillar, s.place),
                href: s.href,
              }))}
            />
          </Container>
        </section>
      ) : null}

      <SvClosing heading="Plan your next change." accent="next change" body="Tell us what you need." />
    </>
  );
}
