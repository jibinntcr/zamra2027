"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, MapPin, Menu, MessageSquareText, Moon, Phone, Sun, X } from "lucide-react";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const NAV_LINKS = [
  { href: "/venue", label: "The Venue" },
  { href: "/events", label: "Weddings & Events" },
  { href: "/rooms", label: "Green Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Editorial" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    setIsDark(document.documentElement.classList.contains("dark"));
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

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("zamra-theme", next ? "dark" : "light");
    } catch {}
  }

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  // Contact page opens on light alabaster; all other pages open on dark obsidian heroes
  const lightTopHero = pathname === "/contact";
  const solidHeader = scrolled || mobileOpen || lightTopHero;

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
      {/* Top Architectural Concierge Utility Ribbon (Collapses on Scroll) */}
      <div
        className={`hidden lg:block bg-[#0B0A08] text-white/70 border-b border-white/10 transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-zamra-gold-light">
              <MapPin className="w-3 h-3" />
              <span>GS Park, Kinfra &bull; Kalamassery, Kochi</span>
            </span>
            <span className="text-white/25">|</span>
            <Link
              href="/venue#venue-walkthrough"
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-zamra-gold-light transition-colors"
            >
              <Compass className="w-3 h-3 text-zamra-gold" />
              <span>3D Floorplan Walkthrough</span>
            </Link>
          </div>

          <div className="flex items-center gap-5 font-num tracking-[0.06em]">
            <a
              href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
              className="hover:text-zamra-gold-light transition-colors"
            >
              Bookings: <strong className="text-white font-semibold">{ZAMRA_BRAND.contact.phonePrimary}</strong>
            </a>
            <span className="text-white/25">|</span>
            <a
              href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
              className="hover:text-zamra-gold-light transition-colors"
            >
              Office: {ZAMRA_BRAND.contact.phoneSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Main Architectural Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          solidHeader
            ? "bg-[#11100E]/95 backdrop-blur-xl border-b border-[#C9A227]/25 shadow-[0_10px_30px_rgba(0,0,0,0.28)]"
            : "bg-gradient-to-b from-[#0B0A08]/90 via-[#0B0A08]/55 to-transparent border-b border-white/15"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-all duration-300 ${
            scrolled ? "h-[52px] md:h-[68px]" : "h-[56px] md:h-20"
          }`}
        >
          {/* Left: Untouched Original Gold Zamra Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label="Zamra International Home"
          >
            <Image
              src="/img/logo.png"
              alt="Zamra International"
              width={608}
              height={367}
              sizes="(min-width: 768px) 78px, 60px"
              loading="eager"
              className="h-8 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Center: Wide-Tracked Architectural Links (JWCC / Grand Hyatt Convention) */}
          <ul className="hidden xl:flex items-center gap-7">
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
                    className={`relative py-2 text-[11.5px] font-semibold uppercase tracking-[0.17em] transition-colors ${
                      isActive
                        ? "text-zamra-gold-light"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="zamra-arch-nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-zamra-gold"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Theme Control + Architectural Gold RFP CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to warm ivory mode" : "Switch to evening obsidian mode"
              }
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 rounded-[4px] border border-white/15 bg-white/[0.04] hover:border-zamra-gold/60 text-white/85 hover:text-zamra-gold-light inline-flex items-center justify-center transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] text-[#11100E] text-[11.5px] font-bold uppercase tracking-[0.15em]"
            >
              <span className="relative z-10">Enquire Availability</span>
            </Link>
          </div>

          {/* Mobile (< md): 3D Floating Glass Top Control Capsule (Call, WhatsApp, Live Chat, Theme) */}
          <div className="flex md:hidden items-center gap-0.5 px-1.5 py-1 rounded-full bg-white/[0.1] backdrop-blur-xl border border-white/[0.16] shadow-[0_6px_18px_rgba(0,0,0,0.32),inset_0_1px_0.5px_rgba(255,255,255,0.28)]">
            <a
              href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
              aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
              className="w-8 h-8 rounded-full text-white/95 hover:bg-white/10 hover:text-zamra-gold-light inline-flex items-center justify-center active:scale-90 transition-all"
            >
              <Phone className="w-[17px] h-[17px] stroke-[1.9]" />
            </a>
            <a
              href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-8 h-8 rounded-full text-white/95 hover:bg-white/10 hover:text-[#25D366] inline-flex items-center justify-center active:scale-90 transition-all"
            >
              <WhatsAppIcon className="w-[17px] h-[17px]" />
            </a>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("zamra:toggle-chat"))
              }
              aria-label="Open Zamra Live Chat (English & Malayalam)"
              className="relative w-8 h-8 rounded-full text-white/95 hover:bg-white/10 hover:text-zamra-gold-light inline-flex items-center justify-center active:scale-90 transition-all"
            >
              <MessageSquareText className="w-[17px] h-[17px] stroke-[1.9]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-[#11100E]" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-8 h-8 rounded-full text-white/90 hover:bg-white/10 hover:text-zamra-gold-light inline-flex items-center justify-center active:scale-90 transition-all"
            >
              {isDark ? (
                <Sun className="w-[17px] h-[17px] stroke-[1.9]" />
              ) : (
                <Moon className="w-[17px] h-[17px] stroke-[1.9]" />
              )}
            </button>
          </div>

          {/* Tablet Controls (md to xl) */}
          <div className="hidden md:flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="lg:hidden w-9 h-9 rounded-[4px] border border-white/15 bg-white/[0.05] text-white/85 inline-flex items-center justify-center"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn hidden md:inline-flex lg:hidden items-center justify-center px-4 py-2 min-h-[38px] rounded-[4px] text-[#11100E] text-[11px] font-bold uppercase tracking-[0.13em]"
            >
              <span className="relative z-10">Enquire</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="zamra-mobile-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-white/20 bg-white/[0.05] text-white hover:border-zamra-gold transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Tablet Drawer Menu (md to xl) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="zamra-mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block xl:hidden max-h-[calc(100dvh-118px)] overflow-y-auto bg-[#11100E] border-b border-[#C9A227]/30 shadow-2xl text-white"
          >
            <div className="max-w-7xl mx-auto px-5 py-6 space-y-6">
              <ul className="divide-y divide-white/10">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                      pathname === "/"
                        ? "text-zamra-gold-light"
                        : "text-white/90 hover:text-zamra-gold-light"
                    }`}
                  >
                    <span>Home</span>
                    <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                  </Link>
                </li>
                {NAV_LINKS.map((item) => {
                  const isActive = pathname?.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between py-3.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                          isActive
                            ? "text-zamra-gold-light"
                            : "text-white/90 hover:text-zamra-gold-light"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="zamra-enquire-btn inline-flex items-center justify-center min-h-[46px] px-5 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em]"
                >
                  <span className="relative z-10">Enquire Availability</span>
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[4px] bg-[#1E8E4B] text-white text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
                <SocialIconLinks variant="dark" />
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="font-num inline-flex items-center gap-1.5 text-zamra-gold-light font-semibold"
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
