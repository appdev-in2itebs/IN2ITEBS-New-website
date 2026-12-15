import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { clients as allClients } from "@/content/clients";
import { ribbonLogos } from "@/content/client-ribbon-logos";
import { clientIdentityApproved } from "@/content/compliance";
import { capabilities, capabilityExpires, capabilityReviewed, longDate } from "@/content/capability-status";
import { qualifiedPackages, SAP_PROFILE_URL } from "@/content/qpps";
import { certifications } from "@/content/site";
import { homeEcosystem } from "@/content/partner-ecosystem";
import { industries } from "@/content/industries";
import { sectorArt } from "@/content/industries-v1";
import { SAP_LOGOS, isSapLogo, sapLogoClass, sapLogoSize } from "@/content/sap-logos";
import { clientGrid, clientTone, industriesBand, trust, insightsBand } from "@/content/home-v1";
import type { Article } from "@/lib/cms/content";
import { newestFirst, toListItem } from "@/content/insights-v1";
import { InsightRows } from "@/components/insights-v1/insight-row";
import "@/components/insights-v1/insights-v1.css";

/**
 * The v1 homepage bands below the services chapters (December 2026 redesign, round 2).
 *
 * Each band has its own composition and ground: an open logo field (Off-White, 4/8), a photo
 * grid (White), numbered statements on hairlines (Navy), an editorial 7/5 split (Off-White).
 * Nothing fades in on scroll; hover answers on transform and opacity only.
 */

// ------------------------------------------------------------------------------------------ 3
/**
 * Every mark as one navy silhouette (public/logos/ribbon-navy: the client's own file with its
 * light parts cut out and the rest set in Navy), at 55% and full ink on hover. Marks that still
 * read as a filled box in one tint are left out (content/home-v1.ts, clientGrid.boxed).
 */
function ClientMark({ slug, name }: { slug: string; name: string }) {
  const art = ribbonLogos[slug];
  if (!art) return null;
  const size = clientMarkSize(art.w / art.h, art.ink, art.native);
  // tone: the measured darkness of each silhouette's ink, evened out so pale wordmarks and solid
  // ones read as one family (round 11); hover still takes every mark to full ink
  const tone = clientTone[slug];
  const opacity = tone ? Math.min(0.85, Math.max(0.4, 0.3 / tone)) : 0.55;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={art.src.replace("/logos/ribbon/", "/logos/ribbon-navy/")}
      alt={name}
      width={size.width}
      height={size.height}
      loading="lazy"
      decoding="async"
      className="v1-logo"
      style={{ "--lw": `${size.width}px`, "--lo": opacity.toFixed(2) } as CSSProperties}
    />
  );
}

/**
 * Optical size for the grid (round 11): width grows with the square root of the aspect, so every
 * mark covers about the same area, nudged by ink weight (thin marks up, solid ones down), within
 * the cell and never past the source file's own height.
 */
function clientMarkSize(ratio: number, ink: number, native: number) {
  const weight = Math.min(1.18, Math.max(0.85, Math.pow(0.17 / Math.max(ink, 0.01), 0.25)));
  let width = 64 * Math.sqrt(ratio) * weight;
  width = Math.min(width, 156, 58 * ratio);
  if (native > 0) width = Math.min(width, native * ratio);
  return { width: Math.round(width), height: Math.round(width / ratio) };
}

export function ClientLogoGrid() {
  if (!clientIdentityApproved) return null;
  const boxed = new Set(clientGrid.boxed);
  const shown = allClients.filter((c) => ribbonLogos[c.slug] && !boxed.has(c.slug)).slice(0, clientGrid.count);
  return (
    <section aria-labelledby="client-grid-title" className="v1 v1--off-white v1-clients">
      <Container className="v1-split v1-split--4-8">
        <div className="v1-clients__head">
          <h2 id="client-grid-title" className="v1-h2">
            {clientGrid.heading}
          </h2>
          <Link href="/our-work/" className="v1-u v1-clients__more">
            Our clients and their stories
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

// ------------------------------------------------------------------------------------------ 4
/**
 * Nine industries as a 3×3 grid, each tile a link to its page. Each tile carries the sector's
 * drawn illustration (the owner's, as on the sector pages) on a pale ground: no photographs
 * (owner, 14 Dec 2026).
 */
export function IndustryGrid() {
  return (
    <section aria-labelledby="industries-title" className="v1 v1-industries">
      <Container>
        <div className="v1-split v1-split--5-7 v1-industries__head">
          <h2 id="industries-title" className="v1-h2">
            {industriesBand.heading}
          </h2>
          <p className="v1-lede">
            {industriesBand.lede}{" "}
            <Link href="/industries/" className="v1-u">
              All industries
            </Link>
          </p>
        </div>
        <ul className="v1-tiles">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link href={`/industries/${industry.slug}/`} className="v1-tile v1-tile--art">
                <span className="v1-tile__frame">
                  <Image
                    src={sectorArt(industry.slug)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 35vw, 60vw"
                    className="v1-tile__img"
                  />
                </span>
                <span className="v1-tile__bar">
                  {industry.name}
                  <svg aria-hidden viewBox="0 0 16 16" className="v1-tile__arrow">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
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
    <section aria-labelledby="trust-title" className="v1 v1--navy v1-trust" data-theme="dark">
      <Container>
        <div className="v1-split v1-split--5-7">
          <div>
            <span className="v1-label">{trust.label}</span>
            <h2 id="trust-title" className="v1-h2">
              {trust.heading.before}
              {trust.heading.accent}
              {trust.heading.after}
            </h2>
          </div>
          <p className="v1-lede v1-trust__lede">{trust.lede}</p>
        </div>

        <ol className="v1-claims">
          {claims.map((c, i) => (
            <li key={c.claim} className="v1-claim">
              <span className="v1-claim__num" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="v1-claim__title">{c.claim}</h3>
              <div className="v1-claim__body">
                <p>{c.body}</p>
                {c.external ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="v1-u">
                    {c.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={c.href} className="v1-u">
                    {c.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="v1-proof">
          <h3 className="sr-only">Certifications and technology partners</h3>
          <ul className="v1-proof__certs" aria-label="Certifications">
            {certifications.map((c) => (
              <li key={c.name}>{c.name}</li>
            ))}
          </ul>
          <ul className="v1-proof__partners" aria-label="Technology partners">
            {homeEcosystem.map((partner) => (
              <li key={partner.name}>
                <PartnerMark name={partner.name} logo={partner.logo} />
              </li>
            ))}
          </ul>
          <Link href="/about/partnerships/" className="v1-u v1-proof__more">
            Full ecosystem
          </Link>
        </div>
      </Container>
    </section>
  );
}

/**
 * On navy every partner mark is shown in white, except SAP's, which keep SAP's own colours and
 * sizing rules on a white plate (content/sap-logos.ts).
 */
function PartnerMark({ name, logo }: { name: string; logo: string | null }) {
  if (!logo) return <span className="v1-proof__name">{name}</span>;
  if (isSapLogo(logo)) {
    const img = (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logo} alt={name} {...sapLogoSize(logo, 56)} loading="lazy" className={sapLogoClass(logo, "row")} />
    );
    // SAP asks that its partner logo, on screen, links to our profile on sap.com.
    return (
      <span className="v1-proof__sap">
        {logo === SAP_LOGOS.goldPartner ? (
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
        )}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo} alt={name} width={112} height={36} loading="lazy" decoding="async" className="v1-partner" />
  );
}

// ------------------------------------------------------------------------------------------ 6
/**
 * Insights: the newest three from the same list /insights/ reads (content/insights.ts via the CMS),
 * as the same editorial rows. Text only: no renders, no photographs.
 */
export function InsightsBand({ insights }: { insights: Article[] }) {
  const shown = newestFirst(insights.filter((a) => !a.href).map(toListItem)).slice(0, insightsBand.count);
  if (!shown.length) return null;
  return (
    <section aria-labelledby="insights-title" className="v1 v1--off-white v1-insights">
      <Container>
        <div className="v1-insights__head">
          <h2 id="insights-title" className="v1-h2">
            {insightsBand.heading}
          </h2>
          <Link href="/insights/" className="v1-u">
            All insights
          </Link>
        </div>
        <InsightRows items={shown} />
      </Container>
    </section>
  );
}
