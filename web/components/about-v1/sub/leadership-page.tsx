import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHero } from "@/components/about-v1/sub/parts";
import { LeaderTiles } from "@/components/about-v1/sub/leader-tiles";
import { leadershipClosing, leadershipHero } from "@/content/about-sub";
import type { Leader } from "@/content/types";
import "@/components/about-v1/leadership-v1.css";

/**
 * Leadership (v2, 19 December 2026). A compact navy header, then every leader as a tile on one
 * grid (owner: a tile layout like a people directory, every portrait on white). The header is
 * short so the first screen shows the people (owner, 19 Dec: "too blank"), and it ends above the
 * tiles with no overlap (owner, 20 Dec). The full bio opens from each tile; see leader-tiles.tsx.
 */
export function LeadershipPage({ leaders }: { leaders: Leader[] }) {
  return (
    <>
      <SvMotion />
      <SubHero
        page="leadership"
        h1={leadershipHero.h1}
        accent={leadershipHero.accent}
        sub={leadershipHero.sub}
        className="ld-hero"
      />

      <section aria-label="Our leaders" className="sv sv--off ld-section">
        <Container>
          <LeaderTiles leaders={leaders} />
        </Container>
      </section>

      <AboutMore current="leadership" />
      <SvClosing
        heading={leadershipClosing.heading}
        accent={leadershipClosing.accent}
        body={leadershipClosing.body}
        secondary={{ label: "Contact", href: "/contact/" }}
      />
    </>
  );
}
