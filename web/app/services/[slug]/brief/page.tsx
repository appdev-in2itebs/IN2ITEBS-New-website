import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { PrintButton } from "@/components/ui/print-button";
import { eccPrismBrief as brief, eccPrismSampleReport as report } from "@/content/ecc-prism-brief";

/**
 * The one-page ECC Prism brief and its sample report, for buyers not ready to talk yet (review
 * point 16). Content from the MD Office's website inputs of 2 December 2026
 * (content/ecc-prism-brief.ts). Only ECC Prism has a brief, so every other slug is a 404.
 *
 * It prints to a single clean page: the header, footer, chat and section bar are hidden in print
 * (globals.css, `[data-print-page]`), so "Save as PDF" in the browser gives the downloadable brief.
 */
const ROUTE = "/services/ecc-prism/brief/";

export function generateStaticParams() {
  return [{ slug: "ecc-prism" }];
}

export const dynamicParams = false;

export const metadata = pageMetadata(ROUTE, {
  title: "ECC Prism one-page brief and sample report",
  description:
    "The one-page ECC Prism brief: what the SAP ECC landscape audit analyses, the seven reports you receive, how we work, a completed PSU engagement and two pages from a sample report.",
});

export default async function EccPrismBriefPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "ecc-prism") notFound();
  return (
    <div data-print-page>
      <BreadcrumbJsonLd path={ROUTE} name="ECC Prism brief" />

      <Section tone="white" className="pt-32 md:pt-40 print:pt-0">
        <Container>
          <Reveal className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="text-sm text-foreground-muted print:hidden">
                <Link href="/services/ecc-prism/" className="text-action hover:underline">
                  ECC Prism
                </Link>{" "}
                › One-page brief
              </nav>
              <p className="label-caps mt-6 text-gold">One-page brief</p>
              <h1 className="mt-3 text-h1 font-medium">{brief.title}</h1>
              <p className="mt-4 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug text-foreground">
                {brief.promise}
              </p>
              <p className="mt-4 max-w-measure leading-relaxed text-foreground-muted">{brief.intro}</p>
            </div>
            <div className="flex w-full flex-col items-end gap-5 sm:w-auto">
              <PrintButton />
              {/* ECC Prism's hero illustration; left out of the printed page. */}
              <Image
                src="/hero/service-ecc-prism-illus.webp"
                alt=""
                width={1200}
                height={783}
                priority
                sizes="(min-width: 1024px) 26rem, 100vw"
                className="w-full max-w-[26rem] print:hidden"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 print:mt-6 print:grid-cols-2 print:gap-6">
            <Reveal className="rounded-feature border border-border-subtle bg-surface p-7 print:p-4">
              <h2 className="heading-plain text-h3 font-medium">What we analyse</h2>
              <ul className="mt-4 space-y-3">
                {brief.analyse.map((item) => (
                  <li key={item.title} className="leading-snug">
                    <span className="font-semibold text-foreground">{item.title}</span>
                    <span className="text-foreground-muted"> — {item.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="rounded-feature border border-border-subtle bg-surface p-7 print:p-4">
              <h2 className="heading-plain text-h3 font-medium">What you receive</h2>
              <ul className="mt-4 space-y-3">
                {brief.receive.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug text-foreground">
                    <Check aria-hidden size={18} className="mt-0.5 shrink-0 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-8 flex flex-wrap items-center gap-3 print:mt-4">
            <span className="label-caps mr-2 text-gold">How we work</span>
            {brief.howWeWork.map((item) => (
              <span key={item} className="rounded-full border border-border-subtle px-3 py-1.5 text-sm text-foreground">
                {item}
              </span>
            ))}
          </Reveal>

          <Reveal className="mt-8 rounded-feature bg-brand p-7 text-on-brand print:mt-4 print:p-4">
            <p className="label-caps text-gold-on-brand">Proven</p>
            <p className="mt-2 font-display text-[clamp(1.2rem,1.8vw,1.45rem)] font-medium leading-snug">
              {brief.proven}
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section id="sample-report" tone="light" className="scroll-mt-24 print:break-before-page">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="label-caps text-gold">Sample report</p>
            <h2 className="mt-3 text-h2 font-medium">Two pages from an ECC Prism report.</h2>
            <p className="mt-4 leading-relaxed text-foreground-muted">
              From the completed mining PSU engagement on the ECC Prism page, with no client name shown. Open a page to
              see it full size.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {report.pages.map((page) => (
              <Reveal key={page.src}>
                <a
                  href={page.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-feature border border-border-subtle bg-surface shadow-glass transition-shadow hover:shadow-glass-hover"
                >
                  <Image
                    src={page.src}
                    alt={page.alt}
                    width={page.width}
                    height={page.height}
                    sizes="(min-width: 1024px) 40rem, 100vw"
                    className="h-auto w-full"
                  />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 overflow-x-auto rounded-feature border border-border-subtle bg-surface">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Key findings shown in the sample report</caption>
              <thead className="bg-surface-subtle">
                <tr>
                  <th scope="col" className="label-caps px-5 py-3 text-foreground-muted">
                    Area
                  </th>
                  <th scope="col" className="label-caps px-5 py-3 text-foreground-muted">
                    Key finding in the report
                  </th>
                </tr>
              </thead>
              <tbody>
                {report.findings.map((row) => (
                  <tr key={row.area} className="border-t border-border-subtle">
                    <th scope="row" className="whitespace-nowrap px-5 py-3 font-semibold text-foreground">
                      {row.area}
                    </th>
                    <td className="px-5 py-3 text-foreground-muted">{row.finding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center gap-4 print:hidden">
            <Button href="/contact/?interest=SAP" variant="primary" withArrow>
              Talk to us about an assessment
            </Button>
            <Link
              href="/services/ecc-prism/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-action hover:underline"
            >
              Back to ECC Prism <ArrowRight aria-hidden size={16} />
            </Link>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
}
