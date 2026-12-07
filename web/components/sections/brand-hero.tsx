"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { HeroStreams } from "@/components/sections/hero-streams";
import { HeroVideos } from "@/components/sections/hero-videos";
import { SPLASH_DONE } from "@/components/layout/page-loader";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroChrome } from "@/components/sections/hero-chrome";
import { cn } from "@/lib/utils";
import { homeHeroSlides, type HeroSlide } from "@/content/home-hero";

/** Milliseconds each slide holds before the next one fades in. */
const INTERVAL = 4500;
// The `leaving`/`next` slide machinery went with the video on 18 November 2026. It existed to keep
// the outgoing clip mounted under the arriving one and to preload the next frame sequence; the copy
// itself cross-fades on `isActive` in CSS and never needed it. One piece of state, not three.

const slideContentVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

/** One settle for every piece of the slide, so they arrive from different sides on one clock. */
const ENTER = { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const };

/**
 * The copy converges on the centre from four directions (owner, 2026-09-18): the label and the
 * first headline line drop in from above, the second line comes in from the left, the lead rises
 * from below, and the two calls to action close in from either side. The section is
 * `overflow-hidden`, which is what keeps the sideways travel from widening the page.
 */
const enterVariants = {
  top: {
    hidden: { opacity: 0, y: -46, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: ENTER },
  },
  left: {
    hidden: { opacity: 0, x: -72, filter: "blur(10px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: ENTER },
  },
  right: {
    hidden: { opacity: 0, x: 72, filter: "blur(10px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: ENTER },
  },
  bottom: {
    hidden: { opacity: 0, y: 46, scale: 0.985, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: ENTER },
  },
  /* The two buttons travel a shorter distance than the headline: at the same 72px they read as
     sliding rather than closing in. */
  ctaLeft: {
    hidden: { opacity: 0, x: -44, filter: "blur(8px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: ENTER },
  },
  ctaRight: {
    hidden: { opacity: 0, x: 44, filter: "blur(8px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: ENTER },
  },
  /* The row itself does not move; it only passes the state down and spaces the two buttons. */
  ctaRow: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  },
} satisfies Record<string, Variants>;

/** Under `prefers-reduced-motion` nothing travels; the same pieces simply fade up in order. */
// Every property the travelling variants set is reset here too. The first render cannot know the
// visitor's motion setting, so the copy starts in the travelling "hidden" state (blurred, offset);
// a variant that only named `opacity` left that blur in place for good, and under reduced motion
// the headline and buttons stayed unreadable (found 1 Dec 2026).
const settled = { x: 0, y: 0, scale: 1, filter: "blur(0px)" };
const staticVariants: Variants = {
  hidden: { opacity: 0, ...settled },
  visible: { opacity: 1, ...settled, transition: { duration: 0.3 } },
};

/**
 * Full-screen brand hero: a five-slide carousel of copy on navy, with a drawn ground.
 * Enhanced with staggered Framer Motion text animations, crisp legibility shadows,
 * and interactive slide indicators.
 */
export function BrandHero({ slides = homeHeroSlides }: { slides?: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [rotating, setRotating] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [focused, setFocused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  /** The copy holds its entrance until the loading splash over it starts to clear. */
  const [entered, setEntered] = useState(false);
  const enter = (role: keyof typeof enterVariants): Variants => (reduced ? staticVariants : enterVariants[role]);

  useEffect(() => {
    if (document.documentElement.dataset.splash === "done") {
      setEntered(true);
      return;
    }
    const begin = () => setEntered(true);
    window.addEventListener(SPLASH_DONE, begin);
    // A route that does not render the splash must not leave the hero waiting for a signal that
    // never comes, so the entrance starts on its own shortly after mount.
    const fallback = setTimeout(begin, 1200);
    return () => {
      window.removeEventListener(SPLASH_DONE, begin);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setRotating(!reduced.matches);
    apply();
    reduced.addEventListener("change", apply);
    // The copy's entrance runs once per slide. Scrolling back up to the hero does not replay it:
    // animations play on the way down only (owner's request, 24 November 2026). The observer still
    // tracks whether the hero is on screen so the slide rotation pauses while it is not.
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    return () => {
      reduced.removeEventListener("change", apply);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!rotating || offscreen || focused) return;
    const timer = setInterval(() => {
      if (document.hidden || document.documentElement.dataset.motionPaused === "true") return;
      // Held still while the admin's visual editor is editing the page.
      if (document.documentElement.classList.contains("ve-edit")) return;
      setActive((current) => (current + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [rotating, offscreen, focused, slides.length]);

  return (
    <section
      ref={root}
      data-brand-hero
      aria-labelledby="home-hero-title"
      aria-roledescription="carousel"
      aria-live="off"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false);
      }}
      className="theme-on-brand relative flex min-h-[max(26rem,calc(100svh-var(--client-band-height)))] overflow-hidden bg-brand pt-20 text-on-brand [--client-band-height:6.5rem] md:pt-24 md:[--client-band-height:7.25rem]"
    >
      {/*
        THE GROUND, WHICH USED TO BE FORTY-TWO MEGABYTES OF VIDEO.

        Five AI-generated clips played as flip-book stills: 1,200 WebP frames, stylised offices
        with our logo on walls that do not exist, and the generator's watermark deliberately
        removed. Three problems stacked — a likely breach of the provider's terms, a synthetic
        office presented as ours on a site whose argument is that its claims are checkable, and a
        visual style buyers increasingly recognise on sight.

        What replaced it is the claim itself, set large on navy, with the real client logos
        directly beneath in the next band. That is the stronger move regardless of the licence
        question: the proof is companies that actually bought from us, not an office we rendered.

        The quiet figure behind it is drawn, not photographed — the same vocabulary as the
        diagrams, at a few hundred bytes. See components/sections/hero-figure.tsx.
      */}
      {/*
        25 November 2026: the generated homepage picture (four people at a console, seen from
        behind, nobody identifiable; registered in content/image-licences.ts) sits behind the
        claim the way the live site's hero frames did, under a navy wash so the words stay first.
        The drawn figure stays underneath it as the fallback while the picture loads.
      */}
      {/* 27 November 2026: the owner chose the "Converged Streams" background (sample C of four):
          light flowing in from both sides into one core, the picture of "Converged Intelligence".
          It replaces the faint drawn squares. See components/sections/hero-streams.tsx. */}
      <HeroStreams className="pointer-events-none absolute inset-0 h-full w-full" />
      <HeroVideos slides={slides} active={active} reduced={Boolean(reduced)} />
      <div aria-hidden className="hero-ambient pointer-events-none absolute inset-0" />

      <HeroChrome />

      <Container className="relative z-10 flex flex-1 flex-col justify-center gap-10 py-4 md:py-6">
        <div className="mx-auto grid w-full max-w-[56rem] text-center">
          {slides.map((item, index) => {
            const isActive = index === active;
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <div
                key={item.id}
                data-hero-slide={index}
                data-active={isActive ? "true" : undefined}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={cn(
                  "col-start-1 row-start-1 transition-opacity duration-500 ease-out motion-reduce:transition-none",
                  isActive ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                <motion.div
                  key={`content-${item.id}-${isActive}`}
                  variants={slideContentVariants}
                  initial="hidden"
                  animate={isActive && entered ? "visible" : "hidden"}
                  className="flex flex-col items-center"
                >
                  <motion.p
                    variants={enter("top")}
                    className={cn("text-xs font-semibold uppercase tracking-[0.22em] text-on-brand/85 sm:text-sm")}
                  >
                    {item.label}
                  </motion.p>

                  <Heading
                    id={index === 0 ? "home-hero-title" : undefined}
                    className="heading-plain mx-auto mt-[clamp(0.75rem,2.5svh,1.5rem)] max-w-[22ch] text-balance text-[clamp(2rem,min(5vw,7.5svh),4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-on-brand"
                  >
                    {item.heading.map((line, lineIndex) => (
                      <motion.span
                        key={line}
                        variants={enter(lineIndex === 0 ? "top" : "left")}
                        className="block text-on-brand"
                      >
                        {line}
                      </motion.span>
                    ))}
                  </Heading>

                  <motion.p
                    variants={enter("bottom")}
                    className="mx-auto mt-[clamp(0.75rem,2.5svh,1.75rem)] max-w-[56ch] text-base leading-relaxed text-on-brand/85 md:text-[clamp(1rem,2.4svh,1.25rem)]"
                  >
                    {item.body}
                  </motion.p>

                  <motion.div
                    variants={enter("ctaRow")}
                    className="mt-[clamp(1rem,3.5svh,2.5rem)] flex flex-wrap items-center justify-center gap-4"
                  >
                    <motion.div variants={enter("ctaLeft")}>
                      <Button href={item.cta.href} withArrow>
                        {item.cta.label}
                      </Button>
                    </motion.div>
                    <motion.div variants={enter("ctaRight")}>
                      <Link
                        href={item.secondary.href}
                        className="inline-flex min-h-12 items-center gap-3 rounded-full border border-glass/40 bg-glass/40 px-5 text-sm font-semibold text-on-brand backdrop-blur-md transition-all duration-300 hover:border-glass/80 hover:bg-glass/80 hover:text-on-brand"
                      >
                        {item.secondary.label} <ArrowRight size={17} aria-hidden />
                      </Link>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
