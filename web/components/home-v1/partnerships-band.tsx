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
  // Salesforce's cloud is knocked out of its wordmark, so the white filter would blank it: the
  // homepage uses a white cloud with the wordmark in the section navy instead.
  if (name === "Salesforce") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/logos/partners/salesforce-mono.svg"
        alt={name}
        width={132}
        height={40}
        loading="lazy"
        decoding="async"
        className="v1-partner v1-partner--own"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo} alt={name} width={132} height={40} loading="lazy" decoding="async" className="v1-partner" />
  );
}
