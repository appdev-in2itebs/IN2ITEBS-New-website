import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { site } from "@/content/site";
import type { ReactNode } from "react";

const defaultHeading = "Your transformation starts with a conversation.";

export function CtaSection({
  eyebrow = "Let's begin",
  heading,
  body = "Tell us where you want to go. We'll bring the platforms, the people and the proof—and map your first move in a single conversation.",
  ctaLabel = site.primaryCta.label,
  ctaHref = site.primaryCta.href,
}: {
  eyebrow?: string;
  heading?: ReactNode;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-canvas py-24 text-foreground md:py-32">
      <div aria-hidden className="absolute inset-0 section-tint-b" />
      <div
        aria-hidden
        className="ambient-orb ambient-orb-c absolute -right-24 top-10 h-80 w-80 rounded-full bg-action/[0.10] blur-[100px]"
      />
      <Container className="relative">
        {/* The closing panel in navy with fine beams of light crossing it slowly, the heading rising
            word by word (owner's pick, 1 December 2026, round 3 of the section review): a clear
            end to the page rather than one more pale card. */}
        <div className="theme-on-brand relative isolate overflow-hidden rounded-feature bg-brand p-8 text-on-brand md:p-14">
          <div aria-hidden className="cta-beams pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute -right-[10%] -top-1/3 -z-10 h-[140%] w-3/5 rounded-full bg-[radial-gradient(closest-side,oklch(var(--color-gold)/0.28),transparent)]"
          />
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-on-brand">{eyebrow}</p>
              <h2 className="heading-plain mt-6 max-w-[17ch] text-band font-medium">
                {typeof (heading ?? defaultHeading) === "string" ? (
                  <Words variant="rise">{(heading ?? defaultHeading) as string}</Words>
                ) : (
                  heading
                )}
              </h2>
            </div>

            <div className="border-t border-on-brand/20 pt-7 lg:col-span-5">
              <p className="max-w-[48ch] text-base leading-relaxed text-on-brand/80">{body}</p>
              <div className="mt-7 flex flex-col items-start gap-5">
                <Button href={ctaHref} variant="on-dark" withArrow>
                  {ctaLabel}
                </Button>
                <p className="text-sm text-on-brand/75">
                  Prefer email?{" "}
                  <a
                    href={`mailto:${site.primaryEmail}`}
                    className="inline-block min-h-6 font-semibold text-on-brand underline decoration-gold-on-brand/50 underline-offset-4 hover:decoration-gold-on-brand"
                  >
                    {site.primaryEmail}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
