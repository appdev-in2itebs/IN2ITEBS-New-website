import type { CSSProperties } from "react";
import { Showcase } from "@/components/showcase/showcase";
import { Arrow } from "@/components/services-v1/parts";
import type { StoryCard } from "@/content/story-cards";
import "./story-shelf.css";

/** The figure's size as a share of the card's width: "18%" at full size, "About 11,000" a little less. */
const fit = (figure: string) => Math.min(0.165, 1.6 / figure.length).toFixed(3);

/**
 * Beside the Our work headline: a shelf of client stories, one from each industry (owner,
 * 26 Dec 2026: "scrollable and moving ... some creative and smooth design for showcasing the latest
 * client stories"). The story in front stands open, in the site's one client-story format (the
 * figure, what it counts, the client). The rest stand beside it as slim spines, and the light moves
 * along the shelf: as one story folds away, the next unfolds in its place.
 */
export function StoryShelf({ label, stories }: { label: string; stories: StoryCard[] }) {
  return (
    <Showcase
      label={label}
      noun="story"
      className="ow-shelf"
      items={stories.map((s) => ({
        key: s.slug,
        href: s.href,
        name: s.client,
        card: (
          <>
            <span className="ow-shelf__spine" aria-hidden>
              <span>{s.client}</span>
            </span>
            <span className="ow-shelf__open">
              <span className="ow-shelf__in">
                <span className="sv-card__figure" style={{ "--fit": fit(s.figure) } as CSSProperties}>
                  {s.figure}
                </span>
                <span className="sv-card__detail">{s.detail}</span>
                <span className="sv-card__foot">
                  <span>
                    <span className="sv-card__client">{s.client}</span>
                    <span className="sv-card__service">{s.sector}</span>
                  </span>
                  <Arrow />
                </span>
              </span>
            </span>
          </>
        ),
      }))}
    />
  );
}
