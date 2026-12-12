import Link from "next/link";
import { Container } from "@/components/ui/container";
import { clients as allClients } from "@/content/clients";
import { ribbonLogos } from "@/content/client-ribbon-logos";
import { clientIdentityApproved } from "@/content/compliance";
import { opticalSize } from "@/components/sections/logo-marquee";
import { capabilities, capabilityExpires, capabilityReviewed, longDate } from "@/content/capability-status";
import { qualifiedPackages, SAP_PROFILE_URL } from "@/content/qpps";
import { certifications } from "@/content/site";
import { homeEcosystem } from "@/content/partner-ecosystem";
import { SAP_LOGOS, isSapLogo, sapLogoClass, sapLogoSize } from "@/content/sap-logos";
import { glance, clientGrid, trust, insightsBand, closing } from "@/content/home-v1";
import type { Insight } from "@/content/types";

/**
 * The v1 homepage bands below the hero (December 2026 redesign). Static: no carousels, no
 * marquees, no scroll-triggered reveals. Hover feedback only, on transform and opacity.
 */

type Heading = { before: string; accent: string; after: string };

function Title({ id, heading, as: As = "h2" }: { id: string; heading: Heading; as?: "h2" }) {
  return (
    <As id={id} className="v1-h2">
      {heading.before}
      <em className="v1-accent">{heading.accent}</em>
      {heading.after}
    </As>
  );
}

function LinkText({ children }: { children: React.ReactNode }) {
  return <span>{children}</span>;
}

// ------------------------------------------------------------------------------------------ 2
export function ServicesAtAGlance() {
  return (
    <section id="services-at-a-glance" aria-labelledby="glance-title" className="v1">
      <Container>
        <span className="v1-label">{glance.label}</span>
        <Title id="glance-title" heading={glance.heading} />
        <p className="v1-lede">{glance.lede}</p>
        <ul className="v1-glance__grid">
          {glance.pillars.map((pillar) => (
            <li key={pillar.slug}>
              <article className="v1-pillar v1-lift" aria-labelledby={`pillar-${pillar.slug}`}>
                <h3 id={`pillar-${pillar.slug}`} className="v1-h3">
                  {pillar.name}
                </h3>
                <p className="v1-pillar__body">{pillar.body}</p>
                <ul className="v1-pillar__links">
                  {pillar.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
                <div className="v1-pillar__cta">
                  <Link href={pillar.href} className="v1-link">
                    <LinkText>Explore {pillar.name} →</LinkText>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// ------------------------------------------------------------------------------------------ 3
/**
 * Every mark in one tint: greyscale through a CSS filter (several files carry white lettering
 * inside a solid shape, which a mask would flatten). Optical sizing evens out their weight, and
 * the fixed box around each one means nothing moves as they load.
 */
function ClientMark({ slug, name }: { slug: string; name: string }) {
  const art = ribbonLogos[slug];
  if (!art) return <span className="text-sm font-semibold">{name}</span>;
  const size = opticalSize(art.w, art.h, art.ink, art.native);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={art.src}
      alt={name}
      width={size.width}
      height={size.height}
      loading="lazy"
      decoding="async"
      className="v1-logo"
    />
  );
}

export function ClientLogoGrid() {
  if (!clientIdentityApproved) return null;
  const shown = allClients.filter((c) => ribbonLogos[c.slug]).slice(0, clientGrid.count);
  return (
    <section aria-labelledby="client-grid-title" className="v1 v1--off-white">
      <Container>
        <div className="v1-head-row">
          <div>
            <span className="v1-label">{clientGrid.label}</span>
            <Title id="client-grid-title" heading={clientGrid.heading} />
          </div>
          <Link href="/case-studies/" className="v1-link">
            <LinkText>Our clients and their stories →</LinkText>
          </Link>
        </div>
        <ul className="v1-logos">
          {shown.map((client) => (
            <li key={client.slug}>
              <ClientMark slug={client.slug} name={client.name} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// ------------------------------------------------------------------------------------------ 5
export function WhyClientsTrustUs() {
  const aheadCount = capabilities.filter((c) => c.status === "ahead").length;
  // The three claims from the former "What only we can say" band, reworded so none of them
  // measures us against other firms (owner, December 2026).
  const claims = [
    {
      claim: "We publish what we cannot do.",
      body: `Our capability register carries four statuses, and one of them is “Ahead of us”: if you need it, we will point you to someone who does it. ${aheadCount} ${aheadCount === 1 ? "capability sits" : "capabilities sit"} under it today.`,
      href: "/about/where-we-stand/",
      label: "Read the register",
    },
    {
      claim: "Our claims carry a date.",
      body: `Every line in that register records when a person last checked it against delivery evidence: ${longDate(capabilityReviewed)}. If it is not checked again by ${longDate(capabilityExpires)}, this site stops building.`,
      href: "/about/where-we-stand/#upkeep",
      label: "How it is kept",
    },
    {
      claim: "SAP describes our packages.",
      body: `${qualifiedPackages.length} partner-packaged solutions that SAP reviewed and listed on our partner profile, in SAP’s own wording, readable on sap.com.`,
      href: SAP_PROFILE_URL,
      label: "Our SAP profile",
      external: true,
    },
  ];

  return (
    <section aria-labelledby="trust-title" className="v1">
      <Container>
        <span className="v1-label">{trust.label}</span>
        <Title id="trust-title" heading={trust.heading} />
        <p className="v1-lede">{trust.lede}</p>

        <ul className="v1-claims">
          {claims.map((c) => (
            <li key={c.claim} className="v1-claim">
              <h3 className="v1-h3">{c.claim}</h3>
              <p>{c.body}</p>
              {c.external ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="v1-link">
                  <LinkText>
                    {c.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                  </LinkText>
                </a>
              ) : (
                <Link href={c.href} className="v1-link">
                  <LinkText>{c.label} →</LinkText>
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="v1-proof">
          <div>
            <h3 className="v1-label">Certifications</h3>
            <ul className="v1-certs">
              {certifications.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="v1-label">Technology partners</h3>
              <Link href="/about/partnerships/" className="v1-link text-sm">
                <LinkText>Full ecosystem →</LinkText>
              </Link>
            </div>
            <ul className="v1-partners">
              {homeEcosystem.map((partner) => (
                <li key={partner.name}>
                  <PartnerMark name={partner.name} logo={partner.logo} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** SAP's marks keep SAP's own colours and sizing rules; every other mark takes the Navy tint. */
function PartnerMark({ name, logo }: { name: string; logo: string | null }) {
  if (!logo) return <span>{name}</span>;
  if (isSapLogo(logo)) {
    // eslint-disable-next-line @next/next/no-img-element
    const img = (
      <img src={logo} alt={name} {...sapLogoSize(logo, 56)} loading="lazy" className={sapLogoClass(logo, "row")} />
    );
    // SAP asks that its partner logo, on screen, links to our profile on sap.com.
    return logo === SAP_LOGOS.goldPartner ? (
      <a
        href={SAP_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="SAP Gold Partner: our profile on sap.com (opens in a new tab)"
      >
        {img}
      </a>
    ) : (
      img
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo}
      alt={name}
      width={112}
      height={36}
      loading="lazy"
      decoding="async"
      className="v1-logo v1-logo--partner"
    />
  );
}

// ------------------------------------------------------------------------------------------ 6
export function InsightsBand({ insights }: { insights: Insight[] }) {
  const shown = insights.slice(0, insightsBand.count);
  if (!shown.length) return null;
  return (
    <section aria-labelledby="insights-title" className="v1 v1--off-white">
      <Container>
        <div className="v1-head-row">
          <h2 id="insights-title" className="v1-h2">
            {insightsBand.heading}
          </h2>
          <Link href="/insights/" className="v1-link">
            <LinkText>All insights →</LinkText>
          </Link>
        </div>
        <ul className="v1-insights">
          {shown.map((article) => (
            <li key={article.slug}>
              <Link href={article.href ?? `/insights/${article.slug}/`} className="v1-insight v1-lift">
                <span className="v1-insight__meta">
                  {article.category ? <span>{article.category}</span> : null}
                  {article.dateLabel ? <time dateTime={article.date || undefined}>{article.dateLabel}</time> : null}
                </span>
                <h3 className="v1-h3">{article.title}</h3>
                {article.excerpt ? <p>{article.excerpt}</p> : null}
                <span className="v1-link" aria-hidden>
                  <LinkText>Read →</LinkText>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// ------------------------------------------------------------------------------------------ 7
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="v1 v1--navy">
      <Container>
        <div className="v1-closing">
          <div>
            <Title id="closing-title" heading={closing.heading} />
            <div className="v1-closing__links">
              <Link href="/careers/" className="v1-link">
                <LinkText>Careers →</LinkText>
              </Link>
            </div>
          </div>
          <Link href="/contact/" className="v1-btn v1-btn--primary">
            Contact us
          </Link>
        </div>
      </Container>
    </section>
  );
}
