import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export function Footer() {
  return (
    <>
      <footer className="bg-zamra-obsidian text-zamra-ivory/75 border-t-2 border-zamra-gold pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-block">
                <Image
                  src="/img/logo.png"
                  alt="Zamra International"
                  width={608}
                  height={367}
                  loading="eager"
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <p className="text-sm leading-relaxed text-zamra-ivory/70 max-w-sm">
                Kochi’s landmark destination in North Kalamassery—uniting pillarless
                air-conditioned convention &amp; exhibition halls, bridal &amp; guest
                suites, and turnkey event management under one roof.
              </p>

              {/* Strictly Confirmed Official Profiles Only */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={ZAMRA_BRAND.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zamra International on Instagram"
                  className="px-3.5 py-2 rounded-full border border-zamra-gold/30 bg-zamra-gold/5 text-xs font-semibold tracking-wider uppercase text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian transition-all"
                >
                  Instagram
                </a>
                <a
                  href={ZAMRA_BRAND.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zamra International on Facebook"
                  className="px-3.5 py-2 rounded-full border border-zamra-gold/30 bg-zamra-gold/5 text-xs font-semibold tracking-wider uppercase text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian transition-all"
                >
                  Facebook
                </a>
                <a
                  href={ZAMRA_BRAND.socials.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zamra International Linktree"
                  className="px-3.5 py-2 rounded-full border border-zamra-gold/30 bg-zamra-gold/5 text-xs font-semibold tracking-wider uppercase text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian transition-all"
                >
                  Linktree
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display text-xl text-zamra-ivory font-semibold">
                Destination
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="hover:text-zamra-gold transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/venue" className="hover:text-zamra-gold transition-colors">
                    The Venue
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-zamra-gold transition-colors">
                    Events &amp; Planning
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="hover:text-zamra-gold transition-colors">
                    Rooms &amp; Suites
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-zamra-gold transition-colors">
                    Occasion Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-zamra-gold transition-colors">
                    Contact &amp; Visits
                  </Link>
                </li>
                <li>
                  <a href="/brand" className="text-zamra-gold/90 hover:text-zamra-gold transition-colors">
                    Brand Guidelines
                  </a>
                </li>
              </ul>
            </div>

            {/* Spaces & Services */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-xl text-zamra-ivory font-semibold">
                Spaces &amp; Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/venue#main-hall"
                    className="hover:text-zamra-gold transition-colors"
                  >
                    Main Convention Hall (3,500 Seated)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/venue#exhibition-hall"
                    className="hover:text-zamra-gold transition-colors"
                  >
                    Pillarless Exhibition Floor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/venue#dining-hall"
                    className="hover:text-zamra-gold transition-colors"
                  >
                    Same-Level Banquet Dining (~800)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/venue#mini-hall"
                    className="hover:text-zamra-gold transition-colors"
                  >
                    The Mini Hall
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events#engagement-modes"
                    className="hover:text-zamra-gold transition-colors"
                  >
                    Turnkey Event Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact?service=site-visit#enquiry-form"
                    className="text-zamra-gold font-medium hover:underline"
                  >
                    Schedule a Guided Site Visit &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            {/* Kalamassery Desk */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-xl text-zamra-ivory font-semibold">
                Kalamassery Desk
              </h3>
              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-zamra-gold shrink-0 mt-1" />
                  <address className="not-italic leading-relaxed">
                    {ZAMRA_BRAND.location.line1},
                    <br />
                    {ZAMRA_BRAND.location.line2}
                    <br />
                    {ZAMRA_BRAND.location.cityPin}
                  </address>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-zamra-gold shrink-0 mt-1" />
                  <div>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                      className="block text-zamra-ivory font-semibold hover:text-zamra-gold"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                      className="block text-xs text-zamra-ivory/60 hover:text-zamra-gold"
                    >
                      {ZAMRA_BRAND.contact.phoneSecondary} (secondary desk)
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-zamra-gold shrink-0" />
                  <a
                    href={`mailto:${ZAMRA_BRAND.contact.email}`}
                    className="hover:text-zamra-gold transition-colors"
                  >
                    {ZAMRA_BRAND.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zamra-ivory/55">
            <p>
              &copy; {new Date().getFullYear()} {ZAMRA_BRAND.name}. All rights reserved.
            </p>
            <a
              href={ZAMRA_BRAND.location.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zamra-gold hover:text-zamra-gold-light font-medium"
            >
              <span>Open Kalamassery Campus on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Concierge Bar (Safe-Area & 44px Touch Targets) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-zamra-obsidian/95 backdrop-blur-xl border-t border-zamra-gold/35 px-3 pt-2.5 pb-safe-mobile grid grid-cols-12 gap-2 shadow-luxe"
        aria-label="Mobile quick actions"
      >
        <a
          href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
          aria-label="Call Zamra Bookings Desk"
          className="col-span-2 min-h-[44px] inline-flex items-center justify-center rounded-full border border-zamra-gold/40 bg-white/5 text-zamra-gold"
        >
          <Phone className="w-4 h-4" />
        </a>
        <Link
          href="/contact#enquiry-form"
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-zamra-gold text-zamra-obsidian text-[11px] font-bold uppercase tracking-wider"
        >
          <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Check Dates</span>
        </Link>
        <a
          href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-[#156038] text-white border border-emerald-500/30 text-[11px] font-bold uppercase tracking-wider"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
