import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export function Footer() {
  return (
    <>
      <footer className="bg-[#121212] text-white/75 border-t border-white/10 pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-20 pb-14">
          {/* Top Brand & Tour Invitation */}
          <div className="pb-14 mb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-xl">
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
              <p className="font-display text-2xl sm:text-3xl text-white font-medium leading-snug">
                Where every occasion{" "}
                <span className="italic text-zamra-gold-light">
                  finds its space
                </span>{" "}
                in Kalamassery, Kochi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
              >
                <span>Book Private Tour</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/20 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
              >
                <span>Send Enquiry</span>
              </Link>
            </div>
          </div>

          {/* 4-Column Hospitality Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 text-sm">
            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Explore
              </div>
              <ul className="space-y-2.5 text-white/75">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/venue" className="hover:text-white transition-colors">
                    Venue &amp; Capacities
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="hover:text-white transition-colors">
                    Bridal &amp; Guest Suites
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-white transition-colors">
                    Events &amp; Production
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-white transition-colors">
                    Occasion Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact &amp; Directions
                  </Link>
                </li>
                <li>
                  <a href="/brand" className="text-zamra-gold-light/90 hover:text-zamra-gold-light transition-colors">
                    Brand Guidelines
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Venue Spaces
              </div>
              <ul className="space-y-2.5 text-white/75">
                <li>
                  <Link href="/venue#main-hall" className="hover:text-white transition-colors">
                    Main Convention Hall (3,500)
                  </Link>
                </li>
                <li>
                  <Link href="/venue#dining-hall" className="hover:text-white transition-colors">
                    Same-Level Banquet (~800)
                  </Link>
                </li>
                <li>
                  <Link href="/venue#exhibition-hall" className="hover:text-white transition-colors">
                    Pillarless Exhibition Floor
                  </Link>
                </li>
                <li>
                  <Link href="/venue#mini-hall" className="hover:text-white transition-colors">
                    The Mini Hall
                  </Link>
                </li>
                <li>
                  <Link href="/events#engagement-modes" className="hover:text-white transition-colors">
                    Turnkey Event Management
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Kalamassery Campus
              </div>
              <address className="not-italic text-white/75 leading-relaxed">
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
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-light hover:underline"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Direct Concierge
              </div>
              <div className="space-y-1.5">
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="block font-display text-2xl text-white hover:text-zamra-gold-light transition-colors"
                >
                  {ZAMRA_BRAND.contact.phonePrimary}
                </a>
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                  className="block text-xs text-white/50 hover:text-white transition-colors"
                >
                  {ZAMRA_BRAND.contact.phoneSecondary} (secondary desk)
                </a>
                <a
                  href={`mailto:${ZAMRA_BRAND.contact.email}`}
                  className="block text-xs text-white/75 hover:text-zamra-gold-light transition-colors pt-1"
                >
                  {ZAMRA_BRAND.contact.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={ZAMRA_BRAND.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-zamra-gold hover:text-[#121212] text-xs font-medium text-white/85 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={ZAMRA_BRAND.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-zamra-gold hover:text-[#121212] text-xs font-medium text-white/85 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={ZAMRA_BRAND.socials.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-zamra-gold hover:text-[#121212] text-xs font-medium text-white/85 transition-colors"
                >
                  Linktree
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <p>&copy; {new Date().getFullYear()} {ZAMRA_BRAND.name}.</p>
            <p>Kalamassery, Kochi &bull; Venue &bull; Suites &bull; Event Management</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Glass Concierge Bar */}
      <div
        style={{ backgroundColor: "rgba(18, 18, 18, 0.92)" }}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-2xl border-t border-white/15 px-3 pt-2.5 pb-safe-mobile grid grid-cols-12 gap-2"
        aria-label="Mobile quick actions"
      >
        <a
          href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
          aria-label="Call Zamra Bookings Desk"
          className="col-span-2 min-h-[44px] inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-zamra-gold-light"
        >
          <Phone className="w-4 h-4" />
        </a>
        <Link
          href="/contact?service=site-visit#enquiry-form"
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-zamra-gold text-[#121212] text-xs font-semibold"
        >
          <span>Private Tour</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </Link>
        <a
          href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-[#156038] text-white text-xs font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
