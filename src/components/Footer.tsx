"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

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
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
              >
                <span>Enquire About Availability</span>
              </Link>
              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/20 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
              >
                <span>Book a Venue Tour</span>
                <ArrowUpRight className="w-4 h-4" />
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
                  <Link href="/events" className="hover:text-white transition-colors">
                    Events, Décor &amp; Management
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="hover:text-white transition-colors">
                    Dressing &amp; Green Rooms
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-white transition-colors">
                    Event Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Blog &amp; Guides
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
                <li>
                  <Link href="/admin" className="text-white/55 hover:text-zamra-gold-light transition-colors">
                    Admin Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Spaces &amp; Services
              </div>
              <ul className="space-y-2.5 text-white/75">
                <li>
                  <Link href="/venue#main-hall" className="hover:text-white transition-colors">
                    Main Convention Hall (<span className="font-num">3,500</span>)
                  </Link>
                </li>
                <li>
                  <Link href="/venue#dining-hall" className="hover:text-white transition-colors">
                    Step-Free Dining (<span className="font-num">~800</span> / Sitting)
                  </Link>
                </li>
                <li>
                  <Link href="/venue#exhibition-hall" className="hover:text-white transition-colors">
                    Pillarless Exhibition Hall
                  </Link>
                </li>
                <li>
                  <Link href="/venue#mini-hall" className="hover:text-white transition-colors">
                    The Mini Hall (<span className="font-num">~150–250*</span>)
                  </Link>
                </li>
                <li>
                  <Link href="/events#engagement-modes" className="hover:text-white transition-colors">
                    Event Decoration &amp; Management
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
                  className="block font-num text-2xl font-bold tracking-tight text-white hover:text-zamra-gold-light transition-colors"
                >
                  {ZAMRA_BRAND.contact.phonePrimary}
                </a>
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                  className="block font-num text-xs text-white/55 hover:text-white transition-colors"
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

              <div className="pt-2">
                <SocialIconLinks variant="dark" />
              </div>
            </div>
          </div>

          {/* Embedded Campus Location Map Strip in Footer */}
          <div className="mt-14 rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-light">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Campus Map &amp; Directions</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-white font-medium leading-snug">
                  North Kalamassery, Kochi
                </h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                  Plot No. F, GS Business Park, Near Government Medical College,
                  HMT Colony P.O. &mdash; with paved on-site parking for{" "}
                  <span className="font-num font-semibold text-white/85">500+</span>{" "}
                  cars.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs font-semibold shadow-gold transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[42px] h-[42px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 h-[220px] sm:h-[250px] w-full bg-[#181817]">
              <iframe
                title="Zamra International Convention & Exhibition Centre Location Map"
                src={ZAMRA_BRAND.location.mapsEmbedUrl}
                className="w-full h-full block border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <p>
              &copy; <span className="font-num">{new Date().getFullYear()}</span>{" "}
              {ZAMRA_BRAND.name}.
            </p>
            <p>
              North Kalamassery, Kochi &bull; Convention Halls &bull; Exhibitions
              &bull; Décor &bull; Event Management
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Glass Concierge Bar */}
      <div
        style={{ backgroundColor: "rgba(18, 18, 18, 0.92)" }}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-2xl border-t border-white/15 px-3 pt-2.5 pb-safe-mobile flex items-center gap-2"
        aria-label="Mobile quick actions"
      >
        <a
          href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
          aria-label="Call Zamra Bookings Desk"
          title="Call Zamra"
          className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-zamra-gold-light"
        >
          <Phone className="w-4 h-4" />
        </a>
        <Link
          href="/contact#enquiry-form"
          className="zamra-enquire-btn flex-1 min-h-[44px] inline-flex items-center justify-center px-4 rounded-full text-[#121212] text-xs leading-tight text-center font-semibold"
        >
          <span className="relative z-10">Enquire About Availability</span>
        </Link>
        <a
          href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
          className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-full bg-[#1E8E4B] text-white"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
        </a>
      </div>
    </>
  );
}
