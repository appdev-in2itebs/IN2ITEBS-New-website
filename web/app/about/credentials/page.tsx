import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { CredentialsPage } from "@/components/about-v1/sub/credentials-page";

export const metadata = pageMetadata("/about/credentials/", {
  title: "Credentials",
  description:
    "SAP Gold Partner, CMMI Level 3 appraised, ISO 9001 and ISO/IEC 27001 certified — each credential with the body that granted it.",
});

/**
 * Credentials (v1, December 2026): components/about-v1/sub/credentials-page.tsx.
 *
 * Two rules govern this page. Every claim names the body that granted it, and the page names a gap
 * on purpose ("What we do not claim"): a credentials page that lists only credentials is read as
 * marketing, one that names a gap is read as a record.
 *
 * The footprint note stays in this file: content/faqs.ts quotes it as the answer to "why four
 * delivery centres and not eight", and tests/metadata.test.ts checks the quote against this source.
 */
const footprint = {
  heading: "Registered where we work.",
  note: "A delivery centre is somewhere staffed that you can visit. That distinction is the reason this page says four and not eight, and it is the same number our submitted bids carry.",
};

export default function CredentialsRoute() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/credentials/" name="Credentials" />
      <FaqJsonLd route="/about/credentials/" />
      <CredentialsPage footprint={footprint} />
    </>
  );
}
