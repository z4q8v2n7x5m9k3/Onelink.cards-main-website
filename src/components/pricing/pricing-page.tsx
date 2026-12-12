"use client";

import { useState } from "react";
import Link from "next/link";
import { pricingPlans, siteConfig, type IconName, type Plan } from "@/content/site";
import { planCompareRows } from "@/content/plan-compare";
import { Icon } from "@/components/icons";
import { BuyButton } from "@/components/payment/buy-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionBadge } from "@/components/ui/section-badge";
import { PixelField } from "@/components/ui/pixel-field";
import { cn, formatCurrency } from "@/lib/utils";

const careOptions = [
  { id: "3-month", label: "3 months" },
  { id: "6-month", label: "6 months" },
  { id: "12-month", label: "12 months", note: "Best value" },
] as const;

type CareId = (typeof careOptions)[number]["id"];

const planDetails: Record<string, { tagline: string; forWho: string; features: string[] }> = {
  essential: {
    tagline: "Smart Business Presence",
    forWho: "A professional page with every essential customer action.",
    features: ["Custom OneLink", "Business details and content", "Call, WhatsApp, Maps & Pay", "QR code, gallery and social links", "3 managed updates every month"],
  },
  signature: {
    tagline: "Smart Business Growth",
    forWho: "For businesses that want more leads, bookings and orders.",
    features: ["Everything in Essential", "Menu, services or portfolio", "Booking, enquiries and order requests", "Reviews and customer actions", "Admin panel for images, items, prices and offers", "Basic analytics"],
  },
  elite: {
    tagline: "Smart Business Management",
    forWho: "Advanced management, operations and priority support.",
    features: ["Everything in Signature", "Advanced admin dashboard", "Bookings, orders and lead management", "Pricing and availability controls", "Enhanced analytics and staff access", "Priority technical support"],
  },
};

const premiumFeatures: { icon: IconName; title: string; text: string }[] = [
  { icon: "spark", title: "Bespoke design", text: "A one-of-one design built around your brand system." },
  { icon: "map", title: "Multi-branch setup", text: "Every location with its own page, maps and timings." },
  { icon: "building", title: "Franchise management", text: "Central control across franchises and outlets." },
  { icon: "qr", title: "Bulk deployment", text: "Roll out OneLinks and QR codes at scale." },
  { icon: "chart", title: "Custom dashboards", text: "Reports and insights shaped around how you work." },
  { icon: "invoice", title: "CRM, POS & bookings", text: "Connect the tools your business already runs on." },
  { icon: "bolt", title: "APIs & automation", text: "Custom flows, webhooks and integrations." },
  { icon: "user", title: "Priority support", text: "A dedicated team for setup, launch and beyond." },
];

const pricingFaqs = [
  { q: "What is the one-time setup fee?", a: "It covers the complete design, development, content setup and testing of your OneLink. You pay it once." },
  { q: "What does Platform Care include?", a: "Hosting, SSL, platform updates and support for the period you choose: 3, 6 or 12 months." },
  { q: "Is GST included?", a: "No. All prices are shown before GST. 18% GST is added at billing." },
  { q: "Can I upgrade my plan later?", a: "Yes. Talk to our team and we will help you move to a higher plan when your business needs it." },
];

export function PricingPage() {
  const [care, setCare] = useState<CareId>("6-month");
  const plans = pricingPlans.filter((plan) => plan.id !== "enterprise");
  const premium = pricingPlans.find((plan) => plan.id === "enterprise");
  const premiumHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Hello OneLink, I want to discuss a OneLink Premium custom build.")}`;

  return (
    <main className="overflow-x-clip bg-[#f6f9fd]">
      {/* Header */}
      <section className="relative isolate overflow-hidden px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-40 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(56,120,255,0.16),transparent_70%)]" aria-hidden />
        <div className="ol-bars pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-70 [mask-image:radial-gradient(ellipse_70%_90%_at_50%_0%,transparent_25%,black_55%,transparent_85%)]" aria-hidden />
        <div className="mx-auto max-w-3xl text-center">
          <Reveal y={10} alwaysShow>
            <SectionBadge label="Pricing" />
            <h1 className="font-display mt-6 text-[38px] font-bold leading-[1.04] tracking-[-0.055em] text-[#0b1b2e] sm:text-[56px] lg:text-[64px]">
              Simple pricing.
              <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">Premium results.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[52ch] text-[15px] font-medium leading-[1.7] text-[#5d6f82] sm:text-[17px]">
              Pay a one-time setup fee, then choose how long you want Platform Care. No hidden charges.
            </p>
          </Reveal>

          <Reveal y={10} delay={0.08} alwaysShow>
            <div className="mt-9 inline-flex rounded-full border border-[#d6e6f4] bg-white p-1 shadow-[0_14px_34px_-26px_rgba(8,60,120,0.55)]" role="radiogroup" aria-label="Platform Care duration">
              {careOptions.map((option) => {
                const active = option.id === care;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setCare(option.id)}
                    className={cn(
                      "relative inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-all duration-300 sm:px-5",
                      active ? "bg-[linear-gradient(135deg,#00A9FF,#1E78FF)] text-white shadow-[0_10px_22px_-12px_rgba(30,120,255,0.8)]" : "text-[#4a5d72] hover:text-[#0b1b2e]",
                    )}
                  >
                    {option.label}
                    {"note" in option ? <span className={cn("hidden rounded-full px-1.5 py-0.5 text-[10px] font-bold sm:inline", active ? "bg-white/20" : "bg-[#eaf4ff] text-[#1E78FF]")}>{option.note}</span> : null}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Plans */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.06} y={14} alwaysShow className="h-full">
              <PlanCard plan={plan} care={care} featured={plan.id === "signature"} />
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-7xl text-center text-[13px] font-medium text-[#7a8b9c]">
          All prices in INR, before 18% GST. Platform Care renews for the period you choose. <Link href="/terms" className="font-semibold text-[#1E78FF] underline decoration-[#1E78FF]/30 underline-offset-4">Terms apply</Link>
        </p>
      </section>

      {/* Premium */}
      {premium ? (
        <section className="px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
          <Reveal y={14}>
            <div className="ol-surface-dark mx-auto max-w-7xl overflow-hidden rounded-[28px] px-6 py-12 shadow-[0_40px_90px_-50px_rgba(10,40,130,0.85)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <PixelField cols={28} rows={14} density={0.12} className="[mask-image:radial-gradient(ellipse_60%_70%_at_20%_10%,black,transparent_75%)]" />
              <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                <div className="flex flex-col">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#cfe6ff]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5cc0ff] shadow-[0_0_8px_#5cc0ff]" /> OneLink Premium
                  </span>
                  <h2 className="font-display mt-5 text-[32px] font-semibold leading-[1.06] tracking-[-0.05em] sm:text-[44px]">
                    A custom build for
                    <span className="block bg-[linear-gradient(95deg,#8fd8ff,#c3ccff)] bg-clip-text pb-1 text-transparent">brands that need more.</span>
                  </h2>
                  <p className="mt-4 max-w-[44ch] text-[15px] font-medium leading-[1.7] text-white/65">
                    For established businesses, agencies and multi-location brands that need bespoke design, advanced features and a dedicated setup team.
                  </p>
                  <div className="mt-8 lg:mt-auto lg:pt-10">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/50">Starting from</p>
                    <p className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-[44px] font-bold leading-none tracking-[-0.05em] tabular-nums">{formatCurrency(premium.setupAmount)}</span>
                      <span className="text-[13px] font-semibold text-white/55">+ GST</span>
                    </p>
                    <p className="mt-2 text-[13px] font-medium text-white/50">Final quote depends on your requirements.</p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <a href={premiumHref} target="_blank" rel="noreferrer" className="ol-btn ol-btn-light">
                        <span className="ol-btn-ic !bg-[#25D366] !text-white"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></span> Discuss your build
                      </a>
                      <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="ol-btn ol-btn-glass">
                        <span className="ol-btn-ic"><Icon name="phone" className="h-4 w-4" /></span> Book a call
                      </a>
                    </div>
                  </div>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {premiumFeatures.map((feature) => (
                    <li key={feature.title} className="ol-card-dark flex gap-4 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/20">
                      <span className="ol-icon-tile-dark"><Icon name={feature.icon} className="h-[18px] w-[18px]" /></span>
                      <span>
                        <span className="block text-[15px] font-semibold tracking-[-0.01em]">{feature.title}</span>
                        <span className="mt-1 block text-[13px] font-medium leading-relaxed text-white/55">{feature.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>
      ) : null}

      {/* Compare */}
      <section className="px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal y={12}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionBadge label="Compare" />
                <h2 className="font-display mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0b1b2e] sm:text-[40px]">
                  Every feature,
                  <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">side by side.</span>
                </h2>
              </div>
            </div>
          </Reveal>
          <Reveal y={12} delay={0.06}>
            <div className="mt-8 overflow-hidden rounded-[24px] border border-[#dbe8f3] bg-white shadow-[0_24px_60px_-48px_rgba(8,60,120,0.5)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#e6eef6]">
                      <th className="w-[40%] px-6 py-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7a8b9c]">Feature</th>
                      {plans.map((plan) => (
                        <th key={plan.id} className={cn("px-4 py-5 text-center text-[15px] font-bold text-[#0b1b2e]", plan.id === "signature" && "bg-[#f3f8ff]")}>
                          {plan.name}
                          {plan.id === "signature" ? <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#1E78FF]">Most popular</span> : null}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {planCompareRows.map(([feature, ...values]) => (
                      <tr key={feature} className="border-b border-[#eef3f8] last:border-0 transition-colors hover:bg-[#fafcff]">
                        <th className="px-6 py-4 text-[14px] font-medium text-[#24384d]">{feature}</th>
                        {values.map((value, column) => (
                          <td key={column} className={cn("px-4 py-4 text-center text-[13px] font-medium text-[#5d6f82]", column === 1 && "bg-[#f3f8ff]")}>
                            {value === "✓" ? (
                              <span className="mx-auto grid h-6 w-6 place-items-center rounded-full bg-[#e6f1ff] text-[#1E78FF]"><Icon name="check" className="h-3.5 w-3.5" /></span>
                            ) : value === "—" ? (
                              <span className="text-[#c3cfdb]">—</span>
                            ) : (
                              value
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-24 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal y={12}>
            <SectionBadge label="Pricing FAQs" />
            <h2 className="font-display mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0b1b2e] sm:text-[40px]">
              Clear answers,
              <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">no fine print.</span>
            </h2>
            <p className="mt-4 max-w-[40ch] text-[15px] font-medium leading-[1.7] text-[#5d6f82]">Still unsure which plan fits? Talk to us and we will help you choose.</p>
            <Link href="/support" className="ol-btn ol-btn-outline mt-6 w-fit">Contact support <span className="ol-btn-ic end !h-8 !w-8" aria-hidden>→</span></Link>
          </Reveal>
          <div className="divide-y divide-[#e3edf6] rounded-[24px] border border-[#dbe8f3] bg-white px-6 shadow-[0_24px_60px_-48px_rgba(8,60,120,0.5)] sm:px-8">
            {pricingFaqs.map((faq) => (
              <details key={faq.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#0b1b2e]">
                  {faq.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eef5fd] text-[#1E78FF] transition-transform duration-300 group-open:rotate-45">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10" /></svg>
                  </span>
                </summary>
                <p className="mt-3 max-w-[60ch] text-[14.5px] font-medium leading-[1.7] text-[#5d6f82]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function PlanCard({ plan, care, featured }: { plan: Plan; care: CareId; featured: boolean }) {
  const details = planDetails[plan.id];
  const careOption = plan.maintenanceOptions.find((option) => option.id === care) ?? plan.maintenanceOptions[1];
  const total = plan.setupAmount + (careOption?.price ?? 0);

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 transition duration-500 hover:-translate-y-1 sm:p-8",
        featured
          ? "ol-surface-dark shadow-[0_40px_80px_-44px_rgba(10,40,130,0.85)]"
          : "border border-[#dbe8f3] bg-white shadow-[0_24px_60px_-48px_rgba(8,60,120,0.5)]",
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className={cn("font-display text-[22px] font-semibold tracking-[-0.035em]", featured ? "text-white" : "text-[#0b1b2e]")}>{plan.name}</h2>
        {featured ? <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-[#cfe6ff]">Most popular</span> : null}
      </div>
      <p className={cn("mt-1 text-[13px] font-semibold", featured ? "text-[#8fd8ff]" : "text-[#1E78FF]")}>{details?.tagline}</p>
      <p className={cn("mt-3 text-[14px] font-medium leading-relaxed", featured ? "text-white/60" : "text-[#5d6f82]")}>{details?.forWho}</p>

      <div className={cn("mt-7 border-t pt-6", featured ? "border-white/10" : "border-[#e6eef6]")}>
        <p className={cn("text-[12px] font-semibold uppercase tracking-[0.12em]", featured ? "text-white/50" : "text-[#7a8b9c]")}>One-time setup</p>
        <p className="mt-2 flex items-baseline gap-1.5">
          <span className={cn("font-display text-[42px] font-bold leading-none tracking-[-0.05em] tabular-nums", featured ? "text-white" : "text-[#0b1b2e]")}>{formatCurrency(plan.setupAmount)}</span>
          <span className={cn("text-[12px] font-semibold", featured ? "text-white/50" : "text-[#7a8b9c]")}>+ GST</span>
        </p>
        <div className={cn("mt-5 flex items-center justify-between rounded-[14px] px-4 py-3 text-[13px] font-medium", featured ? "bg-white/[0.07] text-white/75" : "bg-[#f3f8fd] text-[#4a5d72]")}>
          <span>Platform Care · {careOption?.label}</span>
          <span className={cn("font-semibold tabular-nums", featured ? "text-white" : "text-[#0b1b2e]")}>{formatCurrency(careOption?.price ?? 0)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between px-4 text-[13px] font-medium">
          <span className={featured ? "text-white/55" : "text-[#7a8b9c]"}>First payment</span>
          <span className={cn("font-bold tabular-nums", featured ? "text-white" : "text-[#0b1b2e]")}>{formatCurrency(total)} <span className="font-medium opacity-60">+ GST</span></span>
        </div>
      </div>

      <BuyButton
        planId={plan.id}
        maintenanceId={careOption?.id}
        label={`Choose ${plan.name}`}
        variant={featured ? "white" : "primary"}
        className={cn("ol-btn mt-6 w-full !rounded-full !py-0", featured ? "ol-btn-light" : "ol-btn-primary")}
      />

      <ul className="mt-7 space-y-3">
        {details?.features.map((feature) => (
          <li key={feature} className={cn("flex items-start gap-3 text-[14px] font-medium leading-snug", featured ? "text-white/80" : "text-[#24384d]")}>
            <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", featured ? "bg-white/10 text-[#8fd8ff]" : "bg-[#e6f1ff] text-[#1E78FF]")}>
              <Icon name="check" className="h-3 w-3" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
