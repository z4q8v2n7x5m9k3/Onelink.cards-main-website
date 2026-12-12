"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons";
import { SectionBadge } from "@/components/ui/section-badge";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/content/site";

const faqs = [
  { question: "What exactly is OneLink?", answer: "OneLink is a custom digital business page that brings your services, products, information and important customer actions into one shareable link and QR code." },
  { question: "Is OneLink the same as Linktree?", answer: "No. OneLink is designed around your business, brand and customer journey rather than acting as a simple list of links." },
  { question: "Why do I need OneLink if I already have Instagram or a website?", answer: "OneLink gives customers one focused place to find key information and take action quickly, while working alongside your website and social profiles." },
  { question: "Can customers book or order through OneLink?", answer: "Yes. Depending on your plan and setup, OneLink can support booking, enquiry, ordering and other guided customer actions." },
  { question: "What does the hosting and maintenance fee cover?", answer: "It covers continued hosting, technical maintenance and the ongoing availability of your OneLink experience." },
  { question: "Can I update the content later?", answer: "Yes. Content updates can be handled through the support and management options included with your selected plan." },
  { question: "How long does setup take?", answer: "Most OneLinks are ready for review within 3–7 working days after we receive the required content and details." },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent("Hello OneLink, I have a question.")}`;
  const callHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;

  return (
    <section id="faqs" className="section-shell scroll-mt-28 bg-transparent px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <Reveal y={12}>
          <div className="lg:sticky lg:top-32">
            <SectionBadge label="FAQs" />
            <h2 className="font-display mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0b1b2e] sm:text-[40px] lg:text-[46px]">
              Questions?
              <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">We&apos;ve got answers.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] font-medium leading-[1.7] text-[#5d6f82]">
              Everything about setup, customer actions, support and launching your OneLink.
            </p>

            <div className="ol-surface-dark mt-8 overflow-hidden rounded-[22px] p-6 shadow-[0_30px_60px_-40px_rgba(10,40,130,0.8)]">
              <p className="font-display relative text-[19px] font-semibold tracking-[-0.03em]">Still have a question?</p>
              <p className="relative mt-1.5 text-[13.5px] font-medium leading-relaxed text-white/65">Talk to a real person from our team on WhatsApp or call.</p>
              <div className="relative mt-5 flex flex-wrap gap-2.5">
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="ol-btn ol-btn-light !text-[14px]">
                  <span className="ol-btn-ic !bg-[#25D366] !text-white"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></span> WhatsApp
                </a>
                <a href={callHref} className="ol-btn ol-btn-glass !text-[14px]">
                  <span className="ol-btn-ic"><Icon name="phone" className="h-4 w-4" /></span> Call us
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} y={14}>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={cn(
                    "rounded-[20px] border bg-white transition-all duration-300",
                    isOpen ? "border-[#9fd1ed] shadow-[0_24px_50px_-36px_rgba(0,100,170,0.55)]" : "border-[#e1ecf3] hover:border-[#c3dfef]",
                  )}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    aria-expanded={isOpen}
                  >
                    <span className={cn("font-display w-7 shrink-0 text-[14px] font-bold tabular-nums transition-colors", isOpen ? "text-[#0090e0]" : "text-[#a3b3c2]")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-[16px] font-bold leading-[1.35] text-[#0b1b2e] sm:text-[18px]">{faq.question}</span>
                    <span
                      className={cn(
                        "relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300",
                        isOpen ? "rotate-180 bg-[linear-gradient(135deg,#00A9FF,#0077FF)] text-white" : "bg-[#eef6fc] text-[#0b6ea8]",
                      )}
                      aria-hidden="true"
                    >
                      <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
                      <span className={cn("absolute h-3.5 w-[2px] rounded-full bg-current transition", isOpen && "scale-y-0")} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <p className="max-w-[64ch] pb-6 pl-[64px] pr-6 text-[14.5px] font-medium leading-[1.75] text-[#5d6f82] sm:pl-[68px] sm:text-[15px]">{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
