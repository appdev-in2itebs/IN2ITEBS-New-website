import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, CapabilityJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { FEED_PATH } from "@/lib/capability-feed";
import { StandPage } from "@/components/about-v1/sub/stand-page";

export const metadata = pageMetadata("/about/where-we-stand/", {
  title: "Where we stand",
  description:
    "Every capability with one of four statuses — delivered, with a partner, building, or ahead of us. Including the ones we do not have.",
});

/**
 * Where we stand (v1, December 2026): components/about-v1/sub/stand-page.tsx.
 *
 * The capability feed is linked here in visible text, from the register it serialises: a tender
 * team screening a long-list with software is the reader it was written for, and a
 * machine-readable asset nothing links to does not exist (tests/machine-readable.test.ts).
 */
const feed = {
  path: FEED_PATH,
  line: "If you are screening a long-list with software, the same register and SAP's qualified packages are published as",
  label: "structured data",
};

export default function WhereWeStandRoute() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/where-we-stand/" name="Where we stand" />
      <CapabilityJsonLd />
      <FaqJsonLd route="/about/where-we-stand/" />
      <StandPage feed={feed} />
    </>
  );
}
