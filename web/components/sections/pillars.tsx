import { Layers, Compass, Code2 } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Accent, SectionHeading } from "@/components/ui/typography";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PillarFlipCard } from "@/components/sections/pillar-flip-card";
import { serviceGroups } from "@/content/legacy-services";

const pillars: { Icon: typeof Layers; name: string; group: string; pick?: string[]; body: string }[] = [
  {
    Icon: Layers,
    name: "Platforms",
    group: "enterprise-platforms",
    // Eleven services is too many for the back of a card; the platforms named in the sentence,
    // plus the practice that runs them, and a link to the rest.
    pick: ["SAP", "SuccessFactors", "Salesforce", "Workday", "Managed Services"],
    // Oracle and Microsoft removed 19 November 2026 — see content/home-hero.ts for the reasoning.
    // The register publishes both as "Ahead of us"; this sentence said we ran them.
    body: "SAP, SuccessFactors, Salesforce and Workday: enterprise platforms connected to your business processes and supported across their lifecycle.",
  },
  {
    Icon: Compass,
    name: "Advisory",
    group: "advisory",
    body: "Strategy, business case, process re-engineering and a board-ready roadmap that de-risks the decision before you commit.",
  },
  {
    Icon: Code2,
    name: "Digital Engineering",
    group: "digital-data-ai",
    body: "Custom development, integration and 24×7 managed services across every stack — build, integrate and run.",
  },
];

/** Who we are — AI-led transformation, three pillars. Owner-supplied positioning. */
export function PillarsSection({ tone = "white" as "white" | "light" }) {
  return (
    <Section tone={tone}>
      <Container>
        <Reveal className="mb-14 max-w-3xl">
          <SectionHeading
            eyebrow="Who we are"
            lead="Structured around three pillars that work as one — Platforms, Advisory and Digital Engineering."
          >
            An <Accent>AI-led</Accent> enterprise transformation company.
          </SectionHeading>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {pillars.map(({ Icon, name, body, group: slug, pick }) => {
            // Each pillar turns over to the services of its group (owner's pick, 1 December 2026).
            const group = serviceGroups.find((g) => g.slug === slug)!;
            const links = (pick ? group.items.filter((i) => pick.includes(i.label)) : group.items).map((i) => ({
              label: i.label,
              href: i.href,
            }));
            return (
              <StaggerItem key={name} className="h-full">
                <PillarFlipCard
                  icon={<Icon size={22} strokeWidth={1.25} />}
                  name={name}
                  body={body}
                  links={links}
                  all={{ label: `All of ${group.name}`, href: group.href }}
                />
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
