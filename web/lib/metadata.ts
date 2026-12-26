import type { Metadata } from "next";
import { SITE_URL } from "./utils";
const BRAND = "In2IT EBS";

/** Distinct search titles for parallel legacy pages until the approved page merges are complete. */
const seoTitleOverrides: Record<string, string> = {
  "/services/other-enterprise-solutions/": "Other Enterprise Services",
  "/services/sap-enterprise-solutions/": "SAP Consulting and Implementation",
  "/services/sap-grow-fast/": "Converged Pulse Cloud ERP Services",
  "/partners/sap-concur/": "SAP Concur Technology Overview",
  "/partners/oracle/": "Oracle Technology Overview",
  "/partners/microsoft/": "Microsoft Technology Overview",
  "/industries/banking/": "Banking and Insurance Services",
  "/industries/telecom/": "Telecommunications Industry Services",
  "/insights/revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions/":
    "Start Your SAP SuccessFactors Rollout with Employee Central",
  "/insights/igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas/":
    "Where to Start with AI in SAP SuccessFactors",
  "/insights/how-rise-with-sap-s-4hana-cloud-can-transform-your-business/": "What a RISE with SAP Subscription Covers",
  "/insights/grow-with-sap/": "What GROW with SAP Asks of Your Business",
};

export function pageMetadata(path: string, input: Metadata): Metadata {
  const canonical = new URL(path, SITE_URL).toString();
  const metadataInput = seoTitleOverrides[path] ? { ...input, title: seoTitleOverrides[path] } : input;
  const absolute =
    typeof metadataInput.title === "object" && metadataInput.title !== null && "absolute" in metadataInput.title
      ? String(metadataInput.title.absolute)
      : null;
  const plain = typeof metadataInput.title === "string" ? metadataInput.title : null;
  const socialTitle = absolute ?? (plain ? `${plain} · ${BRAND}` : BRAND);
  const description =
    metadataInput.description ??
    "In2IT EBS is an enterprise technology consultancy. We advise on transformation, implement SAP, Salesforce and Workday, and build data and AI systems.";
  return {
    ...metadataInput,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: BRAND,
      title: socialTitle,
      description,
      url: canonical,
      images: [{ url: "/opengraph-image/", width: 1200, height: 630, alt: "In2IT EBS: enterprise transformation" }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@in2itebs_",
      title: socialTitle,
      description,
      images: ["/opengraph-image/"],
    },
  };
}
