/*
 * Homepage — design classification override (December 2026, round 2).
 * taste-skill would class an IT services firm as site-kind "service" (photographs and type only).
 * This page is classed as site-kind "tech" instead, because what we sell is enterprise technology
 * (SAP, Salesforce, Workday, data platforms, applied AI) and the owner asked for a stronger visual
 * register. That unlocks, and the page uses exactly: one effect (the dotted globe in the hero), two
 * moments (the pinned services chapters and the closing letters) and pulsing diagrams. Colours and
 * type still come from the In2IT EBS brand, which wins over the kit wherever they differ.
 */
import { pageMetadata } from "@/lib/metadata";
import { getCms } from "@/lib/cms/content";
import { BlockList } from "@/components/blocks/render";
import { homeSections } from "@/components/sections/home-sections";
import { getLiveHome } from "@/lib/builder/store";
import { defaultHomeBlocks } from "@/lib/builder/blocks";

export const metadata = pageMetadata("/", {
  title: { absolute: "In2IT EBS · Enterprise technology, data and AI consulting" },
  description:
    "In2IT EBS is an enterprise technology consultancy. We advise on transformation, implement SAP, Salesforce and Workday, and build data and AI systems.",
});

export default async function HomePage() {
  const [cms, layout] = await Promise.all([getCms(), getLiveHome()]);
  return (
    <BlockList
      blocks={layout ?? defaultHomeBlocks()}
      ctx={{ sections: homeSections(cms), testimonials: cms.testimonials }}
    />
  );
}
