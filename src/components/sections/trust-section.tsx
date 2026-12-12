import Link from "next/link";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionBadge } from "@/components/ui/section-badge";
import { PixelField } from "@/components/ui/pixel-field";
import { siteConfig } from "@/content/site";

const pillars = [
  { icon: "shield", title: "Secure Infrastructure", description: "Reliable hosting, SSL and platform stability for your live OneLink.", tag: "SSL + hosting included" },
  { icon: "phone", title: "Mobile-First by Default", description: "Designed around how customers actually browse, tap and act.", tag: "Built for one-thumb use" },
  { icon: "bolt", title: "Fast Content Updates", description: "Keep prices, timings and menus current with your selected plan.", tag: "Updates on your plan" },
  { icon: "spark", title: "Brand-Led Design", description: "Customised around your identity, colours and customer flow.", tag: "Your colours, your style" },
] as const;

export function TrustSection() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Hello OneLink, I want to talk to your team.")}`;

  return (
    <section className="section-shell relative overflow-hidden bg-transparent px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal y={12}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionBadge label="Why businesses trust OneLink" />
              <h2 className="font-display mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0b1b2e] sm:text-[40px] lg:text-[46px]">
                Built for real business,
                <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">every single day.</span>
              </h2>
              <p className="mt-4 max-w-[54ch] text-[14px] font-medium leading-[1.7] text-[#64748b] sm:text-[16px]">Reliable infrastructure, real people and a clear process, so your OneLink keeps working while you run the business.</p>
            </div>
            <Link href="/#contact" className="group ol-btn ol-btn-primary w-full shrink-0 sm:w-fit">Build Your OneLink <span aria-hidden className="ol-btn-ic end">→</span></Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-[0.9fr_2fr] lg:gap-5">
          <Reveal y={14} className="h-full">
            <article className="ol-surface-dark flex h-full min-h-[360px] flex-col overflow-hidden rounded-[24px] p-7 shadow-[0_34px_80px_-44px_rgba(10,40,120,0.75)] sm:p-8">
              <PixelField cols={14} rows={14} density={0.2} className="-z-0" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,transparent,rgba(5,12,36,0.85))]" aria-hidden />
              <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold text-[#cfe6ff]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3ee07d] shadow-[0_0_8px_#3ee07d]" /> Human support
              </span>
              <h3 className="font-display relative mt-5 max-w-[13ch] text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[30px]">Real people, not a ticket queue.</h3>
              <p className="relative mt-3 max-w-[26ch] text-[14px] font-medium leading-[1.65] text-white/65">Talk to our team on WhatsApp for setup, launch and eligible updates.</p>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="ol-btn ol-btn-light relative mt-8 w-fit lg:mt-auto">
                <span className="ol-btn-ic !bg-[#25D366]"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></span> Chat with us
              </a>
            </article>
          </Reveal>

          <Reveal y={14} delay={0.06} className="h-full">
            <div className="grid h-full overflow-hidden rounded-[24px] border border-[#dbe8f3] bg-white shadow-[0_24px_60px_-48px_rgba(8,60,120,0.5)] sm:grid-cols-2">
              {pillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className={`group relative flex flex-col p-6 transition-colors duration-300 hover:bg-[#f7fbff] sm:p-8 ${index > 0 ? "border-t border-[#e6eef6]" : ""} ${index === 1 ? "sm:border-t-0" : ""} ${index % 2 === 1 ? "sm:border-l" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="ol-icon-tile transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon name={pillar.icon} className="h-[19px] w-[19px]" />
                    </span>
                    <span className="text-[12px] font-semibold tabular-nums text-[#a9bccd]">0{index + 1}</span>
                  </div>
                  <h3 className="font-display mt-6 text-[18px] font-bold leading-tight tracking-[-0.03em] text-[#0b1b2e]">{pillar.title}</h3>
                  <p className="mt-2 text-[14px] font-medium leading-[1.65] text-[#64748b]">{pillar.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0a6fd6]">
                    <Icon name="check" className="h-3.5 w-3.5" /> {pillar.tag}
                  </span>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
