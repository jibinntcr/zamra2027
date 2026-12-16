import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export function Footer() {
  return (
    <>
      <footer className="bg-zamra-obsidian text-zamra-ivory/75 border-t border-white/10 pb-24 md:pb-0">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-20 pb-14">
          {/* Top Monumental Brand & Direct Enquiry Row */}
          <div className="pb-14 mb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-5 max-w-xl">
              <Link href="/" className="inline-block">
                <Image
                  src="/img/logo.png"
                  alt="Zamra International"
                  width={608}
                  height={367}
                  loading="eager"
                  className="h-14 w-auto object-contain"
                />
              </Link>
              <p className="font-display text-2xl sm:text-3xl text-zamra-ivory font-normal leading-snug">
                Where every occasion{" "}
                <span className="italic text-zamra-gold">finds its space</span>{" "}
                in North Kalamassery, Kochi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Check Availability</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] border border-white/20 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Schedule a Site Visit</span>
              </Link>
            </div>
          </div>

          {/* 4-Column Architectural Index */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 text-sm">
            {/* Navigation */}
            <div className="lg:col-span-3 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-zamra-gold">
                01 / Index
              </div>
              <ul className="space-y-2.5 text-zamra-ivory/75">
                <li>
                  <Link href="/" className="hover:text-zamra-ivory transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/venue" className="hover:text-zamra-ivory transition-colors">
                    The Venue &amp; Capacities
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-zamra-ivory transition-colors">
                    Events &amp; Production
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="hover:text-zamra-ivory transition-colors">
                    Bridal &amp; Guest Suites
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-zamra-ivory transition-colors">
                    Occasion Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-zamra-ivory transition-colors">
                    Contact &amp; Directions
                  </Link>
                </li>
                <li>
                  <a href="/brand" className="text-zamra-gold/85 hover:text-zamra-gold transition-colors">
                    Brand Guidelines
                  </a>
                </li>
              </ul>
            </div>

            {/* Spaces */}
            <div className="lg:col-span-3 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-zamra-gold">
                02 / Spaces
              </div>
              <ul className="space-y-2.5 text-zamra-ivory/75">
                <li>
                  <Link href="/venue#main-hall" className="hover:text-zamra-ivory transition-colors">
                    Main Convention Hall (3,500)
                  </Link>
                </li>
                <li>
                  <Link href="/venue#exhibition-hall" className="hover:text-zamra-ivory transition-colors">
                    Pillarless Exhibition Floor
                  </Link>
                </li>
                <li>
                  <Link href="/venue#dining-hall" className="hover:text-zamra-ivory transition-colors">
                    Same-Level Banquet (~800)
                  </Link>
                </li>
                <li>
                  <Link href="/venue#mini-hall" className="hover:text-zamra-ivory transition-colors">
                    The Mini Hall
                  </Link>
                </li>
                <li>
                  <Link href="/events#engagement-modes" className="hover:text-zamra-ivory transition-colors">
                    Turnkey Event Management
                  </Link>
                </li>
              </ul>
            </div>

            {/* Campus Address */}
            <div className="lg:col-span-3 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-zamra-gold">
                03 / Campus
              </div>
              <address className="not-italic text-zamra-ivory/75 leading-relaxed">
                {ZAMRA_BRAND.location.line1}
                <br />
                {ZAMRA_BRAND.location.line2}
                <br />
                {ZAMRA_BRAND.location.cityPin}
              </address>
              <a
                href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold hover:text-zamra-gold-light"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Bookings Desk & Confirmed Profiles */}
            <div className="lg:col-span-3 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-zamra-gold">
                04 / Desk &amp; Social
              </div>
              <div className="space-y-1.5">
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="block font-display text-2xl text-zamra-ivory hover:text-zamra-gold transition-colors"
                >
                  {ZAMRA_BRAND.contact.phonePrimary}
                </a>
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                  className="block text-xs text-zamra-ivory/50 hover:text-zamra-ivory transition-colors"
                >
                  {ZAMRA_BRAND.contact.phoneSecondary} (secondary desk)
                </a>
                <a
                  href={`mailto:${ZAMRA_BRAND.contact.email}`}
                  className="block text-xs text-zamra-ivory/75 hover:text-zamra-gold transition-colors pt-1"
                >
                  {ZAMRA_BRAND.contact.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs uppercase tracking-[0.14em] font-semibold text-zamra-ivory/65">
                <a
                  href={ZAMRA_BRAND.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zamra-gold transition-colors"
                >
                  Instagram
                </a>
                <span className="text-white/20">/</span>
                <a
                  href={ZAMRA_BRAND.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zamra-gold transition-colors"
                >
                  Facebook
                </a>
                <span className="text-white/20">/</span>
                <a
                  href={ZAMRA_BRAND.socials.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zamra-gold transition-colors"
                >
                  Linktree
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zamra-ivory/45">
            <p>&copy; {new Date().getFullYear()} {ZAMRA_BRAND.name}.</p>
            <p>Kalamassery, Kochi &bull; Venue &bull; Suites &bull; Event Management</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Concierge Bar (Modern Architectural Bar, 44px Touch Targets) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A0A09]/95 backdrop-blur-2xl border-t border-white/15 px-3 pt-2.5 pb-safe-mobile grid grid-cols-12 gap-2"
        aria-label="Mobile quick actions"
      >
        <a
          href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
          aria-label="Call Zamra Bookings Desk"
          className="col-span-2 min-h-[44px] inline-flex items-center justify-center rounded-[4px] border border-white/15 bg-white/[0.04] text-zamra-gold"
        >
          <Phone className="w-4 h-4" />
        </a>
        <Link
          href="/contact#enquiry-form"
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 rounded-[4px] bg-zamra-gold text-zamra-obsidian text-[11px] font-bold uppercase tracking-[0.13em]"
        >
          <span>Inquire</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </Link>
        <a
          href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 rounded-[4px] bg-[#156038] text-white text-[11px] font-bold uppercase tracking-[0.13em]"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
