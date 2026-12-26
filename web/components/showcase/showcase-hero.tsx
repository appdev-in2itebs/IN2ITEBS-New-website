import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Words, h1Class } from "@/components/services-v1/parts";
import "@/components/services-v1/services-v1.css";
import "./showcase.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The hero Our work, Insights and Careers share: the breadcrumb and headline on the left, a moving
 * showcase the full height of the hero on the right (showcase.tsx). On a phone or tablet the
 * showcase follows the text.
 */
export function ShowcaseHero({
  page,
  h1,
  accent,
  sub,
  actions,
  className,
  children,
}: {
  /** The page's name, as the breadcrumb gives it. */
  page: string;
  h1: string;
  accent: string;
  sub: string;
  actions?: ReactNode;
  className?: string;
  /** The showcase; without one the text has the hero to itself. */
  children?: ReactNode;
}) {
  const words = h1.split(" ").length;
  return (
    <section
      aria-labelledby="sv-hero-title"
      className={["sv sv--navy sv-hero sc-hero", className].filter(Boolean).join(" ")}
      data-theme="dark"
    >
      <span aria-hidden className="sv-hero__glow" />
      <span aria-hidden className="sv-hero__dots" />
      <Container className="sc-hero__grid">
        <div className="sc-hero__text">
          <nav aria-label="Breadcrumb" className="sv-enter" style={d(150)}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">{page}</span>
              </li>
            </ol>
          </nav>
          <div className="sc-hero__lead">
            <h1 id="sv-hero-title" className={h1Class(h1)} aria-label={h1}>
              <Words text={h1} accent={accent} />
            </h1>
            <p className="sv-hero__sub sv-enter" style={d(400 + words * 55)}>
              {sub}
            </p>
            {actions ? (
              <div className="sc-hero__actions sv-enter" style={d(520 + words * 55)}>
                {actions}
              </div>
            ) : null}
          </div>
        </div>
        {children}
      </Container>
    </section>
  );
}
