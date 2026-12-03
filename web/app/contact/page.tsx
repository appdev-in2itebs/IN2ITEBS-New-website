import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/typography";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { HeroFigure } from "@/components/sections/hero-figure";
import { heroPicture } from "@/components/sections/hero-override";
import { ContactFormAndIndiaOffices, GlobalEntities } from "@/components/sections/contact-offices";
import { contactsFor } from "@/content/offices";
import { getCms } from "@/lib/cms/content";
import { publicMailboxes } from "@/content/page-owners";
import { footerCertifications } from "@/content/site";

export const metadata = pageMetadata("/contact/", {
  title: "Contact",
  description:
    "Start your transformation with In2IT EBS, or reach the office nearest you across India and our global entities.",
});

export default async function ContactPage() {
  // Offices as edited in /admin/content.
  const { offices } = await getCms();
  const regionalContacts = contactsFor(offices);
  return (
    <>
      <BreadcrumbJsonLd path="/contact/" />
      <PageHero
        path={[{ label: "Contact" }]}
        route="/contact/"
        eyebrow="Contact"
        headline="Let's talk about your"
        accentWord="transformation"
        subhead="Start your transformation, or reach the office nearest you."
        cta={false}
        media={heroPicture(
          "/hero/contact-hero-illus.webp",
          <HeroFigure figureKey="pages/contact" />,
          "Illustration of a woman with a headset at a laptop on a video call with a waving client, a colleague holding a phone beside her",
        )}
        frame={false}
      />

      {/* FORM + INDIA OFFICES */}
      <Section tone="white">
        <Container>
          <ContactFormAndIndiaOffices offices={offices} />
        </Container>
      </Section>

      {/* GLOBAL ENTITIES */}
      <Section tone="light">
        <Container>
          <GlobalEntities offices={offices} />
        </Container>
      </Section>

      {/* REGIONAL CONTACTS + CERTIFICATIONS */}
      <Section tone="white" className="py-20 md:py-24">
        <Container>
          <div className="flex flex-col gap-12">
            <Reveal>
              <div className="flex flex-col gap-6">
                <Eyebrow>Regional contacts</Eyebrow>
                <div className="flex flex-wrap gap-x-10 gap-y-4">
                  {regionalContacts.map((r) => (
                    <div key={r.region} className="flex flex-col gap-1">
                      <span className="label-caps text-foreground-muted">{r.region}</span>
                      <a
                        href={`mailto:${r.email}`}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-action hover:underline"
                      >
                        {r.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="border-t border-gold-soft/40 pt-10">
              <Reveal className="flex flex-col gap-5">
                <Eyebrow>Who to write to</Eyebrow>
                <p className="max-w-measure text-sm text-foreground-muted">
                  Role mailboxes, not individuals — so a message still reaches the right desk when somebody changes job.
                </p>
                <dl className="grid gap-4 sm:grid-cols-2">
                  {[
                    { what: "Anything at all", who: publicMailboxes.general },
                    { what: "A requirement, a tender or a quote", who: publicMailboxes.newBusiness },
                    { what: "Applying for a role, or sending a CV", who: publicMailboxes.careers },
                    { what: "Invoices, billing and suppliers", who: publicMailboxes.accounts },
                  ].map((row) => (
                    <div key={row.who}>
                      <dt className="text-sm text-foreground-muted">{row.what}</dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${row.who}`}
                          className="inline-flex min-h-11 items-center font-medium text-action hover:underline"
                        >
                          {row.who}
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="border-t border-gold-soft/40 pt-10">
              <Reveal className="flex flex-col gap-5">
                <Eyebrow>Credentials</Eyebrow>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-foreground-muted">
                  {footerCertifications.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
