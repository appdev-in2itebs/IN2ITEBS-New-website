import { RegionPage, regionMetadata } from "@/components/sections/region-page";

export const metadata = regionMetadata("ae");
/** Open roles change in /admin at any time. */
export const revalidate = 300;

export default function Page() {
  return <RegionPage code="ae" />;
}
