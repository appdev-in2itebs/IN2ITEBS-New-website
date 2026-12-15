import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homeEcosystem } from "@/content/partner-ecosystem";
import { SAP_PROFILE_URL } from "@/content/qpps";
import { SAP_LOGOS, isSapLogo, sapLogoClass, sapLogoSize } from "@/content/sap-logos";
import { partnersBand } from "@/content/home-v1";

/**
 * Partnerships (round 10, owner, 15 Dec 2026): in the place of "Why clients trust us". The same
 * partner list the old partner row and /about/partnerships/ read (content/partner-ecosystem.ts),
 * as an open grid on the navy, in the clients band's rhythm: heading left, marks right, no boxes.
 */
export function PartnershipsBand() {
  return (
    <section aria-labelledby="partners-title" className="v1 v1--navy v1-partners" data-theme="dark">
      <Container className="v1-split v1-split--4-8">
        <div className="v1-partners__head">
          <h2 id="partners-title" className="v1-h2">
            {partnersBand.heading}
          </h2>
          <Link href="/about/partnerships/" className="v1-u v1-partners__more">
            All partnerships
          </Link>
        </div>
        <ul className="v1-partners__grid" aria-label="Technology partners">
          {homeEcosystem.map((partner) => (
            <li key={partner.name}>
              <PartnerMark name={partner.name} logo={partner.logo} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/**
 * Optical sizes, as the clients grid (round 11): width grows with the square root of each file's
 * aspect so every mark covers about the same area, nudged by ink density (measured: solid marks
 * down, light ones up), at most 46px tall. Phones take 85% (home-v1.css).
 */
const MARKS: Record<string, { ratio: number; density: number; src?: string }> = {
  Microsoft: { ratio: 4.678, density: 0.387 },
  Oracle: { ratio: 7.692, density: 0.426 },
  // the cloud is knocked out of its wordmark, so the white filter would blank it: a white cloud
  // with the wordmark in the section navy instead (homepage only)
  Salesforce: { ratio: 1.426, density: 0.714, src: "/logos/partners/salesforce-mono.svg" },
  Workday: { ratio: 2.02, density: 0.213 },
  IBM: { ratio: 2.685, density: 0.375 },
  HP: { ratio: 1, density: 0.532 },
  OpenText: { ratio: 5.298, density: 0.414 },
  Qualtrics: { ratio: 2.778, density: 0.221 },
};
function markSize(ratio: number, density: number) {
  const weight = Math.min(1.05, Math.max(0.85, Math.pow(0.4 / density, 0.25)));
  const width = Math.min(64 * Math.sqrt(ratio) * weight, 156, 46 * ratio);
  return { width: Math.round(width), height: Math.round(width / ratio) };
}

/**
 * Every mark in white on the navy, except SAP's, which keep SAP's own colours and sizing rules on
 * a small white plate (content/sap-logos.ts), linking to our profile on sap.com as SAP asks.
 */
function PartnerMark({ name, logo }: { name: string; logo: string | null }) {
  if (!logo) return <span className="v1-partners__name">{name}</span>;
  if (isSapLogo(logo)) {
    const img = (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logo} alt={name} {...sapLogoSize(logo, 56)} loading="lazy" className={sapLogoClass(logo, "row")} />
    );
    return (
      <span className="v1-proof__sap">
        {logo === SAP_LOGOS.goldPartner ? (
          <a
            href={SAP_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SAP Gold Partner: our profile on sap.com (opens in a new tab)"
          >
            {img}
          </a>
        ) : (
          img
        )}
      </span>
    );
  }
  const mark = MARKS[name];
  const { width: w, height: h } = markSize(mark?.ratio ?? 3.25, mark?.density ?? 0.4);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={mark?.src ?? logo}
      alt={name}
      width={w}
      height={h}
      loading="lazy"
      decoding="async"
      className={mark?.src ? "v1-partner v1-partner--own" : "v1-partner"}
      style={{ "--mh": `${h}px` } as CSSProperties}
    />
  );
}
