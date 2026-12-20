import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/cms/content";
import { newestFirst, toListItem } from "@/content/insights-v1";
import { heroInsights } from "@/content/home-v1";

/**
 * The newest insights, laid over the hero's globe (owner, 20 Dec 2026: "feature our recent insights
 * on the home page, in front of the globe", after McKinsey's homepage). They replace the Insights
 * band that used to sit near the foot of the page, so the same pieces are not shown twice.
 *
 * Three cards in the hero's right column (two from 1024 to 1279px), level with the headline and in
 * front of the globe, whose lower half stays in view beneath them; on a phone, under the buttons in
 * a rail that scrolls sideways. Second pass (owner, 20 Dec 2026): bigger cards, each with the
 * previous site's metallic 3D render on top and a small white panel with the heading at the bottom.
 * The art is decorative (alt=""): the heading names the piece. Renders, not photographs, so the
 * owner's no-photos rule of 14 Dec 2026 stands.
 *
 * Same source as /insights/ (content/insights.ts via the CMS), newest first. Title first, then the
 * practice and the reading time under it: no label stacked above the title.
 *
 * Entrance: the rail follows the buttons, its heading, then the cards about 70ms then 55ms apart
 * (CSS, the hero's own --v1-step timing). Scrolling on, it lifts and fades with the rest of the hero copy (sheet-scroll).
 */
const step = (n: number) => ({ "--v1-step": n }) as CSSProperties;
// the cards' entrance steps: a little closer together each time, so the three land as one movement
const CARD_STEPS = [8, 9.2, 10.1];

export function HeroInsights({ insights }: { insights: Article[] }) {
  const items = newestFirst(insights.filter((a) => !a.href).map(toListItem)).slice(0, heroInsights.count);
  if (!items.length) return null;
  return (
    <section aria-labelledby="hero-insights-title" className="v1-hi">
      <div className="v1-hi__head v1-enter" style={step(7)}>
        <h2 id="hero-insights-title" className="v1-hi__title">
          {heroInsights.heading}
        </h2>
        <Link href="/insights/" className="v1-hi__all">
          {heroInsights.link}
        </Link>
      </div>
      <ul className="v1-hi__list">
        {items.map((item, n) => (
          <li key={item.slug} className="v1-hi__item v1-enter" style={step(CARD_STEPS[n] ?? 10.1 + n)}>
            <Link href={item.href} className="v1-hi__card" data-hero-insight={item.slug}>
              <span className="v1-hi__art">
                <Image
                  src={heroInsights.art[item.slug] ?? heroInsights.fallback}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 260px, (min-width: 1024px) 280px, 78vw"
                  priority={n === 0}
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
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M4 10h12M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
