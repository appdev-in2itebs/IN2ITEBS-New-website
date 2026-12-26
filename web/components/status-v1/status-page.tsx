import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Words, h1Class } from "@/components/services-v1/parts";
import "@/components/services-v1/services-v1.css";
import "./status-v1.css";

const LINKS = [
  { label: "Services", href: "/services/" },
  { label: "Industries", href: "/industries/" },
  { label: "Our work", href: "/our-work/" },
  { label: "Insights", href: "/insights/" },
  { label: "Careers", href: "/careers/" },
];

/**
 * The one-screen pages: page not found and the enquiry confirmation (v1, December 2026). The visual
 * is the logo mark's four pieces: "apart" lets the sand piece slip out of place, "whole" brings it
 * home. It plays once; under reduced motion it shows its last frame.
 */
export function StatusPage({
  title,
  sub,
  mark,
  children,
  actions,
}: {
  title: string;
  sub: string;
  mark: "apart" | "whole";
  children?: ReactNode;
  actions: ReactNode;
}) {
  return (
    <section aria-labelledby="st-title" className="sv sv--navy sv-hero st" data-theme="dark">
      <span aria-hidden className="sv-hero__glow" />
      <span aria-hidden className="sv-hero__dots" />
      <Container className="st-grid">
        <div className="st-text">
          <h1 id="st-title" className={h1Class(title)} aria-label={title}>
            <Words text={title} />
          </h1>
          <p className="sv-hero__sub sv-enter">{sub}</p>
          {children}
          <div className="st-actions sv-enter">{actions}</div>
        </div>
        <svg className="st-mark" data-mark={mark} viewBox="-0.15 -0.15 2.75 2.75" aria-hidden>
          <path d="M0 0H1V1Z" className="st-mark__a" />
          <path d="M1 0H2V1Z" className="st-mark__b" />
          <path d="M0 1H1V2Z" className="st-mark__c" />
          <path d="M1 1H2V2Z" className="st-mark__d" />
        </svg>
        <nav aria-label="Main sections" className="st-links sv-enter">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
