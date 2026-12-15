import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow } from "@/components/services-v1/parts";
import type { FlagshipSeries } from "@/content/insights-v1";

/**
 * A slot for a flagship series (a recurring report or a named run of pieces). It renders nothing
 * until content/insights-v1.ts holds an entry, so the page never shows a placeholder.
 */
export function FlagshipSlot({ series }: { series: FlagshipSeries | null }) {
  if (!series) return null;
  return (
    <section aria-labelledby="iv-flagship" className="sv sv--navy iv-flagship" data-theme="dark">
      <Container>
        <Link href={series.href} className="iv-flagship__card" data-sv-reveal>
          <span className="iv-flagship__label">Flagship series{series.edition ? ` · ${series.edition}` : ""}</span>
          <h2 id="iv-flagship" className="sv-h2">
            {series.name}
          </h2>
          <p className="sv-lede">{series.line}</p>
          <span className="iv-flagship__more">
            Read the series
            <Arrow />
          </span>
        </Link>
      </Container>
    </section>
  );
}
