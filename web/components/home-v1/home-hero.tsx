import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { HeroChrome } from "@/components/sections/hero-chrome";
import { HeroGlobe } from "@/components/home-v1/hero-globe";
import { SheetScroll } from "@/components/home-v1/sheet-scroll";
import { HeroInsights } from "@/components/home-v1/hero-insights";
import type { Article } from "@/lib/cms/content";

/**
 * v1 homepage hero (December 2026 redesign, owner-approved copy, word for word).
 *
 * Navy, one screen. The copy holds the left half; the dotted globe (the page's one effect, see
 * hero-globe.tsx) fills the right, large and cut by the right and bottom edges, with arcs only
 * between the five office cities. On a phone the globe rises from the foot of the screen under
 * the copy.
 *
 * Scrolling on, the hero and the services section are one navy scene: the copy lifts away and the
 * globe drifts off and fades, leaving one solid navy behind the services (sheet-scroll.tsx). The
 * accent word "Run" keeps its colour but is set upright: no italics in the hero (owner, 16 Dec 2026).
 *
 * The newest insights stand in front of the globe at the hero's foot (hero-insights.tsx, owner,
 * 20 Dec 2026), beside the buttons, from 1024px. On phones and tablets the hero stays as it was
 * and the insights rail sits just under it (home-sections.tsx, the services scene's `lead`).
 *
 * Entrance, once, CSS only so it runs before hydration: the h1's lines rise out of their own masks
 * 80ms apart, then the sub-line and the buttons, then the globe settles in. Under
 * prefers-reduced-motion everything simply stands.
 */
const step = (n: number) => ({ "--v1-step": n }) as CSSProperties;

export function HomeHero({ insights = [] }: { insights?: Article[] }) {
  return (
    // The track holds the hero pinned for one screen of scroll (sheet-scroll.tsx).
    <div className="v1-hero-track" data-hero-track data-theme="dark">
      <section aria-labelledby="home-hero-title" className="v1 v1--navy v1-hero">
        <span aria-hidden className="v1-hero__glow" />
        <HeroGlobe />
        <HeroChrome logo="white" flat />
        <Container className="v1-hero__inner">
          <h1 id="home-hero-title" className="v1-h1">
            <span className="v1-line">
              <span className="v1-line__in" style={step(0)}>
                Change with
              </span>
            </span>{" "}
            <span className="v1-line">
              <span className="v1-line__in" style={step(1)}>
                confidence.
              </span>
            </span>{" "}
            <span className="v1-line">
              <span className="v1-line__in" style={step(2)}>
                <span className="v1-accent">Run</span> without
              </span>
            </span>{" "}
            <span className="v1-line">
              <span className="v1-line__in" style={step(3)}>
                compromise.
              </span>
            </span>
          </h1>
          <p className="v1-hero__sub v1-enter" style={step(5)}>
            500+ specialists across the globe, transforming and running the technology at the heart of your business.
          </p>
          <div className="v1-hero__foot">
            <div className="v1-hero__actions v1-enter" style={step(6)}>
              <Link href="/contact/" className="v1-btn v1-btn--primary">
                Plan your next change
              </Link>
              <Link href="/our-work/" className="v1-btn v1-btn--secondary">
                See our work
              </Link>
            </div>
            <HeroInsights insights={insights} />
          </div>
        </Container>
      </section>
      <SheetScroll />
    </div>
  );
}
