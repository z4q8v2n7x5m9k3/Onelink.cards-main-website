import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { FaqSection } from "@/components/sections/faq-section";
import { Reveal } from "@/components/ui/reveal";
import { SectionBadge } from "@/components/ui/section-badge";
import { siteConfig } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Support",
  description: "Talk to the OneLink team on WhatsApp, call or email for setup, updates and help with your OneLink.",
  path: "/support",
});

export default function SupportPage() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Hello OneLink, I need help with my OneLink.")}`;
  const callHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;
  const emailHref = `mailto:${siteConfig.contact.email}`;

  return (
    <main className="overflow-x-clip bg-[#f6f9fd]">
      <section className="relative isolate overflow-hidden px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-40 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(56,120,255,0.16),transparent_70%)]" aria-hidden />
        <div className="ol-bars pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-70 [mask-image:radial-gradient(ellipse_70%_90%_at_50%_0%,transparent_25%,black_55%,transparent_85%)]" aria-hidden />
        <Reveal y={10} alwaysShow>
          <div className="mx-auto max-w-3xl text-center">
            <SectionBadge label="Support" />
            <h1 className="font-display mt-6 text-[38px] font-bold leading-[1.04] tracking-[-0.055em] text-[#0b1b2e] sm:text-[56px] lg:text-[64px]">
              Real people.
              <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">Quick answers.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[50ch] text-[15px] font-medium leading-[1.7] text-[#5d6f82] sm:text-[17px]">
              Setup, updates, billing or a quick question. Reach our team the way that suits you.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.2fr_1fr_1fr]">
          <Reveal y={14} alwaysShow className="h-full">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="ol-surface-dark group flex h-full min-h-[300px] flex-col overflow-hidden rounded-[26px] p-7 shadow-[0_40px_80px_-44px_rgba(10,40,130,0.85)] transition duration-500 hover:-translate-y-1 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#25D366] text-white shadow-[0_12px_24px_-10px_rgba(37,211,102,0.7)]">
                <Icon name="whatsapp" className="h-6 w-6" />
              </span>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8fd8ff]">Fastest way</p>
              <h2 className="font-display mt-2 text-[28px] font-semibold tracking-[-0.04em]">Chat on WhatsApp</h2>
              <p className="mt-2 max-w-[34ch] text-[14.5px] font-medium leading-relaxed text-white/60">Send us a message and our team will reply right in your chat.</p>
              <span className="ol-btn ol-btn-light mt-8 w-fit lg:mt-auto">
                Start chat
                <span aria-hidden className="ol-btn-ic end !h-8 !w-8">→</span>
              </span>
            </a>
          </Reveal>

          <Reveal y={14} delay={0.06} alwaysShow className="h-full">
            <ContactCard href={callHref} icon="phone" eyebrow="Call us" title={siteConfig.contact.phone} text="Talk directly to our team about your OneLink." cta="Call now" />
          </Reveal>

          <Reveal y={14} delay={0.12} alwaysShow className="h-full">
            <ContactCard href={emailHref} icon="mail" eyebrow="Email us" title={siteConfig.contact.email} text="Best for detailed requests, files and billing questions." cta="Send email" />
          </Reveal>
        </div>

        <Reveal y={14} delay={0.1}>
          <div className="mx-auto mt-5 flex max-w-7xl flex-col gap-6 rounded-[26px] border border-[#dbe8f3] bg-white p-7 shadow-[0_24px_60px_-48px_rgba(8,60,120,0.5)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="ol-icon-tile"><Icon name="map" className="h-5 w-5" /></span>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7a8b9c]">Office</p>
                <p className="mt-1 text-[16px] font-semibold text-[#0b1b2e]">{siteConfig.contact.company}</p>
                <p className="mt-1 text-[14px] font-medium leading-relaxed text-[#5d6f82]">{siteConfig.contact.officeLines.join(", ")}</p>
              </div>
            </div>
            <a href={siteConfig.contact.mapsUrl} target="_blank" rel="noreferrer" className="ol-btn ol-btn-outline shrink-0">
              Get directions <span className="ol-btn-ic end !h-8 !w-8" aria-hidden>↗</span>
            </a>
          </div>
        </Reveal>
      </section>

      <div className="pt-10">
        <FaqSection />
      </div>
    </main>
  );
}

function ContactCard({ href, icon, eyebrow, title, text, cta }: { href: string; icon: "phone" | "mail"; eyebrow: string; title: string; text: string; cta: string }) {
  return (
    <a href={href} className="group flex h-full min-h-[300px] flex-col rounded-[26px] border border-[#dbe8f3] bg-white p-7 shadow-[0_24px_60px_-48px_rgba(8,60,120,0.5)] transition duration-500 hover:-translate-y-1 hover:border-[#b9d6f2] sm:p-8">
      <span className="ol-icon-tile !h-12 !w-12 !rounded-[14px]"><Icon name={icon} className="h-5 w-5" /></span>
      <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7a8b9c]">{eyebrow}</p>
      <h2 className="font-display mt-2 break-all text-[22px] font-semibold tracking-[-0.035em] text-[#0b1b2e]">{title}</h2>
      <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-[#5d6f82]">{text}</p>
      <span className="ol-btn ol-btn-primary mt-8 w-fit lg:mt-auto">
        {cta}
        <span aria-hidden className="ol-btn-ic end !h-8 !w-8">→</span>
      </span>
    </a>
  );
}
