import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { ServicePageV1 as Service } from "@/content/services-v1/types";
import { Arrow, DocIcon, SvAreas, SvClosing, SvHero, SvPlatforms, two } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { safeJsonLd } from "@/lib/json-ld";
import { SectorField } from "@/components/industries-v1/sector-field";
import { serviceFamily } from "@/content/services-v1/families";
import "@/components/services-v1/services-v1.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * The v1 service page, the same sections in the same order on every service: hero, overview,
 * (optional context such as a regulatory timetable), what the work covers, how it runs, what you
 * receive, a client story, questions, related services, closing. People wait for content (owner,
 * 13 Dec 2026).
 */
export function ServicePageV1({ page }: { page: Service }) {
  const family = serviceFamily(page.familyHref ?? page.pillar.href);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <SvMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }} />
      <SvHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: page.pillar.name, href: page.pillar.href },
          ...(page.parent ? [{ label: page.parent.name, href: page.parent.href }] : []),
          { label: page.name },
        ]}
        h1={page.h1}
        accent={page.accent}
        sub={page.sub}
        live={family ? <SectorField sectors={family.tiles} focus={page.slug} links={family.links} /> : undefined}
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Plan your next change
            </Link>
            {page.story ? (
              <a href="#story" className="sv-btn sv-btn--secondary">
                Read the client story
              </a>
            ) : page.moves ? (
              <a href="#moves" className="sv-btn sv-btn--secondary">
                View recent projects
              </a>
            ) : null}
          </>
        }
      />

      {/* overview: two facts, or three where there is a client story to point to */}
      <section aria-label="Overview" className="sv sv-over" data-facts={page.story || page.moves ? 3 : 2}>
        <Container>
          <dl className="sv-overview" data-sv-reveal>
            <div>
              <dt className="sv-overview__label">Who it is for</dt>
              <dd className="sv-overview__text">{page.overview.for}</dd>
            </div>
            <div>
              <dt className="sv-overview__label">What you receive</dt>
              <dd className="sv-overview__text">{page.overview.receive}</dd>
            </div>
            {page.story ? (
              <div>
                <dt className="sv-overview__label">Client story</dt>
                <dd>
                  <a href="#story" className="sv-overview__text">
                    {page.story.client}
                  </a>
                </dd>
              </div>
            ) : page.moves ? (
              <div>
                <dt className="sv-overview__label">Client stories</dt>
                <dd>
                  <a href="#moves" className="sv-overview__text">
                    {page.moves.rows.length} recent moves
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          {page.platforms ? <SvPlatforms label="Platforms we work on" items={page.platforms} /> : null}
        </Container>
      </section>

      {page.areas ? (
        <section aria-labelledby="sv-areas" className="sv">
          <Container>
            <div className={page.areas.intro ? "sv-head sv-head--split" : "sv-head"} data-sv-reveal>
              <h2 id="sv-areas" className="sv-h2">
                {page.areas.heading}
              </h2>
              {page.areas.intro ? <p className="sv-lede">{page.areas.intro}</p> : null}
            </div>
            <SvAreas items={page.areas.items} />
          </Container>
        </section>
      ) : null}

      {page.keyDates ? (
        <section aria-labelledby="sv-dates" className="sv sv--off">
          <Container>
            <div className="sv-head sv-head--split" data-sv-reveal>
              <h2 id="sv-dates" className="sv-h2">
                {page.keyDates.heading}
              </h2>
              <p className="sv-lede">{page.keyDates.intro}</p>
            </div>
            <ol className="sv-dates" data-sv-watch style={{ "--cols": page.keyDates.dates.length } as CSSProperties}>
              <span aria-hidden className="sv-dates__fill" />
              {page.keyDates.dates.map((d) => (
                <li key={d.when} className="sv-date">
                  <span className="sv-date__when">{d.when}</span>
                  <p className="sv-date__what">{d.what}</p>
                </li>
              ))}
            </ol>
            {page.keyDates.markets ? (
              <div className="sv-markets" data-sv-reveal>
                <p className="sv-body">{page.keyDates.markets.lead}</p>
                <ul>
                  {page.keyDates.markets.items.map((m) => (
                    <li key={m.market}>
                      {m.market} <span>{m.law}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="sv-what" className="sv">
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="sv-what" className="sv-h2">
              {page.whatWeDo.heading}
            </h2>
          </div>
          <ol className="sv-list">
            {page.whatWeDo.items.map((item, n) => (
              <li key={item.title} data-sv-reveal>
                <span className="sv-list__num" aria-hidden>
                  {two(n + 1)}
                </span>
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {page.split ? (
        <section aria-labelledby="sv-split" className="sv sv--off">
          <Container>
            <div className="sv-head sv-head--split" data-sv-reveal>
              <h2 id="sv-split" className="sv-h2">
                {page.split.heading}
              </h2>
              <p className="sv-lede">{page.split.intro}</p>
            </div>
            <div className="sv-who" data-sv-reveal>
              <table className="sv-who__table">
                <thead>
                  <tr>
                    <td />
                    {page.split.columns.map((c) => (
                      <th key={c.name} scope="col">
                        <span className="sv-who__model">{c.name}</span>
                        <span className="sv-who__example">{c.example}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.split.rows.map((r) => (
                    <tr key={r.item}>
                      <th scope="row">{r.item}</th>
                      {r.cells.map((c, n) => (
                        <td key={n} data-who={c}>
                          <span>{c === "you" ? "You" : "Provider"}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="sv-steps" className="sv sv--navy" data-theme="dark">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-steps" className="sv-h2">
              How it runs
            </h2>
          </div>
          <ol className="sv-steps" data-sv-watch style={{ "--cols": page.steps.length } as CSSProperties}>
            <span aria-hidden className="sv-steps__track" />
            <span aria-hidden className="sv-steps__fill" />
            {page.steps.map((step, n) => (
              <li key={step.title} className="sv-step" style={i(n)}>
                <span aria-hidden className="sv-step__dot" />
                <span className="sv-step__num" aria-hidden>
                  {two(n + 1)}
                </span>
                <h3 className="sv-h3">{step.title}</h3>
                <p className="sv-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="sv-receive" className="sv sv--off">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-receive" className="sv-h2">
              {page.receive.heading}
            </h2>
          </div>
          <ul className="sv-docs" data-count={page.receive.items.length}>
            {page.receive.items.map((item, n) => (
              <li key={item.title} className="sv-doc" data-sv-reveal style={i(n % 3)}>
                <DocIcon />
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {page.story ? (
        <section id="story" aria-labelledby="sv-story" className="sv" style={{ scrollMarginTop: "5rem" }}>
          <Container>
            <div data-sv-reveal>
              <h2 id="sv-story" className="sv-story__client">
                {page.story.client}
              </h2>
              <ul className="sv-facts">
                {page.story.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <ul className="sv-results" style={{ "--cols": page.story.results.length } as CSSProperties}>
              {page.story.results.map((r, n) => (
                <li key={r.figure} className="sv-result" data-sv-reveal style={i(n)}>
                  <span className="sv-result__figure">{r.figure}</span>
                  <p className="sv-result__detail">{r.detail}</p>
                </li>
              ))}
            </ul>
            <div className="sv-split">
              <div data-sv-reveal>
                <span className="sv-story__sub">The situation</span>
                <p className="sv-story__situation">{page.story.situation}</p>
              </div>
              <div data-sv-reveal>
                <span className="sv-story__sub">What we did</span>
                <ul className="sv-did">
                  {page.story.whatWeDid.map((d) => (
                    <li key={d.title}>
                      <span className="sv-did__title">{d.title}</span>
                      <p className="sv-body">{d.body}</p>
                    </li>
                  ))}
                </ul>
                {page.story.href ? (
                  <Link href={page.story.href} className="sv-story__more">
                    Read the full case study
                    <Arrow />
                  </Link>
                ) : null}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {page.moves ? (
        <section
          id="moves"
          aria-labelledby="sv-moves"
          className="sv sv--navy"
          data-theme="dark"
          style={{ scrollMarginTop: "5rem" }}
        >
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="sv-moves" className="sv-h2">
                {page.moves.heading}
              </h2>
            </div>
            <div className="sv-moves__head" aria-hidden>
              <span>Client</span>
              <span>What moved</span>
              <span>Now runs on</span>
              <span>Result</span>
            </div>
            <ul className="sv-moves">
              {page.moves.rows.map((m, n) => (
                <li key={m.href} data-sv-reveal style={i(n)}>
                  <Link href={m.href} className="sv-move">
                    <span className="sv-move__client">{m.client}</span>
                    <span className="sv-move__cell">
                      <span className="sv-move__label">What moved</span>
                      {m.moved}
                    </span>
                    <span className="sv-move__cell">
                      <span className="sv-move__label">Now runs on</span>
                      {m.to}
                    </span>
                    <span className="sv-move__result">
                      <span className="sv-move__label">Result</span>
                      {m.result}
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="sv-faq" className={page.story || page.moves ? "sv sv--off" : "sv"}>
        <Container className="sv-split sv-split--4-8">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="sv-faq" className="sv-h2">
              Questions
            </h2>
          </div>
          <div className="sv-faq" data-sv-reveal>
            {page.faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <span aria-hidden className="sv-faq__icon" />
                </summary>
                <p className="sv-faq__a">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="sv-related" className={page.story || page.moves ? "sv" : "sv sv--off"}>
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-related" className="sv-h2">
              Related services
            </h2>
          </div>
          <ul className="sv-related">
            {page.related.map((r, n) => (
              <li key={r.href} data-sv-reveal style={i(n)}>
                <Link href={r.href} className="sv-card">
                  <span className="sv-related__pillar">{r.pillar}</span>
                  <span className="sv-h3" style={{ fontFamily: "var(--sv-display)" }}>
                    {r.name}
                  </span>
                  <span className="sv-body">{r.body}</span>
                  <span className="sv-card__foot">
                    <span />
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SvClosing heading={page.closing.heading} accent={page.closing.accent} body={page.closing.body} />
    </>
  );
}
