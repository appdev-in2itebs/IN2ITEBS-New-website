import * as held from "@/components/sections/region-page";
import * as v1 from "./region-page";
import { COUNTRY_PAGES_NEW } from "@/content/nav";

/**
 * Which design the country pages use. The new one shows in local development, and everywhere once
 * the pages are released (content/nav.ts, COUNTRY_PAGES_SHOWN); until then a production build,
 * the demo included, keeps the earlier design (owner, 23 Dec 2026).
 */
export const { RegionPage, regionMetadata, arabicMetadata } = COUNTRY_PAGES_NEW ? v1 : held;
