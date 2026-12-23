import { cookies } from "next/headers";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { StatusPage } from "@/components/status-v1/status-page";

export const metadata = pageMetadata("/thank-you/", {
  robots: { index: false, follow: true },
  title: "Thank You",
  description: "Enquiry confirmation and next steps.",
});

export default async function ThankYouPage() {
  const receipt = (await cookies()).get("in2it-lead-receipt")?.value;
  const accepted = Boolean(receipt && /^[a-f0-9-]{36}$/.test(receipt));
  return (
    <>
      <BreadcrumbJsonLd path="/thank-you/" />
      {accepted ? (
        <StatusPage
          mark="whole"
          title="Thank you for contacting In2IT EBS."
          sub="Your message has been submitted. A member of our team will review the details and get back to you."
          actions={
            <Link href="/" className="sv-btn sv-btn--primary">
              Back to home
            </Link>
          }
        >
          <p className="st-ref sv-enter">Reference: {receipt}</p>
        </StatusPage>
      ) : (
        <StatusPage
          mark="apart"
          title="No recent enquiry found."
          sub="We could not find a recent enquiry in this browser. Visit Contact to submit a request or reach our team by email."
          actions={
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Contact In2IT EBS
            </Link>
          }
        />
      )}
    </>
  );
}
