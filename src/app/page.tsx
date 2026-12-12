import dynamic from "next/dynamic";
import { ClientLogoStrip } from "@/components/sections/client-logo-strip";
import { DemoShowcaseSection } from "@/components/sections/demo-showcase-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ActionStrip } from "@/components/sections/action-strip";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://getonelink.in/#website",
    url: "https://getonelink.in/",
    name: "OneLink",
    alternateName: ["OneLink Cards", "OneLink Smart Business Page"],
    inLanguage: "en-IN",
    publisher: { "@id": "https://getonelink.in/#organization" },
    about: { "@id": "https://getonelink.in/#brand" },
    relatedLink: "https://onelink.cards/",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://getonelink.in/#organization",
    name: "OneLink",
    alternateName: "OneLink Cards",
    url: "https://getonelink.in/",
    logo: {
      "@type": "ImageObject",
      url: "https://getonelink.in/onelink-primary-logo.png",
    },
    image: "https://getonelink.in/onelink-og-2026.jpg",
    description: "OneLink is a premium mobile-first smart business page and customer-action platform.",
    parentOrganization: { "@id": "https://getonelink.in/#parent-organization" },
    brand: { "@id": "https://getonelink.in/#brand" },
    sameAs: ["https://www.instagram.com/onelinkcards/", "https://onelink.cards/"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9622121100",
      email: "onelink@repixelx.tech",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Brand",
    "@id": "https://getonelink.in/#brand",
    name: "OneLink",
    alternateName: "OneLink Cards",
    url: "https://getonelink.in/",
    logo: "https://getonelink.in/onelink-primary-logo.png",
    description: "OneLink is a smart business page platform for customer actions.",
    sameAs: ["https://www.instagram.com/onelinkcards/", "https://onelink.cards/"],
    mainEntityOfPage: { "@id": "https://getonelink.in/#website" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://getonelink.in/#parent-organization",
    name: "Kriyon Group Private Limited",
    url: "https://www.kriyongroup.com/",
    subOrganization: { "@id": "https://getonelink.in/#organization" },
    brand: [
      { "@id": "https://getonelink.in/#brand" },
      { "@id": "https://getonelink.in/#repixelx-brand" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Brand",
    "@id": "https://getonelink.in/#repixelx-brand",
    name: "RePixelX",
    url: "https://www.repixelx.com/",
  },
];

const AfterBookingSection = dynamic(() =>
  import("@/components/sections/after-booking-section").then((m) => ({ default: m.AfterBookingSection })),
);
const FaqSection = dynamic(() =>
  import("@/components/sections/faq-section").then((m) => ({ default: m.FaqSection })),
);
const TrustSection = dynamic(() =>
  import("@/components/sections/trust-section").then((m) => ({ default: m.TrustSection })),
);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#edf6ff_0%,#f8fbfd_18%,#f2f8fd_38%,#f8fafc_58%,#eef6fd_78%,#f8fafc_100%)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[780px] bg-[radial-gradient(circle_at_50%_0%,rgba(0,169,255,0.22),transparent_56%),radial-gradient(circle_at_12%_8%,rgba(0,169,255,0.12),transparent_28%),linear-gradient(180deg,#edf6ff_0%,#f5f9fc_44%,rgba(245,249,252,0)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[1350px] h-[1900px] bg-[radial-gradient(circle_at_8%_25%,rgba(0,169,255,0.09),transparent_30%),radial-gradient(circle_at_92%_70%,rgba(56,189,248,0.1),transparent_32%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[3300px] h-[2200px] bg-[radial-gradient(circle_at_82%_20%,rgba(0,119,255,0.09),transparent_31%),radial-gradient(circle_at_14%_76%,rgba(14,165,233,0.08),transparent_28%)]" />
        <main className="page-shell">
          <HeroSection />
          <ActionStrip />
          <ClientLogoStrip />
          <DemoShowcaseSection />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-hidden><div className="ol-divider" /></div>
          <PricingSection />
          <AfterBookingSection />
          <TrustSection />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-hidden><div className="ol-divider" /></div>
          <FaqSection />
        </main>
      </div>
    </>
  );
}
