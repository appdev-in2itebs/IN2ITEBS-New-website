"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { glance } from "@/content/home-v1";
import { drawFormation } from "@/components/home-v1/services-formation";

const PINNED = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
/** the live formation: pinned beside the steps on a wide screen, held at the top on a phone */
const LIVE = "(prefers-reduced-motion: no-preference) and ((max-width: 1023px) or (min-height: 700px))";
/** how long the drawn form takes to catch up with the scroll (s): wheel steps arrive as one glide */
const FOLLOW = 0.12;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** size a canvas to its box at the screen's pixel density; returns its CSS size */
function fitCanvas(canvas: HTMLCanvasElement) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  // at most 2x, and at most about two million pixels, so a very large screen stays light to draw
  const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2e6 / Math.max(1, w * h))));
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/**
 * One pillar's form, drawn once: shown above (or beside) each pillar's words when the live
 * formation does not run (reduced motion, or a wide but short window).
 */
function FormationStill({ chapter }: { chapter: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      if (!canvas.clientWidth) return; // hidden while the live one runs
      const { ctx, w, h } = fitCanvas(canvas);
      if (ctx) drawFormation(ctx, w, h, 1, chapter);
    };
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [chapter]);
  return (
    <span className="v1-form v1-form--still" aria-hidden>
      <canvas ref={ref} />
    </span>
  );
}

/**
 * "Our services" as pinned chapters, on the hero's own navy (round 4: hero and services read as
 * one scene, in the manner of Apple's product pages). The ground is one solid navy.
 *
 * Owner, 20 Dec 2026: one continuous element that changes as you scroll, in place of the three
 * pillar pictures. The visual is now one formation of logo-mark pieces (services-formation.ts)
 * that reshapes from pillar to pillar: a field with a route to the mark (Advisory), three stacked
 * layers (Enterprise Systems), three upright sheets of points (Digital, Data & AI).
 *
 * From 1024px, with motion allowed and room, the section holds for two more screens of scroll. At
 * the left: the heading and the three pillars as numbered steps; the one being read at full white
 * with its description and links, the others dimmed to their names, and a thin line fills with the
 * scroll. At the right: the formation, scrubbed by the scroll both ways. Its pieces gather from a
 * loose cloud as the section comes up from the hero, so the scene arrives already moving.
 *
 * Phones and tablets: the formation sits under the heading and holds at the top of the screen
 * while the three pillars scroll up under it; each changes it as its name crosses the middle of
 * the space left below. Nothing is pinned or taken over: the page scrolls as usual.
 *
 * Reduced motion, or a wide but short window: nothing moves; every pillar stands open with its own
 * still form above (or beside) its words.
 *
 * Whether it pins is CSS alone (the PINNED and LIVE queries), so the server's markup never changes
 * shape after hydration. Every link goes to the existing service pages. The heading block fades up
 * once as it arrives (data-rise, read by sheet-scroll.tsx).
 *
 * Smoothness: the scroll only sets a target; one requestAnimationFrame loop eases the drawn
 * state towards it (exponential follow, FOLLOW seconds), draws one canvas, and stops when the two
 * meet or the frame is off screen. No React state changes per frame; the text's active step
 * changes three times in the whole run.
 */
export function ServicesChapters({ lead }: { lead?: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = section.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const pinned = window.matchMedia(PINNED);
    const live = window.matchMedia(LIVE);
    const frameEl = canvas.parentElement as HTMLElement;
    const fill = el.querySelector<HTMLElement>(".v1-chapters__rail-fill");
    const steps = [...el.querySelectorAll<HTMLElement>(".v1-chapter")];

    // target (from the scroll) and drawn state: enter 0..1, chapter 0..2, run progress 0..1
    const target = { e: 0, x: 0, p: 0 };
    const drawn = { e: -1, x: -1, p: -1 };
    let size = { ctx: null as CanvasRenderingContext2D | null, w: 0, h: 0 };
    let visible = false;
    let loop = 0;
    let measureFrame = 0;
    let last = 0;
    let lastActive = -1;
    let heldTop = parseFloat(getComputedStyle(frameEl).top) || 0;

    const measure = () => {
      measureFrame = 0;
      if (!live.matches) return;
      const vh = window.innerHeight;
      if (pinned.matches) {
        // wide: progress through the held section
        const rect = el.getBoundingClientRect();
        const run = rect.height - vh;
        target.p = run > 0 ? clamp(-rect.top / run) : 0;
        target.e = clamp(((vh - rect.top) / vh - 0.3) / 0.7);
        target.x = clamp(target.p * 3 - 0.5, 0, 2);
      } else {
        // phone: each pillar changes the form as its top crosses the middle of the space below it
        const band = frameEl.getBoundingClientRect();
        const line = band.bottom + (vh - band.bottom) * 0.45;
        const tops = steps.map((s) => s.getBoundingClientRect().top);
        const span = Math.max(120, Math.min(vh * 0.4, (tops[2] - tops[1]) * 0.8));
        let x = 0;
        for (let i = 1; i < tops.length; i++) x += clamp((line - (tops[i] - span / 2)) / span);
        target.x = x;
        target.p = x / 2;
        target.e = clamp((vh - band.top) / (vh * 0.55));
        // once it holds, its navy also covers the strip behind the floating header
        frameEl.toggleAttribute("data-held", band.top <= heldTop + 0.5);
      }
      kick();
    };

    const render = () => {
      if (!size.ctx || !size.w) size = fitCanvas(canvas);
      if (size.ctx && size.w) drawFormation(size.ctx, size.w, size.h, drawn.e, drawn.x);
      if (fill) fill.style.transform = `scaleY(${drawn.p.toFixed(4)})`;
      const a = Math.min(glance.pillars.length - 1, Math.floor(clamp(drawn.x + 0.5, 0, 2.999)));
      if (a !== lastActive) {
        lastActive = a;
        setActive(a);
      }
    };

    const tick = (now: number) => {
      loop = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const k = 1 - Math.exp(-dt / FOLLOW);
      let moving = false;
      for (const key of ["e", "x", "p"] as const) {
        const d = target[key] - drawn[key];
        if (drawn[key] < 0 || Math.abs(d) < 0.0008) drawn[key] = target[key];
        else {
          drawn[key] += d * k;
          moving = true;
        }
      }
      render();
      if (moving && visible) loop = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      if (!loop && visible) loop = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!measureFrame) measureFrame = requestAnimationFrame(measure);
    };
    const onResize = () => {
      size = fitCanvas(canvas);
      heldTop = parseFloat(getComputedStyle(frameEl).top) || 0;
      drawn.e = drawn.x = drawn.p = -1; // land on the new layout at once, no glide
      onScroll();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(frameEl);
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    window.addEventListener("scroll", onScroll, { passive: true });
    live.addEventListener("change", onResize);
    pinned.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(loop);
      cancelAnimationFrame(measureFrame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      live.removeEventListener("change", onResize);
      pinned.removeEventListener("change", onResize);
    };
  }, []);

  return (
    // the scene laid over the pinned hero (sheet-scroll.tsx): the latest insights, then the services
    <div className="v1 v1--navy v1-scene" data-scene data-theme="dark">
      {lead}
      <section
        ref={section}
        id="services-at-a-glance"
        aria-labelledby="glance-title"
        className="v1 v1--navy v1-chapters"
        data-theme="dark"
        data-scroll-stop
      >
        <div className="v1-chapters__stage">
          <Container className="v1-chapters__grid">
            {/* the heading rises out of its own mask (sheet-scroll.tsx watches this block) */}
            <div className="v1-chapters__text">
              <h2 id="glance-title" className="v1-h2">
                <span className="v1-mask">
                  <span className="v1-line__rise" data-rise="1">
                    {glance.heading}
                  </span>
                </span>
              </h2>
            </div>

            {/* one canvas for all three pillars: the formation (services-formation.ts). On a phone it
              sits between the heading and the pillars and holds at the top as they scroll. */}
            <div className="v1-chapters__frame v1-form" aria-hidden>
              <canvas ref={canvasRef} />
            </div>

            <div className="v1-chapters__steps" data-rise="3">
              <span aria-hidden className="v1-chapters__rail">
                <span className="v1-chapters__rail-fill" />
              </span>
              <ol>
                {glance.pillars.map((pillar, i) => (
                  <li key={pillar.slug} className="v1-chapter" data-active={i === active ? "true" : undefined}>
                    <FormationStill chapter={i} />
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
          </Container>
        </div>
      </section>
    </div>
  );
}
