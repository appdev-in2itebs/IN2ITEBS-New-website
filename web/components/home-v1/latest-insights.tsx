import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/cms/content";
import { newestFirst, toListItem } from "@/content/insights-v1";
import { latestInsights } from "@/content/home-v1";
import { Container } from "@/components/ui/container";
import { InsightsDock } from "@/components/home-v1/insights-dock";

/**
 * The newest insights in one row, straight after the hero (owner, 25 Dec 2026: "put the tiles for
 * insights below the hero", "when you hover on a tile it becomes larger while the surrounding tiles
 * become smaller"). From 20 to 25 December they sat inside the hero, over the globe.
 *
 * Each tile keeps what the owner settled on 20 Dec 2026: the previous site's metallic 3D render on
 * top (decorative, alt=""; renders, not photographs, so the 14 Dec no-photos rule stands) and a
 * white panel with the heading below. Five in the row from 1280px, four from 1024px.
 *
 * - Hover: the row answers as one (insights-dock.tsx, home-v1.css "1b"). The tile under the pointer
 *   grows and the others give up exactly the width it takes, so the row's two edges never move.
 * - Scroll: from 1024px the row's stage is laid over the hero and held, so the tiles wait at the
 *   foot of the first screen and are carried up into their row (sheet-scroll.tsx).
 * - Phones and tablets: a row that swipes sideways, just under the hero, its heading and the tops of
 *   the tiles already in view on the first screen (owner, 26 Dec 2026).
 *
 * Same source as /insights/ (content/insights.ts via the CMS), newest first.
 */
export function LatestInsights({ insights }: { insights: Article[] }) {
  const items = newestFirst(insights.filter((a) => !a.href).map(toListItem)).slice(0, latestInsights.count);
  if (!items.length) return null;
  return (
    <section aria-labelledby="latest-insights-title" className="v1-hi" data-insights>
      {/* where the floating "scroll down" button parks: the row settled, not the section's top */}
      <span aria-hidden className="v1-hi__stop" data-scroll-stop />
      <div className="v1-hi__stage">
        <Container>
          <div className="v1-hi__head" data-insights-head>
            <h2 id="latest-insights-title" className="v1-hi__title">
              {latestInsights.heading}
            </h2>
            <Link href="/insights/" className="v1-hi__all">
              {latestInsights.link}
            </Link>
          </div>
          <InsightsDock>
            {items.map((item, n) => (
              <li key={item.slug} className="v1-hi__item">
                <div className="v1-hi__tile">
                  <Link href={item.href} className="v1-hi__card" data-insight={item.slug}>
                    <span className="v1-hi__art">
                      <Image
                        src={latestInsights.art[item.slug] ?? latestInsights.fallback}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 330px, 78vw"
                        // the first screen of a phone shows the tops of these two
                        loading={n < 2 ? "eager" : "lazy"}
                      />
                    </span>
                    <span className="v1-hi__panel">
                      <h3 className="v1-hi__name">{item.title}</h3>
                      <span className="v1-hi__foot">
                        <span className="v1-hi__meta">
                          {item.pillarName ? <span>{item.pillarName}</span> : null}
                          <span>{item.minutes} min read</span>
                        </span>
                        <span className="v1-hi__arrow" aria-hidden>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          >
                            <path d="M4 10h12M11 5l5 5-5 5" />
                          </svg>
                        </span>
                      </span>
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </InsightsDock>
        </Container>
      </div>
    </section>
  );
}
