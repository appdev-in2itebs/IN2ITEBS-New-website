import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, Words } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { LegalContents, type LegalSection } from "./legal-contents";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/about-v1/about-sub.css";
import "./legal-v1.css";

/**
 * The frame of a legal page (v1, December 2026): a short navy hero, an optional summary, then the
 * text beside a contents list. The wording inside belongs to Legal; this file only lays it out.
 */
export function LegalPage({
  title,
  sub,
  sections,
  intro,
  summary,
  other,
  children,
}: {
  title: string;
  sub: string;
  sections: LegalSection[];
  intro: ReactNode;
  summary?: ReactNode;
  /** The other legal page, linked at the end. */
  other: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <>
      <SvMotion />
      <section aria-labelledby="lg-title" className="sv sv--navy sv-hero as-hero--short lg-hero" data-theme="dark">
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
                  <span aria-current="page">{title}</span>
                </li>
              </ol>
            </nav>
            <h1 id="lg-title" className="sv-h1" aria-label={title}>
              <Words text={title} />
            </h1>
            <p className="sv-hero__sub sv-enter">{sub}</p>
          </div>
        </Container>
      </section>

      {summary}

      <section aria-label="Full text" className="sv">
        <Container className="lg-layout">
          <aside>
            <LegalContents sections={sections} />
          </aside>
          <div className="lg-text">
            <div className="lg-intro">{intro}</div>
            {children}
            <Link href={other.href} className="sv-more lg-other">
              {`Read our ${other.label}`}
              <Arrow />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

/** One numbered section of a legal page. The number is part of the text: sections refer to it. */
export function LegalBlock({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="lg-block">
      <h2 className="lg-block__title">
        <span className="lg-block__n">{index}</span>
        {title}
      </h2>
      <div className="lg-prose">{children}</div>
    </section>
  );
}

/** The legal@ mailbox with a mail button, at the end of the Disclaimer. */
export function LegalContact() {
  return (
    <div className="lg-contact">
      <a href="mailto:legal@in2itebs.com" className="sv-btn sv-btn--ink">
        Write to our legal team
      </a>
    </div>
  );
}
