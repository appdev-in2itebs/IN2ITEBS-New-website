import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { AreaPage } from "@/content/services-v1/types";
import { Arrow, SvAreas, SvClosing, SvHero, SvPlatforms } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { safeJsonLd } from "@/lib/json-ld";
import { SectorField } from "@/components/industries-v1/sector-field";
import { serviceFamily } from "@/content/services-v1/families";
import { erpAreaLinks, erpParentLink } from "@/content/services-v1/erp-areas";
import "@/components/services-v1/services-v1.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * A business-area page under ERP transformation (18 Dec 2026): hero, what we set up, the client
 * story on navy, questions, the other areas, closing. Shorter than a service page on purpose: the
 * programme steps and deliverables are the same for every area and live on ERP transformation.
 */
export function AreaPageV1({ page }: { page: AreaPage }) {
  const family = serviceFamily(page.parent.href);
  const href = `${page.parent.href}${page.slug}/`;
  const others = [...erpAreaLinks.filter((a) => a.href !== href), erpParentLink];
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
          { label: page.parent.name, href: page.parent.href },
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
            <a href="#story" className="sv-btn sv-btn--secondary">
              Read the client story
            </a>
          </>
        }
      />

      <section aria-labelledby="sv-scope" className="sv">
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="sv-scope" className="sv-h2">
              {page.scope.heading}
            </h2>
            <p className="sv-lede sv-scope__intro">{page.scope.intro}</p>
            <SvPlatforms label="Platforms" items={page.platforms} />
          </div>
          <ul className="sv-list sv-list--plain">
            {page.scope.items.map((item) => (
              <li key={item.title} data-sv-reveal>
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="story"
        aria-labelledby="sv-story"
        className="sv sv--navy sv-story--navy"
        data-theme="dark"
        style={{ scrollMarginTop: "5rem" }}
      >
        <Container>
          <div className="sv-story__head" data-sv-reveal>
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
              <Link href={page.story.href} className="sv-story__more">
                Read the full case study
                <Arrow />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="sv-faq" className="sv sv--off">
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

      <section aria-labelledby="sv-others" className="sv">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-others" className="sv-h2">
              Other business areas
            </h2>
          </div>
          <SvAreas items={others} />
        </Container>
      </section>

      <SvClosing heading={page.closing.heading} accent={page.closing.accent} body={page.closing.body} />
    </>
  );
}
