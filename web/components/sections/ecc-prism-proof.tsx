import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { V2Section } from "@/components/sections/v2";
import { Reveal } from "@/components/motion/reveal";
import { eccPrismProof as proof, eccPrismSampleReport as report } from "@/content/ecc-prism-brief";

/**
 * ECC Prism's proof: one completed engagement, anonymised, from the MD Office's website inputs of
 * 2 December 2026 (content/ecc-prism-brief.ts), with a link to the one-page brief and sample report.
 */
export function EccPrismProof() {
  return (
    <V2Section id="proof" eyebrow={proof.eyebrow} heading={proof.heading} tone="canvas">
      <Reveal>
        <p className="max-w-measure text-lg leading-relaxed text-foreground-muted">{proof.summary}</p>
        <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand">
          {proof.proofLine}
        </p>

        <dl className="mt-8 grid gap-px overflow-hidden rounded-feature border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3">
          {proof.facts.map((fact) => (
            <div key={fact.label} className="bg-surface p-5">
              <dt className="label-caps text-gold">{fact.label}</dt>
              <dd className="mt-2 font-display text-lg font-medium leading-snug text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { label: "Challenge", text: proof.challenge },
            { label: "Scope", text: proof.scope },
            { label: "Outcome", text: proof.outcome },
          ].map((item) => (
            <div key={item.label}>
              <p className="label-caps text-gold">{item.label}</p>
              <p className="mt-2 leading-relaxed text-foreground-muted">{item.text}</p>
            </div>
          ))}
        </div>

        {/* What the engagement produced: the two sample report pages, each opening the brief. */}
        <div className="mt-10">
          <p className="label-caps text-gold">From the report</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {report.pages.map((page, index) => (
              <Link
                key={page.src}
                href="/services/ecc-prism/brief/#sample-report"
                className="group block overflow-hidden rounded-feature border border-border-subtle bg-surface shadow-glass transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
              >
                <Image
                  src={page.src}
                  alt={page.alt}
                  width={page.width}
                  height={page.height}
                  sizes="(min-width: 640px) 36rem, 100vw"
                  className="h-auto w-full"
                />
                <span className="flex items-center justify-between gap-3 px-5 py-3 text-sm font-semibold text-foreground group-hover:text-action">
                  Sample report, page {index + 1}
                  <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/services/ecc-prism/brief/"
          className="group mt-10 inline-flex min-h-12 items-center gap-3 rounded-full border border-border-strong/50 bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action"
        >
          <FileText aria-hidden size={17} />
          Read the one-page brief and a sample report
          <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </V2Section>
  );
}
