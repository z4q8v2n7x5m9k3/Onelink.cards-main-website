"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, siteConfig } from "@/content/site";
import { Wordmark } from "@/components/ui/brand-mark";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useSplashComplete } from "@/components/ui/splash-context";

export function Navbar() {
  const splashComplete = useSplashComplete();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello OneLink, I want to discuss OneLink for my business.",
  )}`;
  const callHref = `tel:+${siteConfig.contact.whatsappNumber}`;
  const instagramHref = "https://www.instagram.com/onelinkcards";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-3 z-[100] sm:top-4", !splashComplete && "pointer-events-none")}>
      <motion.div
        initial={false}
        animate={splashComplete ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -10, scale: 0.985 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative mx-auto w-[calc(100%-20px)] max-w-[1120px] overflow-hidden border border-[#e6edf5] bg-white/[0.94] backdrop-blur-xl transition-[box-shadow,max-width] duration-500 sm:w-[90%]",
          scrolled || isMenuOpen
            ? "shadow-[0_1px_2px_rgba(11,27,46,0.05),0_16px_40px_-22px_rgba(11,27,46,0.35)] lg:max-w-[1040px]"
            : "shadow-[0_1px_2px_rgba(11,27,46,0.04),0_10px_30px_-22px_rgba(11,27,46,0.25)]",
          "rounded-[28px] sm:rounded-[32px]",
        )}
      >
        <div className="grid min-h-[56px] grid-cols-[1fr_auto] items-center gap-3 py-1.5 pl-4 pr-1.5 sm:min-h-[62px] sm:pl-6 sm:pr-2 lg:grid-cols-[minmax(160px,1fr)_auto_minmax(160px,1fr)] lg:gap-6 lg:pl-7 lg:pr-2.5">
          <Link href="/" aria-label="OneLink home" className="group flex min-w-0 shrink-0 flex-col items-start justify-center">
            <Wordmark priority className="!h-auto !w-[106px] transition-transform duration-300 group-hover:scale-[1.025] sm:!w-[124px]" />
            <span className="mt-0.5 pl-[2px] text-[6.5px] font-extrabold uppercase leading-none tracking-[0.17em] text-[#718096] sm:text-[7.5px]">
              Smart Business Page
            </span>
          </Link>

          <div className="hidden items-center justify-center lg:flex">
            <nav className="flex items-center gap-1 text-[14px] font-medium text-[#4a5b70]">
              {navItems.map((item) => {
                const isActive = item.href === pathname;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 tracking-[-0.01em] transition duration-300",
                      isActive ? "bg-[#f1f5fa] font-semibold text-[#0b1b2e]" : "hover:text-[#0b1b2e]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2">
            <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Book a demo on WhatsApp" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[linear-gradient(135deg,#00A9FF,#0077FF)] px-4 text-[13.5px] font-semibold tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_18px_-10px_rgba(0,119,255,0.8)] lg:hidden">
              <Icon name="whatsapp" className="h-4 w-4" />
              Book Demo
            </a>
            <a href={instagramHref} target="_blank" rel="noreferrer" aria-label="Follow OneLink on Instagram" className="hidden h-10 w-10 place-items-center rounded-full transition duration-300 hover:bg-[#f1f5fa] lg:grid">
              <Image src="/integration-logos/instagram.png" alt="" width={24} height={24} className="h-[22px] w-[22px] object-contain" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="ol-btn ol-btn-primary !hidden !h-11 lg:!inline-flex"
            >
              <span className="ol-btn-ic !h-8 !w-8">
                <Icon name="whatsapp" className="h-[17px] w-[17px]" />
              </span>
              <span>Book Demo</span>
            </a>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="group flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f5fa] text-[#0b1b2e] transition-all active:scale-95 lg:hidden"
              aria-label="Toggle Menu"
              aria-expanded={isMenuOpen}
            >
              <div className="relative h-3 w-[18px]">
                <span className={cn("absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-300", isMenuOpen ? "top-[5px] rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 h-[2px] rounded-full bg-current transition-all duration-300", isMenuOpen ? "top-[5px] w-full -rotate-45" : "top-[10px] w-[12px]")} />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white lg:hidden"
            >
              <nav className="px-5 pb-5 pt-2">
                <ul>
                  {navItems.map((item, index) => {
                    const isActive = item.href === pathname;
                    return (
                      <motion.li key={item.href} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * index, duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="border-b border-[#eef2f7]">
                        <Link
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className={cn("flex items-center justify-between py-4 text-[20px] font-semibold tracking-[-0.03em]", isActive ? "text-[#1E78FF]" : "text-[#0b1b2e]")}
                        >
                          {item.label}
                          <svg className="h-4 w-4 text-[#a8b6c6]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 11l6-6" /><path d="M6 5h5v5" /></svg>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.35 }} className="mt-5 space-y-2">
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#00A9FF,#0077FF)] text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_12px_24px_-14px_rgba(0,119,255,0.8)]">
                    <Icon name="whatsapp" className="h-[18px] w-[18px]" />
                    Book a demo on WhatsApp
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <a href={callHref} className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#e3eaf2] text-[14px] font-semibold text-[#0b1b2e]">
                      <Icon name="phone" className="h-4 w-4 text-[#1E78FF]" />
                      Call us
                    </a>
                    <a href={instagramHref} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#e3eaf2] text-[14px] font-semibold text-[#0b1b2e]">
                      <Image src="/integration-logos/instagram.png" alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
                      Instagram
                    </a>
                  </div>
                  <p className="pt-2 text-center text-[12px] font-medium text-[#8a9bad]">{siteConfig.contact.phone} · {siteConfig.contact.email}</p>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
