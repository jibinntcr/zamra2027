"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const NAV_LINKS = [
  { href: "/venue", label: "Venue" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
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

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        style={{
          backgroundColor: scrolled
            ? "rgba(18, 18, 18, 0.86)"
            : "rgba(18, 18, 18, 0.68)"
        }}
        className={`pointer-events-auto max-w-7xl mx-auto rounded-full backdrop-blur-2xl border transition-all duration-300 px-4 sm:px-6 ${
          scrolled
            ? "border-white/20 shadow-glass py-2.5"
            : "border-white/15 py-3"
        }`}
      >
        <nav
          className="flex items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          {/* Left: Untouched Original Gold Zamra Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 shrink-0 focus:outline-none pl-1"
            aria-label="Zamra International Home"
          >
            <Image
              src="/img/logo.png"
              alt="Zamra International"
              width={608}
              height={367}
              sizes="(min-width: 640px) 73px, 66px"
              loading="eager"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Center: Clean Pill Navigation Links (Venue, Suites, Events, Gallery, Contact) */}
          <ul className="hidden lg:flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-full p-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname?.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-[#121212]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="zamra-glass-nav-pill"
                        className="absolute inset-0 rounded-full bg-zamra-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Light/Dark Toggle + Prominent "Enquire Now" Pill CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to warm light mode" : "Switch to evening dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/10 text-white/85 hover:text-zamra-gold-light inline-flex items-center justify-center transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn inline-flex items-center justify-center px-6 py-2.5 rounded-full text-[#121212] text-[13px] font-semibold tracking-[0.01em]"
            >
              <span className="relative z-10">Enquire About Availability</span>
            </Link>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] text-white/85 inline-flex items-center justify-center"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-full text-[#121212] text-xs font-semibold"
            >
              <span className="relative z-10">Enquire About Availability</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="zamra-mobile-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] text-white hover:text-zamra-gold-light transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Floating Glass Mobile & Tablet Menu Card */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="zamra-mobile-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: "rgba(18, 18, 18, 0.95)" }}
            className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2.5 rounded-3xl backdrop-blur-2xl border border-white/15 shadow-glass overflow-hidden text-white"
          >
            <div className="p-6 space-y-5">
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium ${
                      pathname === "/"
                        ? "bg-zamra-gold/15 text-zamra-gold-light"
                        : "text-white/90 hover:bg-white/5"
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
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium ${
                          isActive
                            ? "bg-zamra-gold/15 text-zamra-gold-light"
                            : "text-white/90 hover:bg-white/5"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="zamra-enquire-btn inline-flex items-center justify-center min-h-[46px] px-5 rounded-full text-[#121212] text-sm font-semibold"
                >
                  <span className="relative z-10">Enquire About Availability</span>
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#156038] text-white text-sm font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                <SocialIconLinks variant="dark" />
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="inline-flex items-center gap-1.5 text-zamra-gold-light font-semibold"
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
