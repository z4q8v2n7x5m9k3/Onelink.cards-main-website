import Image from "next/image";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/content/site";

const steps = [
  {
    title: "Choose your plan",
    timing: "Day 1",
    description: "Pick a plan and send your logo, photos and services on WhatsApp.",
    illustration: <PlanIllustration />,
  },
  {
    title: "We design it for you",
    timing: "Day 2 – 5",
    description: "Our team builds every section around your brand and the actions you want.",
    illustration: <DesignIllustration />,
  },
  {
    title: "Review & go live",
    timing: "Day 5 – 7",
    description: "Approve the final page, get your custom QR and start sharing everywhere.",
    illustration: <LaunchIllustration />,
  },
];

export function AfterBookingSection() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Hello OneLink, I want to get started with my OneLink.")}`;

  return (
    <section id="how-it-works" className="section-shell relative scroll-mt-28 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="ol-surface-dark mx-auto max-w-7xl overflow-hidden rounded-[28px] px-5 py-12 shadow-[0_40px_90px_-50px_rgba(10,40,130,0.8)] sm:rounded-[32px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        
        <div className="relative mx-auto max-w-6xl">
          <Reveal y={12}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#cfe6ff]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5cc0ff] shadow-[0_0_8px_#5cc0ff]" /> How it works
                </p>
                <h2 className="font-display mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.05em] sm:text-[40px] lg:text-[46px]">
                  Live in 3–7 days.
                  <span className="block bg-[linear-gradient(95deg,#8fd8ff,#c3ccff)] bg-clip-text pb-1 text-transparent">Zero tech work for you.</span>
                </h2>
              </div>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="ol-btn ol-btn-light w-full sm:w-fit">
                <span className="ol-btn-ic !bg-[#25D366] !text-white"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></span>
                Get Started
              </a>
            </div>
          </Reveal>

          <div className="relative mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={0.06 + index * 0.08} y={16} className="h-full">
                <article className="ol-card-dark group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/20">
                  <div className="relative h-[200px] overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_50%_120%,rgba(80,150,255,0.35),transparent_65%)]">
                    {step.illustration}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-[11px] font-bold tabular-nums text-[#cfe6ff]">0{index + 1}</span>
                      <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-semibold text-white/60">{step.timing}</span>
                    </div>
                    <h3 className="font-display mt-4 text-[20px] font-semibold tracking-[-0.03em]">{step.title}</h3>
                    <p className="mt-2 text-[14px] font-medium leading-[1.65] text-white/60">{step.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanIllustration() {
  const plans = [
    { name: "Essential", price: "₹5,999" },
    { name: "Signature", price: "₹9,999", active: true },
    { name: "Elite", price: "₹16,999" },
  ];
  return (
    <div className="absolute inset-x-6 top-7 space-y-2" aria-hidden>
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={
            plan.active
              ? "flex items-center justify-between rounded-[14px] border border-[#2aa8ff]/60 bg-[#0a84ff]/20 px-4 py-3 shadow-[0_10px_30px_-10px_rgba(10,132,255,0.7)] transition-transform duration-500 group-hover:scale-[1.03]"
              : "flex items-center justify-between rounded-[14px] border border-white/10 bg-white/[0.04] px-4 py-2.5 opacity-70"
          }
        >
          <span className="flex items-center gap-2.5">
            <span className={plan.active ? "grid h-4 w-4 place-items-center rounded-full bg-[#2aa8ff]" : "h-4 w-4 rounded-full border border-white/30"}>
              {plan.active ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
            </span>
            <span className="text-[13px] font-bold text-white">{plan.name}</span>
          </span>
          <span className="text-[12px] font-semibold text-white/70">{plan.price}</span>
        </div>
      ))}
    </div>
  );
}

function DesignIllustration() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <div className="absolute left-1/2 top-6 h-[230px] w-[120px] -translate-x-1/2 overflow-hidden rounded-[22px] border-[3px] border-white/20 bg-[#0c1e52] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-y-2">
        <Image src="/pricing-mockup-burger-bazaar.png" alt="" width={1192} height={2504} className="h-auto w-full" />
      </div>
      <div className="absolute left-[12%] top-10 flex flex-col gap-2 rounded-[14px] border border-white/10 bg-[#0c1e52]/90 p-2.5 backdrop-blur">
        {["#e23b3b", "#f5a400", "#0a84ff", "#25D366"].map((color) => (
          <span key={color} className="h-5 w-5 rounded-full ring-2 ring-white/10" style={{ backgroundColor: color }} />
        ))}
      </div>
      <div className="absolute right-[9%] top-[46%] rounded-[12px] border border-white/10 bg-[#0c1e52]/90 px-3 py-2 backdrop-blur">
        <p className="font-display text-[15px] font-bold text-white">Aa</p>
        <p className="text-[9px] font-semibold text-white/50">Brand font</p>
      </div>
      <svg className="absolute right-[24%] top-[24%] h-6 w-6 text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 7-6 2-2 6z" /></svg>
    </div>
  );
}

function LaunchIllustration() {
  return (
    <div className="absolute inset-x-6 top-7" aria-hidden>
      <div className="rounded-[16px] border border-white/10 bg-[#0c1e52]/90 p-3 backdrop-blur">
        <div className="flex items-center gap-2 rounded-[10px] bg-white/[0.06] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#3ee07d] shadow-[0_0_10px_#3ee07d]" />
          <span className="truncate text-[12px] font-semibold text-white/85">yourbrand.onelink.cards</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="grid h-[72px] w-[72px] shrink-0 grid-cols-5 gap-[3px] rounded-[10px] bg-white p-2 transition-transform duration-500 group-hover:rotate-[-4deg]">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className={[0, 1, 3, 4, 5, 9, 12, 15, 19, 20, 21, 23, 24, 7, 17].includes(i) ? "rounded-[1px] bg-[#07111f]" : "rounded-[1px] bg-transparent"} />
            ))}
          </div>
          <div className="space-y-1.5">
            <span className="flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-2.5 py-1 text-[11px] font-bold text-[#5ef09a]">
              <Icon name="check" className="h-3 w-3" /> Approved
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-[#0a84ff]/20 px-2.5 py-1 text-[11px] font-bold text-[#8fd3ff]">
              <Icon name="qr" className="h-3 w-3" /> QR ready
            </span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[-6px] h-3 w-[86%] rounded-b-[14px] bg-white/[0.04]" />
    </div>
  );
}
