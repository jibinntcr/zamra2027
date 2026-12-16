"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const NAV_LINKS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/venue", label: "Venue", index: "02" },
  { href: "/events", label: "Events", index: "03" },
  { href: "/rooms", label: "Suites", index: "04" },
  { href: "/gallery", label: "Gallery", index: "05" },
  { href: "/contact", label: "Contact", index: "06" }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      style={{
        backgroundColor: scrolled
          ? "rgba(10, 10, 9, 0.95)"
          : "rgba(10, 10, 9, 0.90)"
      }}
      className={`sticky top-0 z-50 bg-[#0A0A09] text-zamra-ivory transition-all duration-300 backdrop-blur-2xl ${
        scrolled
          ? "border-b border-zamra-gold/25 py-3"
          : "border-b border-white/[0.08] py-4"
      }`}
    >
      <nav
        className="max-w-[1360px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-6"
        aria-label="Primary navigation"
      >
        {/* Left: Untouched Original Zamra Logo + Architectural Location Signature */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            href="/"
            className="inline-flex items-center focus:outline-none"
            aria-label="Zamra International Home"
          >
            <Image
              src="/img/logo.png"
              alt="Zamra International"
              width={608}
              height={367}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>
          <div className="hidden xl:flex flex-col pl-4 border-l border-white/10 text-[10px] uppercase tracking-[0.2em] text-zamra-ivory/50 leading-relaxed">
            <span className="text-zamra-gold/90 font-semibold">Kalamassery</span>
            <span>Kochi, Kerala</span>
          </div>
        </div>

        {/* Center: Minimalist Architectural Navigation */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[11.5px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-zamra-gold"
                      : "text-zamra-ivory/75 hover:text-zamra-ivory"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="zamra-nav-hairline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-zamra-gold"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Quiet Concierge Links & Sharp Architectural CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Concierge"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-zamra-ivory/65 hover:text-zamra-gold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-zamra-gold" />
            <span>WhatsApp</span>
          </a>

          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

          <Link
            href="/contact?service=site-visit#enquiry-form"
            className="text-[11px] font-medium uppercase tracking-[0.16em] text-zamra-ivory/75 hover:text-zamra-gold transition-colors"
          >
            Private Tour
          </Link>

          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-[11px] font-bold uppercase tracking-[0.16em] transition-all"
          >
            <span>Check Availability</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2.5">
          <Link
            href="/contact#enquiry-form"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-[4px] bg-zamra-gold text-zamra-obsidian text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            <span>Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="zamra-mobile-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-white/15 bg-white/[0.03] text-zamra-ivory hover:border-zamra-gold/60 hover:text-zamra-gold transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Editorial Mobile & Tablet Full-Width Index Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="zamra-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#0A0A09] border-t border-white/10"
          >
            <div className="px-6 py-7 space-y-6">
              <ul className="divide-y divide-white/[0.07]">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-baseline justify-between py-3.5 transition-colors ${
                          isActive
                            ? "text-zamra-gold"
                            : "text-zamra-ivory/90 hover:text-zamra-gold"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="text-[10px] font-mono tracking-widest text-zamra-gold/70">
                            {item.index}
                          </span>
                          <span className="font-display text-2xl font-medium tracking-tight">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zamra-gold/70" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[4px] bg-zamra-gold text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em]"
                >
                  <span>Check Availability</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[4px] border border-white/20 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <span>Schedule a Site Visit</span>
                </Link>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zamra-ivory/55">
                <span>North Kalamassery, Kochi</span>
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="inline-flex items-center gap-1.5 text-zamra-gold font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{ZAMRA_BRAND.contact.phonePrimary}</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
