import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { StatusPage } from "@/components/status-v1/status-page";

export const metadata = pageMetadata("/404/", {
  title: "Page not found",
  description: "The page you were looking for could not be found. It may have moved, or the link may be out of date.",
  robots: { index: false, follow: true },
});

export default function NotFound() {
  return (
    <StatusPage
      mark="apart"
      title="We can’t find that page."
      sub="The address may have changed, or the link may no longer be current. Use the links below to continue."
      actions={
        <>
          <Link href="/" className="sv-btn sv-btn--primary">
            Back to home
          </Link>
          <Link href="/contact/" className="sv-btn sv-btn--secondary">
            Contact us
          </Link>
        </>
      }
    />
  );
}
