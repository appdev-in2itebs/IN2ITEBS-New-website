import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { cookies } from "next/headers";

export const metadata = pageMetadata("/thank-you/", {
  robots: { index: false, follow: true },
  title: "Thank You",
  description: "Enquiry confirmation and next steps.",
});

export default async function ThankYouPage() {
  const receipt = (await cookies()).get("in2it-lead-receipt")?.value;
  const accepted = Boolean(receipt && /^[a-f0-9-]{36}$/.test(receipt));
  return (
    <section className="theme-on-brand relative flex min-h-[70vh] items-center overflow-hidden bg-brand py-32 text-on-brand md:py-40">
      <BreadcrumbJsonLd path="/thank-you/" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div className="absolute -right-20 top-10 h-[34rem] w-[34rem] origin-center rotate-45 border-[72px] border-gold-on-brand" />
        <div className="absolute -left-40 bottom-0 h-[24rem] w-[24rem] origin-center rotate-45 border-[48px] border-gold-on-brand" />
      </div>
      <Container>
        <Reveal className="flex max-w-3xl flex-col gap-7">
          <Eyebrow onDark>{accepted ? "Enquiry received" : "Enquiry confirmation"}</Eyebrow>
          <h1 className="text-display font-medium">
            {accepted ? "Thank you for contacting In2IT EBS." : "No recent enquiry found."}
          </h1>
          <p className="max-w-measure text-lg leading-relaxed text-brand-muted md:text-xl">
            {accepted
              ? "Your message has been submitted. A member of our team will review the details and get back to you."
              : "We could not find a recent enquiry in this browser. Visit Contact to submit a request or reach our team by email."}
          </p>
          {accepted && <p className="break-all text-sm text-on-brand">Reference: {receipt}</p>}
          <div className="pt-2">
            <Button href={accepted ? "/" : "/contact/"} variant="on-dark" withArrow>
              {accepted ? "Back to home" : "Contact In2IT EBS"}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
