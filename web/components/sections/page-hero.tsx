import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { heroOverride, overrideMedia } from "./hero-override";
import type { CSSProperties, ReactNode } from "react";
import { MaskedLines } from "@/components/motion/masked-lines";
import { Breadcrumb, type Crumb } from "@/components/ui/breadcrumb";

/** Inner-page hero: eyebrow + large display headline (with accent word) + subhead + CTA.
 *  Optional `media` renders a right-hand visual panel (e.g. <HeroMotif/> or a photo). */
export async function PageHero({
  eyebrow,
  headline: pageHeadline,
  accentWord: pageAccent,
  subhead: pageSubhead,
  cta = true,
  media: pageMedia,
  animate: _animate = false,
  frame: pageFrame = true,
  route,
  path,
}: {
  /** The breadcrumb after "Home", e.g. [{ label: "About" }]. */
  path?: Crumb[];
  eyebrow?: string;
  headline: string;
  accentWord?: string;
  subhead?: ReactNode;
  cta?: boolean;
  media?: ReactNode;
  /** No longer used: every hero headline now arrives line by line (option 2, 2026-11-30). Kept so
   *  existing call sites still type-check. */
  animate?: boolean;
  /** Put the media in the glass card (the default) or straight on the page. */
  frame?: boolean;
  /** This page's URL path, so an edit made in /admin/pages can replace the title, intro or picture. */
  route?: string;
}) {
  const override = await heroOverride(route);
  // An edited title replaces the whole headline, accent word included.
  const headline = override?.title ?? pageHeadline;
  const accentWord = override?.title ? undefined : pageAccent;
  const subhead = override?.intro ?? pageSubhead;
  const media = overrideMedia(override, pageMedia);
  const frame = override?.imageKey ? false : pageFrame;
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-canvas pt-36 pb-20 md:pt-44 md:pb-28">
      <div aria-hidden className="hero-ambient pointer-events-none absolute inset-0" />
      {/* The container is positioned after the ambient layer, so it already paints above it. It must not
          carry a z-index: that would open a stacking context and stop a frameless logo (HeroImage,
          mix-blend-multiply) from blending with the canvas behind it. */}
      <Container className="relative w-full">
        <div className={cn(media && "grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
          <Reveal className="flex max-w-4xl flex-col gap-6">
            {/* Option 2 hero choreography (globals.css, `.hero-lines`): rule, breadcrumb and
                eyebrow, the headline's lines from their masks, then the subhead and button. */}
            <div className="flex flex-col gap-4">
              <span aria-hidden className="hero-rule" />
              {path?.length || eyebrow ? (
                <div className="hero-fade flex flex-col gap-4" style={{ "--hero-fade-delay": "60ms" } as CSSProperties}>
                  {path?.length ? <Breadcrumb items={path} /> : null}
                  {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
                </div>
              ) : null}
            </div>
            <h1 className="text-display font-display font-medium">
              <MaskedLines text={headline} accent={accentWord} />
            </h1>
            {subhead ? (
              <p
                className="hero-fade max-w-measure text-lg leading-relaxed text-foreground-muted md:text-xl"
                style={{ "--hero-fade-delay": "650ms" } as CSSProperties}
              >
                {subhead}
              </p>
            ) : null}
            {cta ? (
              <div className="hero-fade pt-2" style={{ "--hero-fade-delay": "760ms" } as CSSProperties}>
                <Button href={site.primaryCta.href} variant="primary" withArrow>
                  {site.primaryCta.label}
                </Button>
              </div>
            ) : null}
          </Reveal>
          {media ? (
            // The picture's own entrance is the curtain on `.hero-media`; it does not also travel.
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <div className={cn("aspect-[3/2] w-full lg:aspect-[4/3]", frame && "glass-elevated rounded-feature p-2")}>
                {media}
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
