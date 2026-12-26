import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, DocIcon, SvClosing, SvHero, two } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { SectorField } from "@/components/industries-v1/sector-field";
import { safeJsonLd } from "@/lib/json-ld";
import { fastTrackFamily, otherFastTracks, type FastTrackPage } from "@/content/services-v1/fast-tracks";
import "@/components/services-v1/services-v1.css";
import "@/components/services-v1/fast-tracks.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * The v1 Fast track page (16 Dec 2026): the v1 service page with the two blocks a packaged offer
 * needs. Under the hero, the terms strip on sand says what is fixed before work starts; after "How
 * it runs", the scope boundary says what sits outside the package and how it is added. The hero
 * field shows the six offers with this one raised, and the page ends on the other five.
 */
export function OfferPageV1({ page }: { page: FastTrackPage }) {
  const family = fastTrackFamily();
  const others = otherFastTracks(page.slug);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  // After the navy "How it runs" band the grounds alternate. "What you receive" always sits on the
  // off-white ground (its cards are white), so the boundary, when there is one, takes white.
  const after = page.story ? ["sv", "sv sv--off", "sv"] : ["sv", "sv sv--off"];
  const [storyTone, faqTone, othersTone] = page.story ? after : [undefined, after[0], after[1]];

  return (
    <>
      <SvMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }} />
      <SvHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: "Fast tracks", href: "/services/#sv-tracks" },
          { label: page.name },
        ]}
        h1={page.h1}
        accent={page.accent}
        sub={page.sub}
        live={<SectorField sectors={family.tiles} focus={page.slug} links={family.links} />}
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Plan your next change
            </Link>
            {page.story ? (
              <a href="#story" className="sv-btn sv-btn--secondary">
                Read the client story
              </a>
            ) : (
              <a href="#covers" className="sv-btn sv-btn--secondary">
                See what is included
              </a>
            )}
          </>
        }
      />

      {/* who it is for, and what is fixed before work starts */}
      <section aria-label={`${page.name} at a glance`} className="sv ft-terms">
        <Container className="ft-terms__layout">
          <div className="ft-terms__for" data-sv-reveal>
            <span className="ft-term__label">Who it is for</span>
            <p className="ft-terms__for-text">{page.overview.for}</p>
            {page.termsLink ? (
              <Link href={page.termsLink.href} className="ft-terms__link">
                {page.termsLink.label}
                <Arrow />
              </Link>
            ) : null}
          </div>
          <dl className="ft-terms__grid" data-sv-watch>
            <span aria-hidden className="ft-terms__rule" />
            {page.terms.map((t, n) => (
              <div key={t.label} className="ft-term" style={i(n)}>
                <dt className="ft-term__label">{t.label}</dt>
                <dd className="ft-term__value">{t.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {page.keyDates ? (
        <section aria-labelledby="sv-dates" className="sv sv--off">
          <Container>
            {/* the line sits under the heading (owner, 26 Dec 2026), like Fast tracks on /services/ */}
            <div className="sv-head" data-sv-reveal>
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
          </Container>
        </section>
      ) : null}

      <section id="covers" aria-labelledby="sv-what" className="sv" style={{ scrollMarginTop: "5rem" }}>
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

      {page.boundary ? (
        <section aria-labelledby="ft-boundary" className="sv">
          <Container className="sv-split">
            <div className="sv-sticky" data-sv-reveal>
              <h2 id="ft-boundary" className="sv-h2">
                {page.boundary.heading}
              </h2>
              <p className="sv-lede" style={{ marginTop: "1.5rem" }}>
                {page.boundary.intro}
              </p>
            </div>
            <div data-sv-reveal>
              <ul className="ft-out">
                {page.boundary.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden className="ft-out__mark" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="ft-out__note">{page.boundary.note}</p>
            </div>
          </Container>
        </section>
      ) : null}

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
        <section id="story" aria-labelledby="sv-story" className={storyTone} style={{ scrollMarginTop: "5rem" }}>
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
                <span className="sv-story__sub">What we found</span>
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

      <section aria-labelledby="sv-faq" className={faqTone}>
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

      <section aria-labelledby="ft-others" className={othersTone}>
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="ft-others" className="sv-h2">
              Other fast tracks
            </h2>
          </div>
          <ol className="sv-index sv-index--tracks">
            {others.map((item, n) => (
              <li key={item.href} data-sv-reveal style={i(n)}>
                <Link href={item.href} className="sv-index__row">
                  <span className="sv-index__name">{item.name}</span>
                  <span className="sv-index__body">{item.body}</span>
                  <span className="sv-index__term">{item.term}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/services/how-we-price/" className="sv-more sv-more--after">
            How we price
            <Arrow />
          </Link>
        </Container>
      </section>

      <SvClosing heading={page.closing.heading} accent={page.closing.accent} body={page.closing.body} />
    </>
  );
}
