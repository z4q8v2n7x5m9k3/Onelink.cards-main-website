import Image from "next/image";
import Link from "next/link";
import { PixelField } from "@/components/ui/pixel-field";
import { Icon } from "@/components/icons";
import { Wordmark } from "@/components/ui/brand-mark";
import { siteConfig } from "@/content/site";
import { portfolioItems } from "@/content/portfolio";

const footerBusinesses = ["burger-bazaar", "new-vision", "vastukar", "darzies-couture"].flatMap((id) => {
  const item = portfolioItems.find((portfolioItem) => portfolioItem.id === id);
  return item ? [item] : [];
});

export function Footer() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  const callHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;
  const emailHref = `mailto:${siteConfig.contact.email}`;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-x-clip bg-[linear-gradient(180deg,#0b1d55_0%,#081540_38%,#050c24_100%)] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(70,140,255,0.55)_0%,rgba(70,140,255,0)_70%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden" aria-hidden>
        <PixelField cols={32} rows={11} density={0.14} className="gap-[4px] [mask-image:radial-gradient(ellipse_70%_90%_at_50%_0%,black_20%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
        {/* Sign-off */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="relative mx-auto mb-9 grid h-16 w-16 place-items-center" aria-hidden>
            <span className="absolute inset-0 rounded-[20px] bg-[#3b82ff]/40 blur-xl" />
            <span className="relative grid h-16 w-16 place-items-center rounded-[20px] border border-white/20 bg-[linear-gradient(180deg,#14306f,#0a1a46)] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_20px_40px_-16px_rgba(0,0,0,0.6)]">
              <Image src="/onelink-logomark.png" alt="" width={3492} height={4652} className="h-8 w-auto brightness-0 invert" />
            </span>
          </div>
          <h2 className="font-display text-[36px] font-semibold leading-[1.04] tracking-[-0.05em] sm:text-[54px] lg:text-[64px]">
            Stop sharing links.
            <span className="block bg-[linear-gradient(95deg,#8fd8ff,#c3ccff)] bg-clip-text pb-1 text-transparent">Share OneLink.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[15px] font-medium leading-[1.7] text-white/65 sm:text-[16px]">
            Your business, in one premium page. Live in 3 to 7 days, with our team doing the work.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="ol-btn ol-btn-light">
              <span className="ol-btn-ic !bg-[#25D366] !text-white"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></span> WhatsApp us
            </a>
            <a href={callHref} className="ol-btn ol-btn-glass">
              <span className="ol-btn-ic"><Icon name="phone" className="h-4 w-4" /></span> {siteConfig.contact.phone}
            </a>
          </div>
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.05] py-1.5 pl-1.5 pr-4 backdrop-blur">
            <div className="flex -space-x-2">
              {footerBusinesses.map((business) => (
                <span key={business.id} className="relative block h-7 w-7 overflow-hidden rounded-full border-2 border-[#0b1d55] bg-[#14306f]">
                  <Image src={business.image} alt="" fill sizes="28px" className="object-cover object-top" />
                </span>
              ))}
            </div>
            <span className="text-[12.5px] font-semibold text-white/75">
              <span className="text-[#ffc34d]">★ 5.0</span> · 24+ businesses already live
            </span>
          </div>
        </div>

        <div className="mt-16 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)] sm:mt-20" />

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-14 pt-14 sm:grid-cols-3 lg:grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr_1.3fr] lg:gap-8">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Wordmark className="!h-auto !w-[118px] brightness-0 invert" alt="OneLink" />
            <p className="mt-5 max-w-[30ch] text-[14px] font-medium leading-[1.7] text-white/60">
              One professionally designed page for your services, products, payments, bookings and reviews, with a custom QR for every counter.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialIcon href={whatsappHref} label="WhatsApp" hover="!border-transparent !bg-[#25D366] hover:brightness-110"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></SocialIcon>
              <SocialIcon href={siteConfig.social.instagram} label="Instagram" hover="!border-transparent !bg-white hover:brightness-105"><Image src="/integration-logos/instagram.png" alt="" width={24} height={24} className="h-[22px] w-[22px] object-contain" /></SocialIcon>
              <SocialIcon href={callHref} label="Call" hover="hover:bg-[#1E78FF] hover:border-[#1E78FF]"><Icon name="phone" className="h-[17px] w-[17px]" /></SocialIcon>
              <SocialIcon href={emailHref} label="Email" hover="hover:bg-[#1E78FF] hover:border-[#1E78FF]"><Icon name="mail" className="h-[18px] w-[18px]" /></SocialIcon>
            </div>
          </div>

          <FooterColumn title="Explore">
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/pricing/compare">Compare Plans</Link>
            <Link href="/#how-it-works">How It Works</Link>
            <Link href="/#faqs">FAQs</Link>
          </FooterColumn>

          <FooterColumn title="Support">
            <Link href="/support">Support Center</Link>
            <a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={callHref}>Call Us</a>
            <a href={emailHref}>Email</a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </FooterColumn>

          <FooterColumn title="Legal">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/refund">Refund Policy</Link>
          </FooterColumn>

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <FooterTitle>Office</FooterTitle>
            <div className="mt-4 space-y-3 text-[14px] font-medium leading-relaxed text-white/60">
              <a href={emailHref} className="block break-all transition hover:text-white">{siteConfig.contact.email}</a>
              <address className="not-italic">
                <strong className="block font-semibold text-white/85">{siteConfig.contact.company}</strong>
                {siteConfig.contact.officeLines.map((line) => <span key={line} className="block">{line}</span>)}
              </address>
              <a href={siteConfig.contact.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8fd8ff] transition hover:text-white">
                <Icon name="map" className="h-4 w-4" /> Get directions ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Big wordmark */}
      <div className="pointer-events-none relative mx-auto max-w-7xl select-none overflow-hidden px-5 sm:px-8 lg:px-10" aria-hidden>
        <p className="font-display translate-y-[22%] bg-[linear-gradient(180deg,rgba(143,216,255,0.22)_0%,rgba(143,216,255,0.02)_85%)] bg-clip-text text-center text-[26vw] font-bold leading-[0.8] tracking-[-0.07em] text-transparent lg:text-[300px]">
          OneLink
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-[12px] font-medium text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {year} OneLink. <a href="https://www.kriyongroup.com/" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">A venture by Kriyon Group Pvt. Ltd. ↗</a></p>
          <div className="flex items-center gap-4">
            <p>Designed and built by <a href="https://www.repixelx.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/75 transition hover:text-white">RepixelX Studio ↗</a></p>
            <a href="#" aria-label="Back to top" className="hidden h-8 w-8 place-items-center rounded-[10px] border border-white/12 bg-white/[0.06] text-white/70 transition hover:-translate-y-0.5 hover:text-white sm:grid">
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 13V3" /><path d="M3.5 7.5 8 3l4.5 4.5" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[12px] font-semibold text-white/45">{children}</h3>;
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <FooterTitle>{title}</FooterTitle>
      <div className="mt-4 flex flex-col items-start gap-3 text-[14px] font-medium text-white/80 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1 [&_a]:transition [&_a:hover]:translate-x-0.5 [&_a:hover]:text-[#8fd8ff]">{children}</div>
    </div>
  );
}

function SocialIcon({ href, label, hover, children }: { href: string; label: string; hover: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/85 backdrop-blur transition duration-300 hover:-translate-y-1 hover:text-white hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.6)] ${hover}`}
    >
      {children}
    </a>
  );
}
