"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  X
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/venue", label: "The Venue" },
  { href: "/events", label: "Events" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scroll when mobile/tablet drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Prestige Top Concierge Ribbon */}
      <div className="hidden lg:block bg-zamra-obsidian text-zamra-ivory/75 border-b border-zamra-gold/15 text-xs tracking-wide">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-zamra-gold shrink-0" />
            <span>
              North Kalamassery, Kochi &bull; GS Business Park, Near Govt. Medical College
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
              className="inline-flex items-center gap-1.5 hover:text-zamra-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-zamra-gold" />
              <span>{ZAMRA_BRAND.contact.phonePrimary}</span>
            </a>
            <span className="text-zamra-gold/40">&bull;</span>
            <a
              href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-zamra-gold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-zamra-gold" />
              <span>WhatsApp Concierge</span>
            </a>
            <span className="text-zamra-gold/40">&bull;</span>
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-zamra-gold transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-zamra-gold" />
              <span>Directions</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Luxury Header */}
      <header
        style={{ backgroundColor: scrolled ? "rgba(11, 10, 9, 0.97)" : "rgba(11, 10, 9, 0.94)" }}
        className={`sticky top-0 z-50 bg-[#0B0A09] text-zamra-ivory transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl border-b border-zamra-gold/35 shadow-luxe py-2.5"
            : "backdrop-blur-md border-b border-zamra-gold/20 py-3.5"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          {/* Original Zamra Logo — exact 608:367 proportions & untouched gold artwork */}
          <Link
            href="/"
            className="inline-flex items-center shrink-0 focus:outline-none"
            aria-label="Zamra International Home"
          >
            <Image
              src="/img/logo.png"
              alt="Zamra International"
              width={608}
              height={367}
              priority
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1">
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
                    className={`relative px-4 py-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? "text-zamra-gold"
                        : "text-zamra-ivory/85 hover:text-zamra-gold-light"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="zamra-active-nav"
                        className="absolute left-4 right-4 -bottom-0.5 h-[2px] bg-zamra-gold rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-zamra-ivory/85 hover:text-zamra-gold border border-zamra-gold/25 hover:border-zamra-gold/60 rounded-full transition-all"
            >
              Site Visit
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.1em] shadow-gold transition-all hover:-translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Check Availability</span>
            </Link>
          </div>

          {/* Mobile & Tablet Right Controls (Tablet gets instant Check Dates pill + Menu Toggle) */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              href="/contact#enquiry-form"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-full bg-zamra-gold text-zamra-obsidian text-xs font-bold uppercase tracking-[0.08em] shadow-gold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Check Dates</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="zamra-mobile-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zamra-gold/35 bg-zamra-gold/10 text-zamra-gold hover:bg-zamra-gold/20 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Luxury Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="zamra-mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-zamra-noir border-t border-zamra-gold/25"
            >
              <div className="px-5 py-6 space-y-4">
                <ul className="space-y-1">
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
                          className={`flex items-center justify-between py-3 px-3 rounded-xl text-sm font-semibold uppercase tracking-[0.12em] ${
                            isActive
                              ? "bg-zamra-gold/15 text-zamra-gold border border-zamra-gold/30"
                              : "text-zamra-ivory/90 hover:bg-white/5"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="text-zamra-gold text-xs">&rarr;</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href="/contact#enquiry-form"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-zamra-gold text-zamra-obsidian text-xs font-bold uppercase tracking-[0.1em]"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Check Availability</span>
                  </Link>
                  <Link
                    href="/contact?service=site-visit#enquiry-form"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-zamra-gold/40 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.1em]"
                  >
                    <span>Schedule a Site Visit</span>
                  </Link>
                </div>

                <div className="pt-2 text-xs text-zamra-ivory/65 flex flex-wrap items-center justify-between gap-2">
                  <span>North Kalamassery, Kochi</span>
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    className="text-zamra-gold font-semibold"
                  >
                    {ZAMRA_BRAND.contact.phonePrimary}
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
