import type { Metadata } from "next";
import { PricingPage } from "@/components/pricing/pricing-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Pricing & Packages",
  description:
    "Compare OneLink Essential, Signature, Elite and Premium packages, choose Platform Care, and see your complete package price.",
  path: "/pricing",
});

export default function Pricing() {
  return <PricingPage />;
}
