import Link from "next/link";
import { Container } from "@/components/ui/container";
import { HeroChrome } from "@/components/sections/hero-chrome";

/**
 * v1 homepage hero (December 2026 redesign, owner-approved copy).
 *
 * One static screen on flat navy: no carousel, no video, no canvas, no auto-rotation. The ground
 * carries a quiet pattern of the logo's two triangles in Light Blue at low opacity, drawn inline so
 * it costs no image request. Photography is decided later.
 *
 * The copy rises in once after the splash (CSS only, so it runs before hydration and rests under
 * prefers-reduced-motion). The old BrandHero stays in the codebase for the builder.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="v1 v1--navy v1-hero">
      <HeroPattern />
      <HeroChrome logo="light-blue" />
      <Container className="w-full">
        <h1 id="home-hero-title" className="v1-h1 v1-enter">
          <span className="block">Change with confidence.</span>{" "}
          <span className="block">
            <em className="v1-accent">Run</em> without compromise.
          </span>
        </h1>
        <p className="v1-hero__sub v1-enter" style={{ "--v1-step": 1 } as React.CSSProperties}>
          500+ specialists across the globe, transforming and running the technology at the heart of your business.
        </p>
        <div className="v1-hero__actions v1-enter" style={{ "--v1-step": 2 } as React.CSSProperties}>
          <Link href="/contact/" className="v1-btn v1-btn--primary">
            Plan your next change
          </Link>
          <Link href="/case-studies/" className="v1-btn v1-btn--secondary">
            See our work
          </Link>
        </div>
      </Container>
    </section>
  );
}

/**
 * The logo mark is a square cut on its diagonal into two right triangles. The pattern repeats that
 * pair on a loose grid, the upper triangle a touch stronger than the lower, as in the mark itself.
 */
function HeroPattern() {
  return (
    <svg aria-hidden focusable="false" className="v1-hero__pattern" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="v1-hero-tri" width="128" height="128" patternUnits="userSpaceOnUse">
          <path d="M16 16H64L16 64Z" fill="currentColor" fillOpacity="0.08" />
          <path d="M70 70V112H28Z" fill="currentColor" fillOpacity="0.045" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#v1-hero-tri)" />
    </svg>
  );
}
