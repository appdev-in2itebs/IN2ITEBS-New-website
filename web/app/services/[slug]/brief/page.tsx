import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { SvClosing, Words, h1Class } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { eccPrismBrief as brief, eccPrismSampleReport as report } from "@/content/ecc-prism-brief";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/about-v1/about-sub.css";
import "@/components/brief-v1/brief-v1.css";

/**
 * The one-page ECC Prism brief and its sample report, for buyers not ready to talk yet (review
 * point 16). Content from the MD Office's website inputs of 2 December 2026
 * (content/ecc-prism-brief.ts). Only ECC Prism has a brief, so every other slug is a 404.
 *
 * No print button (owner, 2 December 2026); if a visitor prints it anyway, the header, footer and
 * chat are left out (globals.css, `[data-print-page]`)
 * and the hero prints on white (brief-v1.css).
 */
const ROUTE = "/services/ecc-prism/brief/";

export function generateStaticParams() {
  return [{ slug: "ecc-prism" }];
}

export const dynamicParams = false;

export const metadata = pageMetadata(ROUTE, {
  title: "ECC Prism one-page brief and sample report",
  description:
    "The one-page ECC Prism brief: what the SAP ECC landscape audit covers, the seven reports you receive, a completed PSU engagement and two sample report pages.",
});

export default async function EccPrismBriefPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "ecc-prism") notFound();
  return (
    <div data-print-page>
      <SvMotion />
      <BreadcrumbJsonLd path={ROUTE} name="ECC Prism brief" />

      <section aria-labelledby="br-title" className="sv sv--navy sv-hero as-hero--short br-hero" data-theme="dark">
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container>
          <div className="sv-hero__text">
            <nav aria-label="Breadcrumb">
              <ol className="sv-crumbs">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/services/">Services</Link>
                </li>
                <li>
                  <Link href="/services/ecc-prism/">ECC Prism</Link>
                </li>
                <li>
                  <span aria-current="page">One-page brief</span>
                </li>
              </ol>
            </nav>
            <h1 id="br-title" className={h1Class(brief.title)} aria-label={brief.title}>
              <Words text={brief.title} />
            </h1>
            <p className="sv-hero__sub sv-enter">{brief.promise}</p>
            <div className="sv-hero__actions sv-enter" style={{ "--d": "750ms" } as CSSProperties}>
              <Link href="/contact/?interest=SAP" className="sv-btn sv-btn--primary">
                Discuss an ECC assessment
              </Link>
              <a href="#sample-report" className="sv-btn sv-btn--secondary">
                View the sample report
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="About the assessment" className="sv">
        <Container>
          <p className="av-statement br-intro" data-sv-reveal>
            {brief.intro}
          </p>
          <div className="br-pair">
            <div data-sv-reveal>
              <h2 className="sv-h2 br-h2">What we analyse</h2>
              <dl className="br-rows">
                {brief.analyse.map((item) => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-sv-reveal>
              <h2 className="sv-h2 br-h2">What you receive</h2>
              <ul className="br-rows">
                {brief.receive.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="br-how" className="sv sv--off br-how">
        <Container className="br-pair">
          <div data-sv-reveal>
            <h2 id="br-how" className="sv-h2 br-h2">
              How we work
            </h2>
            <ul className="br-rows">
              {brief.howWeWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-sv-reveal>
            <h2 className="sv-h2 br-h2">Client result</h2>
            <p className="br-result">{brief.proven}</p>
          </div>
        </Container>
      </section>

      <section id="sample-report" aria-labelledby="br-report" className="sv br-report">
        <Container>
          <div className="as-head" data-sv-reveal>
            <h2 id="br-report" className="sv-h2">
              Sample report
            </h2>
            <p className="sv-lede">
              Two pages from the report for a mining PSU, with the client name removed. Select a page to open it at full
              size.
            </p>
          </div>
          <div className="br-pages">
            {report.pages.map((page) => (
              <a
                key={page.src}
                href={page.src}
                target="_blank"
                rel="noopener noreferrer"
                className="br-page"
                data-sv-reveal
              >
                <Image
                  src={page.src}
                  alt={page.alt}
                  width={page.width}
                  height={page.height}
                  sizes="(min-width: 1024px) 40rem, 100vw"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <table className="as-table br-table">
            <caption className="sr-only">Key findings shown in the sample report</caption>
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Key finding in the report</th>
              </tr>
            </thead>
            <tbody>
              {report.findings.map((row) => (
                <tr key={row.area}>
                  <th scope="row">{row.area}</th>
                  <td>{row.finding}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </section>

      <SvClosing
        heading="Assess your SAP ECC landscape."
        body="Bring your ECC version, database details and user count. We will explain the assessment scope and information required."
        primary={{ label: "Discuss an ECC assessment", href: "/contact/?interest=SAP" }}
        secondary={{ label: "Back to ECC Prism", href: "/services/ecc-prism/" }}
      />
    </div>
  );
}
