import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { LegalBlock, LegalPage } from "@/components/legal-v1/legal-page";
import type { LegalSection } from "@/components/legal-v1/legal-contents";
import { CookieSettingsButton } from "@/components/layout/cookie-consent";

/*
 * The Privacy Notice, as approved by Legal (In2IT EBS Privacy Notice, received 4 Dec 2026), written
 * for the Digital Personal Data Protection Act, 2023. It replaces the older GDPR-style Privacy
 * Policy that used to live at this address, so the wording below follows the document; change it
 * only with Legal.
 *
 * Privacy requests go to the Grievance Officer at info@ with "Privacy request" in the subject, as
 * the notice says (decided 4 Dec 2026). The Disclaimer keeps legal@.
 */

const PRIVACY_EMAIL = "info@in2itebs.com";
const PRIVACY_MAILTO = `mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent("Privacy request")}`;

export const metadata = pageMetadata("/legal/privacy-policy/", {
  title: "Privacy Notice",
  description:
    "How In2IT EBS collects, uses, stores and shares your personal data on in2itebs.com, and your rights under India's Digital Personal Data Protection Act, 2023.",
});

const sections: LegalSection[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "data-we-collect", label: "Personal data we collect" },
  { id: "purposes", label: "Purpose of data processing" },
  { id: "sharing", label: "Data sharing" },
  { id: "retention", label: "How long we keep your data" },
  { id: "rights", label: "Your rights" },
  { id: "cookies", label: "Cookies" },
  { id: "security", label: "Security measures" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes to this notice" },
  { id: "contact", label: "Contact us and Grievance Officer" },
];

const glance = [
  {
    title: "What we collect",
    text: "The contact details and messages you send through our forms, your CV if you apply for a job, and technical data from cookies. No payment information.",
  },
  {
    title: "Why we use it",
    text: "To answer your enquiry, communicate with you, consider job applications, keep the site secure, and for marketing only with your consent.",
  },
  {
    title: "Who we share it with",
    text: "Service providers under contract, In2IT EBS Group entities and partners where needed for your enquiry, and authorities where the law requires. We do not sell your data.",
  },
  {
    title: "Your rights",
    text: "Access, correction, deletion, withdrawing consent, nominating someone to act for you, and raising a grievance. We respond within one month.",
  },
];

const n = (id: string) => sections.findIndex((s) => s.id === id) + 1;
const title = (id: string) => sections.find((s) => s.id === id)?.label ?? "";

export default function PrivacyNoticePage() {
  return (
    <>
      <BreadcrumbJsonLd path="/legal/privacy-policy/" />
      <LegalPage
        title="Privacy Notice"
        sub="How we collect, use, store and share your personal data when you use www.in2itebs.com, and the rights available to you under the Digital Personal Data Protection Act, 2023."
        sections={sections}
        intro={
          <>
            <p>
              At In2IT Enterprise Business Services Private Limited (&ldquo;In2IT EBS&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;), we respect your privacy and are committed to protecting your personal data. This notice
              explains how we collect, use, store and share your personal data when you use www.in2itebs.com, and the
              rights available to you under the Digital Personal Data Protection Act, 2023 (DPDP Act) and other
              applicable laws.
            </p>
            <p>This notice replaces the separate Privacy Policy previously published on this website.</p>
          </>
        }
        summary={
          <section id="at-a-glance" aria-labelledby="lg-brief" className="sv sv--off lg-brief">
            <Container className="av-split">
              <div className="lg-brief__head" data-sv-reveal>
                <h2 id="lg-brief" className="sv-h2">
                  In brief
                </h2>
                <p className="sv-lede">A short summary. The full notice follows.</p>
              </div>
              <dl className="lg-terms lg-terms--brief" data-sv-reveal>
                {glance.map(({ title: heading, text }) => (
                  <div key={heading}>
                    <dt>{heading}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
                <div>
                  <dt>Privacy requests</dt>
                  <dd>
                    Write to our Grievance Officer at{" "}
                    <a href={PRIVACY_MAILTO} className="lg-link">
                      {PRIVACY_EMAIL}
                    </a>
                    , with &ldquo;Privacy request&rdquo; in the subject line.
                  </dd>
                </div>
              </dl>
            </Container>
          </section>
        }
        other={{ label: "Disclaimer", href: "/legal/disclaimer/" }}
      >
        <LegalBlock id="who-we-are" index={n("who-we-are")} title={title("who-we-are")}>
          <p>
            In2IT Enterprise Business Services Private Limited (CIN U72900KA2016PTC147788), with its registered office
            in Bengaluru, Karnataka, India, is the Data Fiduciary (data controller) for personal data collected through
            this website. Where a form on this website is run by another In2IT EBS Group entity, that form will say so.
          </p>
        </LegalBlock>

        <LegalBlock id="data-we-collect" index={n("data-we-collect")} title={title("data-we-collect")}>
          <p>We collect only the personal data you give us, or that is needed to run this website:</p>
          <ul>
            <li>
              Contact details you give us in our enquiry or careers forms: name, email address, telephone number,
              company, job title and role, department, country and city, industry, and your relationship to In2IT EBS
            </li>
            <li>The content of your message or enquiry</li>
            <li>
              If you apply for a job: your CV and any other information you choose to share with us. Please do not
              include sensitive details such as health, bank or government ID numbers unless we ask for them
            </li>
            <li>
              Technical data (for example, IP address, browser type, operating system, device and pages visited),
              collected through cookies and analytics tools
            </li>
          </ul>
          <p>
            We do not collect payment or financial information through this website. We may also receive your business
            contact details from your employer in the course of our business dealings with them, or from a third party
            you have asked to share them with us.
          </p>
        </LegalBlock>

        <LegalBlock id="purposes" index={n("purposes")} title={title("purposes")}>
          <p>We use your data for the following purposes:</p>
          <ul>
            <li>To respond to your enquiry and provide the services you request</li>
            <li>To communicate with you</li>
            <li>For marketing purposes, with your consent, which you can withdraw at any time</li>
            <li>To process job applications</li>
            <li>To keep this website secure, prevent fraud and improve how the website works</li>
            <li>To comply with legal obligations and to establish, exercise or defend legal claims</li>
          </ul>
          <p>
            We use your data for marketing only with your consent. We use it for legal compliance, security and fraud
            prevention as legitimate uses permitted under the DPDP Act. Giving us your personal data is voluntary, but
            we may not be able to respond to your request without it.
          </p>
        </LegalBlock>

        <LegalBlock id="sharing" index={n("sharing")} title={title("sharing")}>
          <p>We may share your personal data with:</p>
          <ul>
            <li>
              Service providers who help us run this website, email and our business systems, under contracts that
              require them to protect your data
            </li>
            <li>Other In2IT EBS Group entities and business partners, where needed to respond to your enquiry</li>
            <li>Courts, regulators and government authorities, where required by law</li>
          </ul>
          <p>We do not sell your personal data.</p>
          <p>
            We transfer personal data only as permitted under the DPDP Act and other applicable laws, and protect it
            through contracts and security measures.
          </p>
        </LegalBlock>

        <LegalBlock id="retention" index={n("retention")} title={title("retention")}>
          <p>
            We keep personal data only for as long as needed for the purpose it was collected for, or as required by
            law. When it is no longer needed, we delete it or make it anonymous. Where data is needed for a legal claim,
            we keep it until the claim is settled.
          </p>
        </LegalBlock>

        <LegalBlock id="rights" index={n("rights")} title={title("rights")}>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data and a summary of how we use it</li>
            <li>Request correction, completion or updating of your personal data</li>
            <li>Request deletion of your data</li>
            <li>Object to or restrict processing, where applicable law allows</li>
            <li>Withdraw consent, as easily as you gave it</li>
            <li>Nominate another person to exercise your rights on your behalf in the event of death or incapacity</li>
            <li>
              Raise a grievance with us and, if it is not resolved, complain to the Data Protection Board of India or
              the data protection authority where you live
            </li>
          </ul>
          <p>
            To use any of these rights, write to our Grievance Officer (<a href="#contact">section {n("contact")}</a>).
            We will verify your identity before acting on a request, asking only for the information needed to do so,
            and will respond within one month. We may decline requests that are clearly unfounded or excessive, or where
            the law requires us to keep the data.
          </p>
        </LegalBlock>

        <LegalBlock id="cookies" index={n("cookies")} title={title("cookies")}>
          <p>We use cookies and similar tools to run this website and understand how it is used:</p>
          <dl className="lg-terms">
            {[
              ["Required cookies", "Needed for the website to work."],
              ["Analytics cookies", "Help us measure and improve the website, used only with your consent."],
            ].map(([term, desc]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
          <p>
            You can manage your cookie preferences through our cookie banner or your browser settings. If you block
            required cookies, some parts of the website may not work.
          </p>
          <p>
            <CookieSettingsButton className="lg-link" />
          </p>
          <p>
            Some pages include embedded content (such as videos) from other websites. These websites may collect data
            about you and set their own cookies, under their own privacy policies.
          </p>
        </LegalBlock>

        <LegalBlock id="security" index={n("security")} title={title("security")}>
          <p>
            We implement reasonable security measures to protect your personal data, such as encryption and access
            controls, and limit access to people who need it for their work.
          </p>
          <p>
            If a personal data breach affects you, we will inform you and the Data Protection Board of India as required
            by law.
          </p>
        </LegalBlock>

        <LegalBlock id="children" index={n("children")} title={title("children")}>
          <p>
            This website is not meant for children under 18. We do not knowingly collect personal data of children. If
            you believe we have, please contact us and we will delete it.
          </p>
        </LegalBlock>

        <LegalBlock id="changes" index={n("changes")} title={title("changes")}>
          <p>We may update this privacy notice and will notify you of any changes via our website.</p>
        </LegalBlock>

        <LegalBlock id="contact" index={n("contact")} title={title("contact")}>
          <p>
            For questions about this privacy notice or your personal data, or to exercise your rights, please contact
            our Grievance Officer:
          </p>
          <div className="lg-contact">
            <dl className="lg-terms">
              <div>
                <dt>Grievance Officer</dt>
                <dd>Raveena Choube</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={PRIVACY_MAILTO}>{PRIVACY_EMAIL}</a> (please mention &ldquo;Privacy request&rdquo; in the
                  subject line)
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  In2IT Enterprise Business Services Private Limited, 3rd Floor, Crescent 4, Prestige Shantiniketan,
                  ITPL Main Road, Whitefield, Bengaluru, Karnataka – 560048, India
                </dd>
              </div>
            </dl>
            <a href={PRIVACY_MAILTO} className="sv-btn sv-btn--ink">
              Send a privacy request
            </a>
          </div>
        </LegalBlock>
      </LegalPage>
    </>
  );
}
