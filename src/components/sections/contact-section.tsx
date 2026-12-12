import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionBadge } from "@/components/ui/section-badge";
import { Icon } from "@/components/icons";
import { siteConfig } from "@/content/site";

export function ContactSection() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Hello OneLink, I would like to book a free demo for my business.")}`;

  return (
    <section
      id="contact"
      className="section-shell bg-transparent px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal x={-22} y={16}>
          <div className="relative overflow-hidden rounded-[28px] border border-[#d6e7f4] bg-[linear-gradient(135deg,#ffffff_0%,#f2f9ff_55%,#e3f2ff_100%)] px-6 py-9 shadow-[0_30px_70px_-50px_rgba(8,60,120,0.55)] sm:px-10 sm:py-10 lg:px-14 lg:py-12">
            <div className="ol-bars absolute inset-y-0 right-0 w-[55%] [mask-image:linear-gradient(270deg,black,transparent)]" />
            <div className="pointer-events-none absolute -bottom-24 -right-12 h-64 w-64 rounded-full bg-[#00A9FF]/15 blur-3xl" />
            <Image src="/onelink-logomark.png" alt="" width={3492} height={4652} className="pointer-events-none absolute -bottom-20 -right-4 h-[250px] w-auto rotate-[-8deg] object-contain opacity-[0.06] sm:right-8 sm:h-[320px]" aria-hidden="true" />
            <div className="relative grid gap-7 text-left lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
              <div>
                <SectionBadge label="Ready to Launch" />
                <h2 className="font-display mt-5 max-w-2xl text-[30px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0b1b2e] sm:text-[40px] lg:text-[46px]">Ready to launch <span className="bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text text-transparent">your OneLink?</span></h2>
                <p className="mt-4 max-w-2xl text-[14px] font-medium leading-[1.7] text-[#5d6f82] sm:text-[16px]">Bring your business into one professionally designed page and give customers a faster way to call, book, order, pay or visit.</p>
              </div>
              <div className="flex flex-col justify-start gap-3 sm:flex-row lg:flex-col lg:justify-end">
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="ol-btn ol-btn-primary min-w-[220px]">
                  <Icon name="whatsapp" className="h-[18px] w-[18px]" />
                  Start on WhatsApp
                </a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="ol-btn ol-btn-outline min-w-[220px]">
                  <Image src="/integration-logos/instagram.png" alt="" width={22} height={22} className="h-5 w-5 object-contain" />
                  Follow us on Instagram
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
