import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { ServiceGroupPanels } from "@/components/sections/service-group-panels";
import { HeroFigure } from "@/components/sections/hero-figure";
import { heroPicture } from "@/components/sections/hero-override";
import { V2Hero, V2StickyNav, V2Section, V2Closing } from "@/components/sections/v2";
import { ToolsBand } from "@/components/sections/tools-band";
import { serviceGroups } from "@/content/legacy-services";

export const metadata = pageMetadata("/services/", {
  title: "Services",
  description: "Explore In2IT EBS services across SAP, cloud, applications, digital engineering, data and AI.",
});

/*
 * The heading over the group cards counts the cards.
 *
 * It read "Eight groups, one partner." until 19 November 2026, directly above a grid rendering
 * `serviceGroups` — which the restructure reduced to three. A reader was told eight and could
 * count three, on the page whose job is to say what we do.
 *
 * It was a hardcoded word beside a data-driven list, which is a defect with a shelf life: it was
 * right when the catalogue had eight groups and forty-six services, and nothing made it wrong
 * when that changed. So it is derived now, and tests/house-style.test.ts asserts that every
 * spelled-out count in a heading still matches the list under it.
 */
const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const countWord = (n: number) => COUNT_WORDS[n] ?? String(n);

export default function ServicesIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/services/" />
      <V2Hero
        route="/services/"
        path={[{ label: "Services" }]}
        title="Everything we do, in one place."
        lead="From SAP enterprise solutions and analytics to cloud, security, digital services and data & AI: the full In2IT EBS service catalogue, each with its own page."
        media={heroPicture(
          "/hero/pages-services-illus.webp",
          <HeroFigure figureKey="pages/services" />,
          "Illustration of three linked platforms: an advisor with a roadmap, an engineer by a server stack, and a developer beside an AI chip",
        )}
        exploreId="groups"
      />
      <V2StickyNav
        anchors={[...serviceGroups.map((g) => ({ id: g.slug, label: g.name })), { id: "talk", label: "Talk to us" }]}
      />
      <V2Section
        id="groups"
        eyebrow="Service groups"
        heading={`${countWord(serviceGroups.length).replace(/^./, (c) => c.toUpperCase())} groups, one partner.`}
        note="Choose a group to see what sits inside it, or go straight to a service."
      >
        <Reveal>
          <ServiceGroupPanels groups={serviceGroups} />
        </Reveal>
      </V2Section>
      <ToolsBand tone="canvas" />
      <V2Closing body="Tell us where you want to go. We will bring the platforms, the people and the proof, and map your first move in a single conversation." />
    </>
  );
}
