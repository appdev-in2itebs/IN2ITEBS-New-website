import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { footerNav } from "@/content/nav";
import { footerCertifications, site, social } from "@/content/site";
import { officeCities } from "@/content/offices";
import { Logo } from "@/components/ui/logo";
import { SAP_LOGOS, SAP_TRADEMARK_NOTICE, sapLogoSize } from "@/content/sap-logos";
import { SAP_PROFILE_URL } from "@/content/qpps";
import { CookieSettingsButton } from "@/components/layout/cookie-consent";
import "./footer.css";

/**
 * The site footer, v1 (15 Dec 2026). Same navy (#0D2149), type and sand accent as the v1 pages, so
 * a page's navy closing runs straight into it; a hairline drawn across the top is the only seam.
 *
 * Layout: the firm in one sentence, the three pillars named equally, the general mailbox and the
 * office cities on the left; three plain link columns on the right; then credentials and social
 * links; then the legal line. No eyebrows, no gold caps, no per-link entrance cascade: the footer is
 * seen on every page, so it arrives once, quietly, and its links answer the pointer.
 */

const socials: { href: string; label: string; brand: string; icon: ReactNode }[] = [
  {
    href: social.linkedin,
    label: "LinkedIn",
    brand: "#0A66C2",
    // the "in" letters alone, without LinkedIn's box, so it weighs the same as the other three marks
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM9.5 9.75h3.83v1.57h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.86h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z" />
      </svg>
    ),
  },
  {
    href: social.youtube,
    label: "YouTube",
    brand: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
      </svg>
    ),
  },
  {
    href: social.x,
    label: "X",
    brand: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ft-social__x">
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
      </svg>
    ),
  },
  {
    href: social.instagram,
    label: "Instagram",
    brand: "#E4405F",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
      </svg>
    ),
  },
];

/** "a, b and c" */
const listed = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  const id = `ft-col-${title.toLowerCase()}`;
  return (
    <nav aria-labelledby={id} className="ft-col">
      <h2 id={id} className="ft-col__title">
        {title}
      </h2>
      <ul className="ft-col__list">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="ft-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  // The Gold Partner logo already says it, so the text list names the other three.
  const certifications = footerCertifications.filter((name) => name !== "SAP Gold Partner");

  return (
    <footer className="ft" data-theme="dark">
      <Reveal className="ft-seam" as="div">
        <span aria-hidden className="ft-seam__line" />
      </Reveal>

      <div className="container ft-wrap">
        <div className="ft-top">
          <Reveal className="ft-intro">
            <Logo variant="white" asLink={false} className="ft-logo" />
            <p className="ft-statement">Change with confidence. Run without compromise.</p>
            <p className="ft-pillars">
              Our practices cover Advisory, Enterprise Platforms, and Digital, Data &amp; AI, with projects delivered in
              30+ countries.
            </p>
            <a href={`mailto:${site.primaryEmail}`} className="ft-mail">
              <span className="ft-mail__text">{site.primaryEmail}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true" className="ft-mail__arrow">
                <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
              </svg>
            </a>
            <p className="ft-offices">Offices in {listed(officeCities)}.</p>
          </Reveal>

          <Reveal className="ft-cols" delay={0.08}>
            <LinkColumn title="Services" links={footerNav.services} />
            <LinkColumn title="Company" links={footerNav.company} />
            <LinkColumn title="Explore" links={footerNav.explore} />
          </Reveal>
        </div>

        <div className="ft-band">
          <div className="ft-creds">
            {/* SAP's rules: the Gold Partner logo links to our sap.com profile, is at least 92px
                wide, and is never animated, so it sits outside the footer's entrance. */}
            <a href={SAP_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="ft-sap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SAP_LOGOS.goldPartner}
                alt="SAP Gold Partner: our profile on sap.com (opens in a new tab)"
                {...sapLogoSize(SAP_LOGOS.goldPartner, 48)}
                loading="lazy"
              />
            </a>
            {/* Plain text since the Credentials page was removed (owner, 15 Dec 2026). */}
            <ul className="ft-certs" aria-label="Certifications">
              {certifications.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>

          <ul className="ft-socials" aria-label="In2IT EBS on social media">
            {socials.map(({ href, label, brand, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  title={label}
                  style={{ "--brand": brand } as CSSProperties}
                  className="ft-social"
                >
                  {icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ft-legal">
          <p>
            © {site.copyrightYear} {site.legalName}. CIN: {site.cin}.
          </p>
          <ul className="ft-legal__links">
            {footerNav.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="ft-link ft-link--small">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="ft-link ft-link--small" />
            </li>
          </ul>
          <p className="ft-legal__sap">{SAP_TRADEMARK_NOTICE}</p>
        </div>
      </div>
    </footer>
  );
}
