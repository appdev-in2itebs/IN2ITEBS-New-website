/**
 * THE INTERIM IMAGE POLICY — licensed imagery, on a clock.
 *
 * ── THE DECISION THIS FILE IMPLEMENTS ────────────────────────────────────────────────────────
 * On 18 November 2026 all 190-odd inherited photographs came off this site: the licences could
 * not be established, and a stock photograph is the visual form of an unfalsifiable adjective on
 * a site that fails its own build over the written kind.
 *
 * On 20 November 2026 the Managing Director decided that the site needs richer imagery sooner
 * than an internal library can be built, and that **licensed** imagery may be used in the
 * meantime while the company collects its own over twelve months.
 *
 * That is a reasonable call, and it needs a mechanism or it becomes permanent. This file is the
 * mechanism. It does three things:
 *
 *   1. It turns "no photography" into "no photography without recorded provenance". Every bitmap
 *      that is not demonstrably ours needs a line here naming where it came from, what licence
 *      covers it, and what it depicts. A picture with no line fails the build.
 *   2. It records whether each image is AI-generated, because that is the field that decides
 *      whether the India IT Rules definition of synthetically generated information is in play
 *      and whether EU AI Act Article 50 transparency applies.
 *   3. It expires. `INTERIM_POLICY_REVIEW` is a dated gate like the capability register's. The
 *      build warns as it approaches and fails after it, so the twelve-month replacement happens
 *      because the build stops rather than because somebody remembers.
 *
 * ── THE ONE LINE THAT IS NOT NEGOTIABLE ──────────────────────────────────────────────────────
 * `depicts` must be true of the picture, and no image may depict a place, person, document or
 * credential that a reader could reasonably take to be ours when it is not.
 *
 * A generic photograph of an office is decoration, and every reader knows it. A generated image
 * of *our* office, with our logo on the wall, is a depiction — and that is the thing that cost
 * us the hero footage, engages the deception limb of the IT Rules rather than the labelling limb,
 * and would be read in a tender as evidence that our pictures are as approximate as our claims.
 *
 * Decoration is allowed. Depiction of us is not, unless it is actually us.
 */

export type ImageSource =
  /** Licensed from a commercial library, with an invoice and a licence reference. */
  | "licensed-stock"
  /** Generated with a paid AI tool whose terms permit commercial export without a visible mark. */
  | "licensed-generative"
  /** Photographed or drawn by us, or by somebody we paid to make it for us. */
  | "ours"
  /** A third party's trademark, shown under the client-identity decision of 12 November 2026. */
  | "trademark";

export interface ImageLicence {
  /** Path under public/, exactly as the file sits on disk. */
  file: string;
  source: ImageSource;
  /** The library, tool or photographer. "Adobe Stock", "Runway Gen-4.5", "In2IT Marketing". */
  provider: string;
  /**
   * The licence reference — an Adobe Stock asset ID, an order number, a file note. Something a
   * person can take to the provider and have confirmed. "Paid plan" is not a reference.
   */
  reference: string;
  /** ISO date the licence was acquired. */
  acquired: string;
  /**
   * What the picture actually shows, in plain words. This is the field somebody reads in two
   * years when deciding whether it can stay. "An abstract blue gradient" is a good answer.
   * "Office" is not — say whose, or say that it is nobody's.
   */
  depicts: string;
  /**
   * True when the image was produced by a generative model, whatever the licence.
   *
   * Recorded separately from `source` because the licence and the provenance are different
   * questions, and only this one decides whether a transparency obligation can arise.
   */
  aiGenerated: boolean;
  /** Who in the business approved publishing it. A person, not a function. */
  approvedBy: string;
  /** Set when a photograph of our own has replaced it, so the register shows progress. */
  replacedBy?: string;
}

/**
 * Every non-ours bitmap on the site, with its provenance.
 *
 * Empty at the moment the policy was written, which is correct: nothing licensed has been bought
 * yet. The first purchase adds the first line, and `tests/diagrams.test.ts` fails on any file
 * that arrives without one.
 */
export const imageLicences: ImageLicence[] = [
  // public/contact/landmarks: a public landmark in each office's city, at the top of the office
  // cards on /contact/ (3 Dec 2026). Watercolours generated in Firefly Image 5, no people, no text,
  // no logos; decoration, not a picture of our offices. Firefly originals in assets/firefly/landmarks/.
  {
    file: "public/contact/landmarks/bangalore.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-bangalore",
    acquired: "2026-12-03",
    depicts:
      "Vidhana Soudha, the state legislature building in Bengaluru, as a watercolour under a pale morning sky; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/bhubaneswar.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-bhubaneswar",
    acquired: "2026-12-03",
    depicts:
      "The Konark Sun Temple in Odisha with one of its carved stone wheels, as a watercolour under a pale morning sky; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/hyderabad.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-hyderabad",
    acquired: "2026-12-03",
    depicts: "The Charminar monument in Hyderabad, as a watercolour under a pale morning sky; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/delhi-ncr.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-delhi-ncr",
    acquired: "2026-12-03",
    depicts:
      "India Gate war memorial in New Delhi seen down the avenue, as a watercolour under a pale morning sky; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/singapore.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-singapore",
    acquired: "2026-12-03",
    depicts:
      "The Marina Bay waterfront skyline in Singapore with garden supertrees, as a watercolour across calm water; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/dubai.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-dubai",
    acquired: "2026-12-03",
    depicts:
      "The Downtown Dubai skyline with its tallest needle-like tower above desert sand, as a watercolour; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/kenya.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-kenya",
    acquired: "2026-12-03",
    depicts:
      "The Nairobi skyline with the cylindrical KICC tower, a cone-roofed amphitheatre and acacia trees, as a watercolour; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/contact/landmarks/south-africa.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-landmark-south-africa",
    acquired: "2026-12-03",
    depicts:
      "A historic steel gold-mine headframe with a winding wheel beside golden mine dumps near Johannesburg, as a watercolour; no people, no text",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    // The MD Office's ECC Prism artwork (2 Dec 2026) redrawn in the house abstract-object style.
    file: "public/hero/service-ecc-prism-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-02-ecc-prism-illus-2",
    acquired: "2026-12-02",
    depicts:
      "A navy platform with a stack of server units feeding flat bands into a pale blue prism, an arrow running on to a cloud, two database cylinders and a gauge",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  // public/hero: the 26 November 2026 set from docs/In2IT EBS - Image Specification - 60 Hero Figures.docx
  // (abstract instrument objects, no people), generated in Firefly Image 5 and cut out by
  // scripts/spec63-hero.mjs; chosen downloads and selections are in assets/firefly/spec63/_sources/.
  // public/hero/objects: cut-out objects that float on a navy hero in place of a photograph.
  {
    file: "public/hero/objects/advisory-dial.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-2026-12-13-advisory-dial (master: project files mockups/advisory-dial/dial-cutout.png)",
    acquired: "2026-12-13",
    depicts:
      "A navy and cream navigation dial with tick marks and a curved needle trace, seen from above at an angle; an abstract object, no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  // public/hero/industry-art: the nine industry illustrations supplied by the owner in the project
  // thread on 14 Dec 2026 (originals: project files uploads, named as below). The paper ground was
  // white-balanced to pure white so they sit on white sections; nothing else was changed.
  // Provider and approver assumed from the owner's Firefly work; confirm before release.
  {
    file: "public/hero/industry-art/metals-mining-steel.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Metals and Mining.png",
    acquired: "2026-12-14",
    depicts:
      "Stacked navy ingots on a mine ledge with a small ore cart, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/power-utilities.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Energy and Utilities.png",
    acquired: "2026-12-14",
    depicts:
      "A wind turbine beside three transmission pylons joined by lines, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/government-public-sector.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Government.png",
    acquired: "2026-12-14",
    depicts: "A classical columned building with steps, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/manufacturing.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Manufacturing.png",
    acquired: "2026-12-14",
    depicts: "A large gear over a conveyor carrying boxes, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/consumer-goods-distribution.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Consumer Goods.png",
    acquired: "2026-12-14",
    depicts:
      "Strapped cartons on a wooden pallet beside a crate of bottles, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/pharma-healthcare-life-sciences.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Pharma.png",
    acquired: "2026-12-14",
    depicts:
      "A navy flask on a plinth with a medical cross badge, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/technology-digital-natives.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Technology and Digital Natives.png",
    acquired: "2026-12-14",
    depicts: "A stack of server units above an open screen panel, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/banking-financial-services.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, BFSI.png",
    acquired: "2026-12-14",
    depicts: "A stack of coins beside a payment card, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/industry-art/real-estate-infrastructure.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "owner upload 2026-12-14, Infrastructure.png",
    acquired: "2026-12-14",
    depicts:
      "An arch bridge over a railway track beside a block building, isometric illustration; no people, no text, no logos",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  // public/hero/photos: the nine industry pages switched to real-world industry photographs at the
  // owner's request (26 Nov 2026), generated in Firefly Image 5 with generic, non-identifiable
  // workers; sources in assets/firefly/industry-photos/. The abstract industry versions were removed from
  // public/hero; their masters stay in assets/firefly/spec63/.
  // 14 Dec 2026: the owner no longer wants real-world photographs. The v1 pages (homepage,
  // the three pillars and fourteen services, /industries/ and the nine sector pages) no longer use
  // these files: their heroes are drawn (the live tile field) and their tiles use the industry
  // illustrations above. Only pages not yet on v1 still reach them (content/legacy-industries.ts,
  // components/sections/hero-override.tsx). Delete these files and lines when those pages move.
  {
    file: "public/hero/photos/industries-metals-mining-steel.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-35 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic steel plant: molten steel pouring from a ladle, one worker in a heat-protective suit seen from behind; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-power-utilities.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-36 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic high-voltage substation at dusk with transmission towers, two linemen in hard hats seen from behind; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-government-public-sector.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-37 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic open-plan public administration office, civil servants at desks seen from behind; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-manufacturing.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-38 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic automated assembly line with robotic arms, a technician in safety glasses seen in side profile at a distance; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-consumer-goods-distribution.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-39 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic distribution warehouse with racks of unbranded cartons, a forklift and two workers in high-visibility vests seen from behind; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-pharma-healthcare-life-sciences.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-40 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic pharmaceutical clean-room line of glass vials, two technicians in gowns, masks and visors; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-technology-digital-natives.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-41 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic data-centre aisle of server racks, an engineer with a laptop seen from behind; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-banking-financial-services.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-42 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic office floor, a finance team seen from behind at desks with abstract unlabelled charts; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/photos/industries-real-estate-infrastructure.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-industry-photo-43 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A generic construction site with a tower crane and concrete frame, two engineers in hard hats seen from behind; generated people, nobody real, no logos or text",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-credentials.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-05 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Concentric navy and blue plates with a notched outer edge, like a seal seen flat on",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-markets.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-07 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A dotted grid on a gently curved navy plane, five points lit and the rest unlit",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-our-leadership.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-04 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Five vertical columns of differing height in navy and blues standing on one common baseline",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/contact-hero-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-contact-1",
    acquired: "2026-11-30",
    depicts:
      "A woman with a headset at a laptop on a video call with a waving client, a colleague holding a phone beside her",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    // Illustration rule, owner's option A (1 December 2026): a people scene on a section page.
    file: "public/hero/careers-hub-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-01-flat2-careers-2",
    acquired: "2026-12-01",
    depicts:
      "A team of four welcoming a new colleague with a backpack into a bright office, beside a short staircase and an open door",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    // Illustration rule, owner's option A (1 December 2026): a people scene on a section page.
    file: "public/hero/about-who-we-are-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-01-flat2-whoweare-1 (left third cut off: generated filler text)",
    acquired: "2026-12-01",
    depicts:
      "A team of five working across three connected platforms of different heights, passing a pale blue cube between them",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    // Illustration rule, owner's option A (1 December 2026): a people scene on a section page.
    file: "public/hero/about-where-we-stand-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-01-flat2-wherewestand-2",
    acquired: "2026-12-01",
    depicts: "Two consultants and a client reviewing a status board of ticked cards on an easel, one at a laptop",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    // Illustration rule, owner's option A (1 December 2026): a people scene on a section page.
    file: "public/hero/about-credentials-awards-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-01-flat2-awards-2",
    acquired: "2026-12-01",
    depicts:
      "A small team celebrating as one colleague receives a plain trophy, with a blank framed certificate and a shelf of trophies",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-our-culture-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-culture-1",
    acquired: "2026-11-30",
    depicts: "A friendly team in a bright open office collaborating at a standing desk and a board of sticky notes",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-events-celebrations-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-events-2",
    acquired: "2026-11-30",
    depicts: "Colleagues celebrating under bunting with a cake, balloons, a raised trophy and a toast",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-current-openings-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-openings-2",
    acquired: "2026-11-30",
    depicts: "A job seeker with a backpack walking through an open doorway as a colleague welcomes them in",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-industries-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-industries-1 (left text cropped)",
    acquired: "2026-11-30",
    depicts:
      "A small district of industries on one platform: factory, power pylon and solar, warehouse and truck, hospital, bank and telecom tower, with two consultants",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-services-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-services-1",
    acquired: "2026-11-30",
    depicts:
      "Three linked platforms: an advisor with a roadmap, an engineer by a server stack, and a developer beside an ai chip",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-enterprise-systems-team.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-ep-1",
    acquired: "2026-11-30",
    depicts: "Illustrated engineers stacking navy modules into one enterprise platform, with gears and a cloud link",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-advisory-flat.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat-adv-1",
    acquired: "2026-11-30",
    depicts:
      "Illustrated advisor presenting a roadmap with milestones, a stage gate and a flag to two executives taking notes",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-digital-data-ai-team.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-dda-2",
    acquired: "2026-11-30",
    depicts:
      "Illustrated engineers at a desk while data flows from app screens and a database into an AI chip and a rising chart",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-case-studies-flat.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat-cw-2 (top-left text cropped)",
    acquired: "2026-11-30",
    depicts: "Illustrated consultant and client at a board of project cards marked with industry icons and ticks",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-insights-flat.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat-ins-1",
    acquired: "2026-11-30",
    depicts: "Illustrated colleagues reading and writing, surrounded by article cards, charts and a lightbulb",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-credentials-flat.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat-cred-1 (bottom text cropped)",
    acquired: "2026-11-30",
    depicts:
      "Illustrated assessor with a clipboard handing a framed certificate with a ribbon seal, beside a shelf of trophies and a medal",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-about-flat.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat-about-1",
    acquired: "2026-11-30",
    depicts:
      "Three pillars in navy, steel blue and light blue holding up one platform, with a small team standing together on top",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-markets-flat.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat-mkt-2 (bottom text cropped)",
    acquired: "2026-11-30",
    depicts:
      "Illustrated colleagues around a globe with small offices on several continents, one placing an office, with a suitcase",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-our-leadership-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-leadership-1",
    acquired: "2026-11-30",
    depicts: "The leadership team around a round boardroom table, one leader presenting a rising chart and world map",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-partnerships-illus.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-30-flat2-partnerships-1 (left text cropped)",
    acquired: "2026-11-30",
    depicts:
      "Two puzzle pieces clicking into one platform, two partners shaking hands on it beside cloud, gear and database blocks",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-where-we-stand.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-08 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A four-by-four grid of navy and blue blocks, some drawn as empty outlines",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-who-we-are.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-03 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Flat navy and steel-blue plates drawing together into one solid form, a pale plate still arriving",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-current-openings.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-11 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A navy plate with a row of recessed slots, some of them empty",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-events-celebrations.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-12 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A scatter of small blue nodes rising from a steel baseline, denser near the bottom",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-hub.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-09 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "An open doorway formed by two offset navy plates, light falling through the gap",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/careers-our-culture.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-10 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A loose cluster of small navy and blue forms orbiting a common centre at varying distances",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-agri-commerce-distribution-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-50 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A flow of small navy and blue units passing through a sorting gate and separating into lanes",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-state-metals-producer-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-60 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A pale blue band of material pouring from a tilted navy vessel into a waiting form",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-central-power-transmission-utility-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-central-power-transmission-utility-india",
    acquired: "2026-12-03",
    depicts: "A tall navy lattice mast with three conductor lines curving away to the left",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-iron-ore-miner-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-iron-ore-miner-india",
    acquired: "2026-12-03",
    depicts: "A heap of faceted navy and blue ore lumps beside a small tipped hopper",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-integrated-steel-plant-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-integrated-steel-plant-india",
    acquired: "2026-12-03",
    depicts: "A stack of flat rolled plates with a coil of strip resting beside it",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-two-wheeler-manufacturer-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-two-wheeler-manufacturer-india",
    acquired: "2026-12-03",
    depicts: "Two spoked wheels of equal size joined by one rigid bar",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-national-retail-chain-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-04-case-study-national-retail-chain-india",
    acquired: "2026-12-04",
    depicts: "Three plain shopping bags beside a stepped shelf of small boxes on a low navy plinth",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-food-and-dairy-business-kenya.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-04-case-study-food-and-dairy-business-kenya (Firefly Upscaler 4x)",
    acquired: "2026-12-04",
    depicts:
      "A short navy conveyor carrying a row of plain milk bottles and a crate, with a server block lifting toward a small cloud; no text, logos or people",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-state-port-operator-south-africa.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-state-port-operator-south-africa",
    acquired: "2026-12-03",
    depicts: "Three offset tiers of plain box containers under a slender gantry arm",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-development-finance-agency-southern-africa.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-development-finance-agency-southern-africa",
    acquired: "2026-12-03",
    depicts: "Columns of stacked discs rising from left to right, joined by a thin sand line",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-data-science-consultancy-india-north-america.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-data-science-consultancy-india-north-america",
    acquired: "2026-12-03",
    depicts: "A navy funnel with loose spheres above it, beside solid bars rising on a base plate",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-home-interiors-platform-asia.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-home-interiors-platform-asia",
    acquired: "2026-12-03",
    depicts: "Modular cabinet blocks fitting together into one open shelving unit",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-global-it-infrastructure-provider.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-03-case-study-global-it-infrastructure-provider",
    acquired: "2026-12-03",
    depicts: "A faceted sphere on a pedestal joined by a cable to a stack of three navy blocks",
    aiGenerated: true,
    approvedBy: "Elisaya Nayak",
  },
  {
    file: "public/hero/case-study-beverage-bottling-group-south-asia-africa.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-59 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A row of identical navy and steel cylinders standing on a single moving line",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-global-engineering-consultancy.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-45 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A set of steel and pale blue drafting arcs swung from one fixed navy point over an open plane",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-state-power-transmission-north-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-56 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "One dense navy node with thin blue lines radiating outward in every direction",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-edtech-unicorn.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-52 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "An ascending series of stepped steel and navy plates",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-industrial-engineering-manufacturer-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-49 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Two interlocking toothed discs in navy and pale blue, of different diameter, meshed at one point",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-industrial-turbine-manufacturer-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-53 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Radial navy and blue blades arranged around a central hub",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-state-mining-undertaking-east-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-58 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A graded stack of plates narrowing as it rises, each layer a different tone of navy and blue",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-state-power-distribution-south-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-48 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "A branching grid of steel and pale blue lines running from one navy source on the left to many endpoints on the right",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-state-railway-operator-east-africa.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-54 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Two parallel navy rails running to a vanishing point, pale blue sleepers evenly spaced",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-b2b-ict-operator-belgium.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-47 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A mesh of connected navy and blue points with thin signal arcs passing between them",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-state-power-transmission-south-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-55 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A long span of repeating open navy and blue frames receding to the right",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-direct-to-consumer-wellness-brand-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-51 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A column of stacked rounded forms in navy and blues, diminishing in size toward the top",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/case-study-diversified-manufacturing-group-india.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-57 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Several distinct navy and blue forms of different shape sharing one common base plate",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/contact-hero.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-14 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Two long arcs in navy and steel blue approaching from opposite sides and meeting at a single point",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-industries.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-34 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Nine tiles in a three-by-three grid, each a different tone of navy and blue",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-about.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-02 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Four nested rings seen slightly off-axis, the second from outside in steel blue",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-advisory.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-27 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A navy compass-like dial resting flat on an open plane, one bearing marked with a sand arc",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-case-studies.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-44 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A fanned set of navy and blue plates, each offset slightly from the one beneath",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-homepage.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-01 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts:
      "Three signal traces in navy and steel blue that drift apart and resolve into one steady line, with a thin sand accent",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-insights.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-13 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A stack of thin navy and blue plates, fanned apart at one side",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-application-engineering.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-29 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "An articulated navy and steel arm of three segments placing a pale cube onto a stack",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-application-estate-review.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-30 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A scattered field of navy and blue blocks on the left resolving into a sorted grid on the right",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-applied-ai.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-33 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A lattice of navy and steel nodes with exactly one node lit brighter than the rest",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-converged-flow.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-18 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A navy channel narrowing from wide to single file, small forms passing through in order",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-converged-momentum.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-19 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A wheel of angled navy and blue slabs mid-rotation, one slab leading the others",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-converged-pulse.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-17 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Concentric navy and blue rings radiating evenly outward from a single bright core",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-data-engineering.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-31 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Several navy and steel-blue pipes of different diameters running together",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-digital-data-ai.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-28 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A lattice of navy and blue spheres at even spacing, connected by thin lines",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-ecc-prism.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-20 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A solid navy beam entering a prism and leaving as four separated blue bands",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-enterprise-data-management.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-32 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Three stacked layers in navy, steel and pale blue, each feeding the one above through narrow connectors",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-enterprise-systems.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-15 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A long navy and steel rail carrying evenly spaced pale blue cubes of equal size",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-managed-services.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-24 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Stacked horizontal bands in navy, steel and pale blue of decreasing thickness, the top one widest",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-rise-s4hana.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-21 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A tower of stacked navy and blue plates lifting clear of its base, a gap opening beneath",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-salesforce.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-25 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A cloud-shaped cluster of small navy and blue cubes, denser at the centre",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-sap.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-16 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "One dense navy cube at centre with four lighter satellite cubes held on arms around it",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-smart-meter-to-cash.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-23 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A chain of linked navy and blue segments running left to right, each slightly thinner than the last",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-successfactors.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-22 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A ring of small identical navy and blue tiles, one lifted out of the ring and turned",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/service-workday.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-26 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A regular grid of pale blue square cells framed in navy, with one cell raised above the plane",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/pages-services.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-61 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "Three horizontal navy and blue bands of equal weight, each carrying a different count of small cubes",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/about-credentials-awards.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-63 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A shallow stack of navy-framed plates seen at a slight angle, one standing proud",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/services-how-we-price.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-26-spec63-62 (Firefly Upscaler 4x)",
    acquired: "2026-11-26",
    depicts: "A balance beam at rest on a navy base, equal pale blue cubes on both pans",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/manifesto-claims-check.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-12-01-flat3-claims-1 (cut out solid for a navy band)",
    acquired: "2026-12-01",
    depicts:
      "Flat illustration of three tall panels, a list with one tagged row, a calendar page with a check mark and a certificate with a seal, as a woman holds a magnifying glass up to them and a man points at the calendar",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/advisory-transformation-strategy.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-27-adv-01 (2K)",
    acquired: "2026-11-27",
    depicts:
      "A thin steel-blue track on a low plinth rising gently then steeply, with gate posts along it and an early post in sand",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/advisory-enterprise-architecture.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-27-adv-02 (2K)",
    acquired: "2026-11-27",
    depicts: "Eight small matte blocks in a ring, each joined by one rod to a central steel-blue hub block",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/advisory-data-protection.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-27-adv-03 (2K)",
    acquired: "2026-11-27",
    depicts: "A matte filing drawer half open, its cards sorted and tagged, with a small round lock dial in sand",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
  {
    file: "public/hero/advisory-ai-governance.webp",
    source: "licensed-generative",
    provider: "Adobe Firefly",
    reference: "firefly-image5-2026-11-27-adv-04 (2K)",
    acquired: "2026-11-27",
    depicts: "Three stepped rails with increasing checkpoints, the last on the top rail a raised sand seal",
    aiGenerated: true,
    approvedBy: "Rudra Shatapathy",
  },
];

/**
 * Folders whose contents are ours by definition and need no line above.
 *
 * Shorter than the old allow-list on purpose. `public/industries` and `public/insights/body` were
 * on that list and both turned out to contain things nobody had looked at — twenty-three stock
 * photographs in the first, inherited article artwork in the second. A folder exemption is a
 * statement of belief about a folder; these four are the ones the belief survived.
 */
export const OUR_OWN_IMAGE_FOLDERS = [
  "public/heroes", // generated from assets/hero-images by npm run heroes
  "public/events", // our people at our events
  "public/awards", // our certificates and award plaques
  "public/brand", // our marks
  "public/team", // our colleagues, photographed with their knowledge
  "public/testimonials", // named individuals, behind the per-person consent gate
  "public/youtube", // stills from our own channel
  "public/video", // our own clip and its poster
  "public/reports", // pages from our own assessment reports, client names removed (MD Office, 2 Dec 2026)
  "public/home/pillars", // stills of the site's own pillar hero canvases (components/services-v1), rendered in-house, 14 Dec 2026
  "public/insights/harness", // the two figures from our own white paper (The Integrated Enterprise Harness, Dec 2026)
];

/** Folders holding third-party marks, governed by trademark rather than by a stock licence. */
export const TRADEMARK_IMAGE_FOLDERS = ["public/logos", "public/partners", "public/industries"];

/**
 * The date the interim policy stops being interim.
 *
 * Twelve months from the decision. By then the collection programme in docs/IMAGE_POLICY.md
 * should have produced enough of our own material to replace what is licensed, and this register
 * says precisely which files those are.
 *
 * The build warns from thirty days out and fails the day after. Moving the date without doing the
 * replacement is the same failure the capability register's date has, and the same answer applies:
 * it has to be somebody's deliberate act, in a commit, with their name on it.
 */
export const INTERIM_POLICY_REVIEW = "2027-11-20";

/** Approved providers. Anything else needs a decision before it reaches a pull request. */
export const APPROVED_PROVIDERS = [
  "Adobe Firefly", // approved by Rudra Shatapathy for one month (24 Nov 2026)
  "Adobe Stock", // licence plus scoped IP indemnity — the only option on the table that indemnifies
  "Runway", // clearest written no-watermark policy of the generative tools reviewed
  "Google AI Pro (Veo)", // paid tier permits export without the visible mark; SynthID is retained
  "In2IT Marketing", // our own photography and commissioned illustration
];
