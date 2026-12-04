import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { capabilities, capabilityExpires, capabilityReviewed, longDate } from "@/content/capability-status";
import { qualifiedPackages, SAP_PROFILE_URL } from "@/content/qpps";

/**
 * "WHAT ONLY WE CAN SAY" — the homepage's proof block.
 *
 * ── THE PROBLEM THIS SOLVES ──────────────────────────────────────────────────────────────────
 * The homepage described capability for eleven bands and never once made a claim a competitor
 * could not also make. Every sentence on it — "deep SAP expertise", "trusted delivery partner",
 * "global footprint" — is true, and is also on the homepage of every firm we lose to. A claim
 * that anyone can make is not positioning; it is wallpaper.
 *
 * ── THE TEST EVERY LINE HERE HAS TO PASS ─────────────────────────────────────────────────────
 * A line earns a place in this band only if a competitor with fifty thousand consultants
 * *structurally cannot* put it on their own site. Not "would not" — could not. That is a much
 * harder test than it sounds, and it is why there are three lines and not ten.
 *
 *   "We publish what we cannot do"      — a firm that bids everything cannot publish a no.
 *   "Our claims expire"                 — needs a build that fails, not a promise that doesn't.
 *   "SAP describes our packages, not us" — needs SAP to have actually done it.
 *
 * Marketing superlatives fail this test by construction, which is the point: there is nothing in
 * this band to write, only things to have already done.
 *
 * A fourth line — a public corrections log — was built and then withdrawn on the Managing
 * Director's call. Worth remembering why, because the idea will come back: publishing your own
 * errata is commercially asymmetric in a way the other three are not. The register and the expiry
 * date cost nothing to maintain once the discipline exists; an errata page costs something every
 * time it is honest, and that cost lands on whoever has to approve the entry. Three lines that
 * hold is worth more than four where one is quietly stopped being updated.
 *
 * ── WHY THE NUMBERS ARE COMPUTED, AND THE DATES ARE NOT ──────────────────────────────────────
 * Every figure here is counted from the file it describes. Nobody can update the register and
 * leave this band claiming the old number, because the band does not hold a number — it holds a
 * `.filter().length`. If that makes a line read worse one day ("two capabilities we don't do"
 * rather than eleven), the worse-reading version is the honest one and the band should say it.
 *
 * The dates are the opposite case and are deliberately NOT relative. "Checked 12 days ago" is
 * computed at build time on a statically generated page, so it goes on saying twelve for as long
 * as nobody rebuilds — a line that starts lying quietly, on the one band whose entire subject is
 * not doing that. Two fixed dates stay true. See `capabilityExpires` in content/capability-status.ts.
 * ─────────────────────────────────────────────────────────────────────────────────────────────
 */

export function HomeManifesto() {
  const aheadCount = capabilities.filter((c) => c.status === "ahead").length;

  const claims = [
    {
      claim: "We publish what we cannot do.",
      body: `Our capability register carries four statuses, and one of them is “Ahead of us” — we do not do this, and if you need it we will point you at someone who does. ${aheadCount} ${aheadCount === 1 ? "capability sits" : "capabilities sit"} under it today.`,
      href: "/about/where-we-stand/",
      label: "Read the register",
    },
    {
      claim: "Our claims expire.",
      body: `Every line in that register carries the date a person last checked it against delivery evidence. It was checked on ${longDate(capabilityReviewed)}. If nobody checks it again by ${longDate(capabilityExpires)}, this site stops building — a rule in the build, not a promise in a paragraph.`,
      href: "/about/where-we-stand/#upkeep",
      label: "How it is kept",
    },
    {
      claim: "SAP describes our packages. We don’t.",
      body: `${qualifiedPackages.length} partner-packaged solutions that SAP reviewed and listed on our partner profile, in SAP’s own wording. You can read every one of them on sap.com without asking us for anything.`,
      href: SAP_PROFILE_URL,
      label: "Our SAP profile",
      external: true,
    },
  ];

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="theme-on-brand relative isolate overflow-hidden bg-brand py-20 text-on-brand md:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient opacity-70" />
      <div
        aria-hidden
        className="ambient-orb pointer-events-none absolute -right-20 top-10 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-[140px]"
      />
      <Container className="relative">
        {/* The right of the heading row carries an illustration of the band's point: three panels,
            one per claim (the register with its tagged row, the dated check, the SAP-listed
            certificate), being checked with a magnifying glass. Flat style in light colours so it
            reads on navy; Firefly Image 5, cut out solid (scripts/dark-cutout.mjs). Owner, 1 Dec 2026,
            replacing the 27 Nov open cube. */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="max-w-[46ch] lg:col-span-7">
            <span className="label-caps text-gold-on-brand">What only we can say</span>
            <h2 id="manifesto-heading" className="heading-plain mt-6 font-display text-band font-medium">
              Three claims you can check without asking us.
            </h2>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-on-brand/75">
              Every firm in this market says it is honest. These are the three places you can test whether we are, and
              each one links to the thing itself rather than to a page about it.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <Image
              src="/hero/manifesto-claims-check.webp"
              alt=""
              width={1155}
              height={898}
              sizes="(min-width: 1024px) 34vw, 90vw"
              // Served as the file itself: it is already a small WebP cut-out, and on the demo server the
              // resizer stalled on one width (750) of it, so 1.5x screens were left with an empty column.
              unoptimized
              className="mx-auto h-auto w-full max-w-[22rem] drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)] sm:max-w-[26rem] lg:max-w-[32rem]"
            />
          </Reveal>
        </div>

        {/* Three across, not two: at two columns the third claim sits alone on its own row with a
            blank beside it, which reads as a card somebody forgot to write. */}
        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-feature bg-on-brand/15 md:grid-cols-3">
          {claims.map((c, i) => (
            <StaggerItem key={c.claim} className="h-full">
              <div className="flex h-full flex-col bg-brand p-8 md:p-10">
                <span aria-hidden className="font-display text-sm font-semibold text-gold-on-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.01em] text-on-brand">
                  {c.claim}
                </h3>
                <p className="mt-5 flex-1 text-base leading-relaxed text-on-brand/75">{c.body}</p>
                {c.external ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-on-brand underline-offset-4 hover:underline"
                  >
                    {c.label}
                    <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <Link
                    href={c.href}
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-on-brand underline-offset-4 hover:underline"
                  >
                    {c.label}
                    <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
