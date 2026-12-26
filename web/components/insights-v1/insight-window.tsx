import Image from "next/image";
import { Showcase } from "@/components/showcase/showcase";
import { Arrow } from "@/components/services-v1/parts";
import { latestInsights } from "@/content/home-v1";
import type { InsightListItem } from "@/content/insights-v1";
import "./insight-window.css";

/**
 * Beside the Insights headline: the newest pieces, in a window their artwork glides through (owner,
 * 26 Dec 2026: "scrollable and moving", as on Our work). It is the homepage's insight tile at hero
 * size, with the same metal renders over a white panel. The frame stays where it is; the pieces
 * travel, small and pale at the two edges, full size in the light at the middle, and the words below
 * change with them.
 */
export function InsightWindow({ items }: { items: InsightListItem[] }) {
  return (
    <Showcase
      label={latestInsights.heading}
      noun="article"
      className="iv-window"
      back={items.length / 2}
      seen={2}
      items={items.map((item, i) => ({
        key: item.slug,
        href: item.href,
        name: item.title,
        card: (
          <>
            <span className="iv-window__art">
              <Image
                src={latestInsights.art[item.slug] ?? latestInsights.fallback}
                alt=""
                fill
                sizes="(min-width: 1024px) 28vw, 64vw"
                // the piece in front and its two neighbours are in view from the start
                loading={i < 2 || i === items.length - 1 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                draggable={false}
              />
            </span>
            <span className="iv-window__text">
              <span className="iv-window__title">{item.title}</span>
              <span className="iv-window__foot">
                <span className="iv-window__meta">
                  {item.pillarName ? <span>{item.pillarName}</span> : null}
                  <span>
                    {item.dateText}, {item.minutes} min read
                  </span>
                </span>
                <Arrow />
              </span>
            </span>
          </>
        ),
      }))}
    />
  );
}
