"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { glance, pillarPhotos } from "@/content/home-v1";
import { HALFTONE } from "@/components/home-v1/sheet-scroll";

const PINNED = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/**
 * "Our services at a glance" as pinned chapters, on the hero's own navy (round 4: hero and
 * services read as one scene, in the manner of Apple's product pages).
 *
 * From 1024px, with motion allowed, the section holds for about 2.7 screens of scroll: two for
 * the pillars, 0.7 for the halftone, where white dots grow from below until the screen is white
 * and the logos band carries on with no seam (sheet-scroll.tsx). At the left:
 * the heading, the lede and the three pillars as numbered steps; the one being read is at full
 * white with its description and links, the others dimmed to their names, and a thin line fills
 * with the scroll. At the right: one frame with a photograph of the kind of work each pillar covers;
 * the next photograph crossfades in and settles from 1.04 to 1, and a navy foot carries the
 * pillar's number. No caption on the photograph.
 *
 * Whether it pins is CSS alone (the PINNED query), so the server's markup never changes shape after
 * hydration. Everywhere else, every pillar stands open with its photograph above its text. Every
 * link goes to the existing service pages. The heading block fades up once as it arrives and the
 * frame scales in with the scroll (data-rise and data-frame, read by sheet-scroll.tsx).
 */
export function ServicesChapters() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // progress through the held section -> active step
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const pinned = window.matchMedia(PINNED);
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!pinned.matches) return;
      const rect = el.getBoundingClientRect();
      // the last screen of the held section is the halftone into the white logos band (sheet-scroll.tsx)
      const run = rect.height - (1 + HALFTONE) * window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -rect.top / run)) : 0;
      // the rail reads the progress straight from a custom property on itself: no re-render
      el.querySelector<HTMLElement>(".v1-chapters__rail")?.style.setProperty("--v1-p", p.toFixed(4));
      setActive(Math.min(glance.pillars.length - 1, Math.floor(p * glance.pillars.length * 0.999)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    pinned.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      pinned.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section
      ref={section}
      id="services-at-a-glance"
      aria-labelledby="glance-title"
      className="v1 v1--navy v1-chapters"
      data-theme="dark"
    >
      <div className="v1-chapters__stage">
        <canvas aria-hidden className="v1-halftone" />
        <Container className="v1-chapters__grid">
          <div className="v1-chapters__text">
            {/* the heading's two lines rise out of their own masks, 70ms of scroll apart */}
            <h2 id="glance-title" className="v1-h2">
              <span className="v1-mask">
                <span className="v1-line__rise" data-rise="1">
                  From strategy
                </span>
              </span>{" "}
              <span className="v1-mask">
                <span className="v1-line__rise" data-rise="2">
                  to steady state.
                </span>
              </span>
            </h2>
            <p className="v1-lede" data-rise="3">
              {glance.lede}
            </p>

            <div className="v1-chapters__steps" data-rise="4">
              <span aria-hidden className="v1-chapters__rail">
                <span className="v1-chapters__rail-fill" />
              </span>
              <ol>
                {glance.pillars.map((pillar, i) => (
                  <li key={pillar.slug} className="v1-chapter" data-active={i === active ? "true" : undefined}>
                    <span className="v1-photo v1-photo--inline">
                      <Image
                        src={pillarPhotos[pillar.slug]}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="v1-photo__img"
                      />
                    </span>
                    <h3 className="v1-chapter__title">
                      <span className="v1-chapter__num" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Link href={pillar.href}>{pillar.name}</Link>
                    </h3>
                    <div className="v1-chapter__more">
                      <p className="v1-chapter__body">{pillar.body}</p>
                      <ul className="v1-chapter__links">
                        {pillar.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="v1-u">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href={pillar.href} className="v1-more">
                        Explore {pillar.name}
                      </Link>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="v1-chapters__frame" data-frame aria-hidden>
            {glance.pillars.map((pillar, i) => (
              <div key={pillar.slug} className="v1-chapters__pic" data-active={i === active ? "true" : undefined}>
                <Image
                  src={pillarPhotos[pillar.slug]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 56vw, 1px"
                  className="v1-photo__img"
                />
                <span className="v1-chapters__num">{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
        </Container>
      </div>
      {/* on a phone or tablet, the ground simply brightens to white over the section's foot */}
      <span aria-hidden className="v1-dawn-foot" />
    </section>
  );
}
