import { RegionPage, regionMetadata } from "@/components/sections/region-page";

export const metadata = regionMetadata("sg");
/** Open roles change in /admin at any time. */
export const revalidate = 300;

export default function Page() {
  return <RegionPage code="sg" />;
}
