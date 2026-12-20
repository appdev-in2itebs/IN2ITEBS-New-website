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
 * Third pass (owner, 20 Dec 2026: "refine the design and the animations from sites that do something
 * similar"). After McKinsey's homepage, the newest piece leads: a larger card with its standfirst,
 * the next two stacked beside it as smaller cards with the art at their side. BCG's and Accenture's
 * featured cards informed the motion, none of their code or assets.
 *
 * Entrance, once, CSS only so it runs before hydration (home-v1.css, "1b"): each card docks in
 * front of the globe, rising 28px from 0.97 scale on the hero's ease, while its art is revealed
 * upwards inside the frame; lead first with the heading, the other two 90ms then 60ms after. Scrolling on, it lifts and fades with the rest of the hero copy (sheet-scroll).
 */
const step = (n: number) => ({ "--v1-step": n }) as CSSProperties;
// the cards' entrance steps (x 60ms): the lead with the heading, then the two beside it 90ms and
// 60ms apart, so the three land as one movement
const CARD_STEPS = [7.6, 9.1, 10.1];

/**
 * `variant`: "hero" sits in the hero beside the buttons (1024px and up); "below" is the phone and
 * tablet rail just under the hero (owner, 20 Dec 2026), placed at the top of the services scene.
 * CSS shows one of the two at any width; the other is display: none, so it is out of the
 * accessibility tree and its images never load.
 */
export function HeroInsights({ insights, variant = "hero" }: { insights: Article[]; variant?: "hero" | "below" }) {
  const items = newestFirst(insights.filter((a) => !a.href).map(toListItem)).slice(0, heroInsights.count);
  if (!items.length) return null;
  const titleId = `${variant}-insights-title`;
  return (
    <section aria-labelledby={titleId} className="v1-hi">
      <div className="v1-hi__head v1-enter" style={step(7)}>
        <h2 id={titleId} className="v1-hi__title">
          {heroInsights.heading}
        </h2>
        <Link href="/insights/" className="v1-hi__all">
          {heroInsights.link}
        </Link>
      </div>
      <ul className="v1-hi__list">
        {items.map((item, n) => (
          <li
            key={item.slug}
            className={n === 0 ? "v1-hi__item v1-hi__item--lead" : "v1-hi__item"}
            style={step(CARD_STEPS[n] ?? 10.1 + n)}
          >
            <Link href={item.href} className="v1-hi__card" data-hero-insight={item.slug}>
              <span className="v1-hi__art">
                <span className="v1-hi__art-in">
                  <Image
                    src={heroInsights.art[item.slug] ?? heroInsights.fallback}
                    alt=""
                    fill
                    sizes={n === 0 ? "(min-width: 1024px) 440px, 78vw" : "(min-width: 1024px) 200px, 78vw"}
                  />
                </span>
              </span>
              <span className="v1-hi__panel">
                <h3 className="v1-hi__name">{item.title}</h3>
                {n === 0 && item.standfirst ? <span className="v1-hi__stand">{item.standfirst}</span> : null}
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
