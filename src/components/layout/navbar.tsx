"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, siteConfig } from "@/content/site";
import { Wordmark } from "@/components/ui/brand-mark";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useSplashComplete } from "@/components/ui/splash-context";

export function Navbar() {
  const splashComplete = useSplashComplete();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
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
          "relative mx-auto w-[calc(100%-24px)] max-w-[1120px] overflow-hidden border backdrop-blur-2xl backdrop-saturate-[180%] transition-[border-radius,background-color,box-shadow,border-color,max-width] duration-500 sm:w-[90%] lg:rounded-full",
          scrolled || isMenuOpen
            ? "border-white/90 bg-white/75 shadow-[0_18px_44px_-20px_rgba(8,40,80,0.3),inset_0_1px_0_rgba(255,255,255,1)] lg:max-w-[1040px]"
            : "border-white/80 bg-white/55 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]",
          isMenuOpen ? "rounded-[22px]" : "rounded-[18px] sm:rounded-[22px]",
        )}
      >
        <motion.div style={{ scaleX: progress }} className="ol-scroll-progress absolute inset-x-6 bottom-0 h-[2px] rounded-full opacity-80" aria-hidden />
        <div className="grid min-h-[58px] grid-cols-[1fr_auto] items-center gap-3 px-3.5 py-2 sm:min-h-[64px] sm:px-5 lg:grid-cols-[minmax(160px,1fr)_auto_minmax(160px,1fr)] lg:gap-6 lg:pl-7 lg:pr-2.5">
          <Link href="/" aria-label="OneLink home" className="group flex min-w-0 shrink-0 flex-col items-start justify-center">
            <Wordmark priority className="!h-auto !w-[106px] transition-transform duration-300 group-hover:scale-[1.025] sm:!w-[124px]" />
            <span className="mt-0.5 pl-[2px] text-[6.5px] font-extrabold uppercase leading-none tracking-[0.17em] text-[#718096] sm:text-[7.5px]">
              Smart Business Page
            </span>
          </Link>

          <div className="hidden items-center justify-center lg:flex">
            <nav className="flex items-center gap-0.5 text-[14px] font-semibold text-[#4a5b70]">
              {navItems.map((item) => {
                const isActive = item.href === pathname;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 tracking-[-0.01em] transition duration-300",
                      isActive ? "text-[#0b1b2e] after:absolute after:inset-x-4 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[linear-gradient(90deg,#00A9FF,#1E78FF)]" : "hover:bg-white/80 hover:text-[#0b1b2e]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2">
            <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="ol-btn ol-btn-primary ol-btn-sm !h-10 !pr-3.5 lg:hidden">
              <span className="ol-btn-ic"><Icon name="whatsapp" className="h-4 w-4" /></span>
              <span className="text-[13px]">Book</span>
            </a>
            <a href={instagramHref} target="_blank" rel="noreferrer" aria-label="Follow OneLink on Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white bg-white/85 shadow-[0_8px_18px_-12px_rgba(214,36,159,0.7)] transition duration-300 hover:-translate-y-0.5">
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
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/80 text-[#0b1b2e] shadow-[0_6px_16px_-10px_rgba(8,40,80,0.4)] transition-all active:scale-95 lg:hidden"
              aria-label="Toggle Menu"
            >
              <div className="relative flex h-5 w-5 flex-col items-center justify-center">
                <span className={cn(
                  "absolute h-[2.5px] w-5 rounded-full bg-current transition-all duration-300 origin-center",
                  isMenuOpen ? "rotate-45" : "-translate-y-[6px]"
                )} />
                <span className={cn(
                  "absolute h-[2.5px] w-5 rounded-full bg-current transition-all duration-200",
                  isMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                )} />
                <span className={cn(
                  "absolute h-[2.5px] w-5 rounded-full bg-current transition-all duration-300 origin-center",
                  isMenuOpen ? "-rotate-45" : "translate-y-[6px]"
                )} />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-black/[0.05] bg-white/70 lg:hidden"
            >
              <nav className="flex flex-col gap-1 p-3">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between rounded-[12px] px-4 py-3.5 text-[15px] font-semibold text-[#151515] transition-colors hover:bg-[#f3f9fd] active:bg-[#eaf5fb]"
                  >
                    <span>{item.label}</span>
                    <Icon name="chevron-right" className="h-4 w-4 text-[#9ca3af]" />
                  </Link>
                ))}
                <div className="mt-2 border-t border-black/5 p-2 pt-4">
                  <p className="mb-3 text-[12px] font-bold uppercase tracking-widest text-[#9ca3af]">Talk to our team</p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="ol-btn ol-btn-primary w-full"
                    >
                      <span className="ol-btn-ic"><Icon name="whatsapp" className="h-[18px] w-[18px]" /></span>
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={callHref}
                      className="ol-btn ol-btn-outline w-full"
                    >
                      <span className="ol-btn-ic"><Icon name="phone" className="h-4 w-4" /></span>
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
