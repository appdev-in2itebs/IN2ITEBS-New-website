"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { glance, pillarDiagrams } from "@/content/home-v1";

type Diagram = { destroy: () => void };
const DIAGRAM_URL = "/assets/diagrams/diagram.js";
const PINNED = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/**
 * "Our services at a glance" as pinned chapters (taste-skill moment `pinned-chapters`, one of the
 * page's two moments).
 *
 * From 1024px, with motion allowed, the section holds for about two screens of scroll. At the left:
 * the heading, the lede and the three pillars as numbered steps; the one being read is at full ink
 * with its description and links, the others are dimmed to their names, and a thin line fills with
 * the scroll. At the right: one navy frame that crossfades to the pillar's pulsing diagram
 * (taste-skill diagram.js, loaded from /public so it stays out of the bundle).
 *
 * Whether it pins is CSS alone (the PINNED query), so the server's markup never changes shape after
 * hydration. Everywhere else, every pillar stands open with its still diagram under it. Every link
 * goes to the existing service pages.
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
      const run = rect.height - window.innerHeight;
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

  // the diagrams: drawn into the frame when pinned, under each step otherwise
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const pinned = window.matchMedia(PINNED);
    let mounted: Diagram[] = [];
    let cancelled = false;
    let api: { mount: (el: Element, spec: unknown) => Diagram } | null = null;

    const draw = () => {
      mounted.forEach((d) => d.destroy());
      mounted = [];
      if (!api) return;
      const where = pinned.matches ? "frame" : "inline";
      el.querySelectorAll<HTMLElement>(`[data-dg-slot="${where}"]`).forEach((slot) => {
        const slug = slot.dataset.pillar as keyof typeof pillarDiagrams;
        mounted.push(api!.mount(slot, pillarDiagrams[slug]));
      });
    };
    const start = async () => {
      try {
        const url = DIAGRAM_URL;
        const mod = await import(/* webpackIgnore: true */ url);
        if (cancelled) return;
        api = mod.default;
        draw();
      } catch {
        // without the module each frame keeps its navy ground
      }
    };
    // the diagrams sit below the first screen: draw them once the section is near
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    pinned.addEventListener("change", draw);
    return () => {
      cancelled = true;
      io.disconnect();
      pinned.removeEventListener("change", draw);
      mounted.forEach((d) => d.destroy());
    };
  }, []);

  return (
    <section ref={section} id="services-at-a-glance" aria-labelledby="glance-title" className="v1 v1-chapters">
      <div className="v1-chapters__stage">
        <Container className="v1-chapters__grid">
          <div className="v1-chapters__text">
            <span className="v1-label">{glance.label}</span>
            <h2 id="glance-title" className="v1-h2">
              {glance.heading.before}
              {glance.heading.accent}
              {glance.heading.after}
            </h2>
            <p className="v1-lede">{glance.lede}</p>

            <div className="v1-chapters__steps">
              <span aria-hidden className="v1-chapters__rail">
                <span className="v1-chapters__rail-fill" />
              </span>
              <ol>
                {glance.pillars.map((pillar, i) => (
                  <li key={pillar.slug} className="v1-chapter" data-active={i === active ? "true" : undefined}>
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
                    <div className="v1-dgframe v1-dgframe--inline">
                      <div className="dg" data-dg-slot="inline" data-pillar={pillar.slug} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="v1-chapters__frame v1-dgframe">
            {glance.pillars.map((pillar, i) => (
              <div key={pillar.slug} className="v1-chapters__pic" data-active={i === active ? "true" : undefined}>
                <div className="dg" data-dg-slot="frame" data-pillar={pillar.slug} />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
