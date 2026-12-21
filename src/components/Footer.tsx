"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/venue", label: "The Venue" },
  { href: "/events", label: "Weddings & Events" },
  { href: "/rooms", label: "Bridal & Green Rooms" },
  { href: "/gallery", label: "Event Gallery" },
  { href: "/blog", label: "Editorial & Guides" },
  { href: "/contact", label: "Contact" }
] as const;

const SPACE_LINKS = [
  { href: "/venue#main-hall", label: "Main Convention Hall" },
  { href: "/venue#dining-hall", label: "Same-Level Banquet & Dining" },
  { href: "/venue#exhibition-hall", label: "Pillarless Exhibition Floor" },
  { href: "/venue#mini-hall", label: "The Mini Hall" },
  { href: "/rooms", label: "Bridal & VIP Green Rooms" }
] as const;

export function Footer() {
  const pathname = usePathname();
  const mapStageRef = useRef<HTMLDivElement | null>(null);
  const rafMapRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafMapRef.current !== null) cancelAnimationFrame(rafMapRef.current);
    };
  }, []);

  if (pathname?.startsWith("/zadmin")) {
    return null;
  }

  function handleMapStageMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!mapStageRef.current) return;
    const rect = mapStageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const mx = ((nx + 0.5) * 100).toFixed(1);
    const my = ((ny + 0.5) * 100).toFixed(1);

    if (rafMapRef.current !== null) cancelAnimationFrame(rafMapRef.current);
    rafMapRef.current = requestAnimationFrame(() => {
      if (!mapStageRef.current) return;
      mapStageRef.current.style.setProperty(
        "--mrx",
        `${(-ny * 2.2).toFixed(2)}deg`
      );
      mapStageRef.current.style.setProperty(
        "--mry",
        `${(nx * 2.8).toFixed(2)}deg`
      );
      mapStageRef.current.style.setProperty("--mx", `${mx}%`);
      mapStageRef.current.style.setProperty("--my", `${my}%`);
    });
  }

  function handleMapStageLeave() {
    if (!mapStageRef.current) return;
    mapStageRef.current.style.setProperty("--mrx", "0deg");
    mapStageRef.current.style.setProperty("--mry", "0deg");
    mapStageRef.current.style.setProperty("--mx", "50%");
    mapStageRef.current.style.setProperty("--my", "15%");
  }

  return (
    <footer className="relative overflow-hidden bg-[#0E0D0B] text-white/75 border-t border-[#C9A227]/30 pb-32 md:pb-0">
      {/* Subtle Ambient Gold Top Halo & 3D Perspective Horizon Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(201,162,39,0.12),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(201,162,39,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,162,39,0.07) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          transform: "perspective(680px) rotateX(62deg)",
          transformOrigin: "bottom center"
        }}
        className="pointer-events-none hidden md:block absolute inset-x-0 -bottom-10 h-56 opacity-40 [mask-image:linear-gradient(to_top,black_15%,transparent_90%)]"
      />

      {/* MOBILE (< md): Clean Native-App Footer + Full-Width Map */}
      <div className="relative md:hidden px-5 pt-9 pb-6 space-y-6 text-center">
        <div className="flex flex-col items-center space-y-2.5">
          <Link href="/" className="inline-block">
            <Image
              src="/img/logo.png"
              alt="Zamra International"
              width={608}
              height={367}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="text-xs text-white/60">
            GS Park, Kinfra &bull; Kalamassery, Kochi
          </p>
          <a
            href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
            className="font-num text-base font-bold text-zamra-gold-light tracking-tight"
          >
            {ZAMRA_BRAND.contact.phonePrimary}
          </a>
        </div>

        {/* Compact 3D Beveled Mobile Map & Directions Card (Zero Duplicate Hidden Iframe!) */}
        <a
          href={ZAMRA_BRAND.location.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left bg-gradient-to-b from-[#1D1B16] to-[#12110E] border border-[#C9A227]/35 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,238,186,0.16)]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/45 text-[#F5DC84] inline-flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5DC84] block">
                GS Park, Kinfra &bull; Campus Map
              </span>
              <span className="text-xs text-white/85 font-medium truncate block">
                Near Govt. Medical College, Kalamassery
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#C9A227] text-[#11100E] text-[10.5px] font-bold uppercase tracking-[0.12em] shrink-0">
            <Navigation className="w-3 h-3" />
            <span>Map</span>
          </span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/70">
          <Link href="/venue" className="hover:text-zamra-gold-light">
            The Venue
          </Link>
          <span className="text-white/20">&bull;</span>
          <Link href="/rooms" className="hover:text-zamra-gold-light">
            Green Rooms
          </Link>
          <span className="text-white/20">&bull;</span>
          <Link href="/blog" className="hover:text-zamra-gold-light">
            Editorial
          </Link>
        </div>

        <div className="flex justify-center">
          <SocialIconLinks variant="dark" />
        </div>

        <p className="text-[11px] text-white/40 pt-2 border-t border-white/10">
          &copy; <span className="font-num">{new Date().getFullYear()}</span>{" "}
          {ZAMRA_BRAND.shortName}, Kochi.
        </p>
      </div>

      {/* DESKTOP & TABLET (>= md): Poised 4-Column Directory + Unobstructed Full-Width 3D Panoramic Campus Map */}
      <div className="relative hidden md:block max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        {/* TIER 1: Balanced, Uncramped 4-Column Luxury Hospitality Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 items-start pb-14 border-b border-white/10">
          {/* Col 1 (4 cols): Emblem, Tagline & Tactile Social Orbs */}
          <div className="lg:col-span-4 space-y-5 pr-4">
            <Link href="/" className="inline-block">
              <Image
                src="/img/logo.png"
                alt="Zamra International"
                width={608}
                height={367}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="font-display text-2xl text-white font-medium leading-snug">
              Where every occasion{" "}
              <span className="italic font-normal text-[#F3D878]">
                finds its space
              </span>{" "}
              in Kalamassery, Kochi.
            </p>

            <p className="text-xs text-white/55 leading-relaxed">
              Pillarless convention halls, step-free banquet dining, bespoke
              stage decoration, and calm on-the-day event coordination on one
              accessible ground floor.
            </p>

            <div className="pt-1">
              <SocialIconLinks variant="dark" />
            </div>
          </div>

          {/* Col 2 (2 cols): Explore — Clean Single-Line Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <div className="zamra-eyebrow text-[#E8CF7A]">Explore</div>
            <ul className="space-y-3 text-[14px] text-white/75">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 hover:text-[#F5DC84] transition-all hover:translate-x-0.5 whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (3 cols): Our Spaces — Pure Architectural Titles (Zero Right-Column Numbers!) */}
          <div className="lg:col-span-3 lg:pl-4 space-y-4">
            <div className="zamra-eyebrow text-[#E8CF7A]">Our Spaces</div>
            <ul className="space-y-3 text-[14px] text-white/75">
              {SPACE_LINKS.map((space) => (
                <li key={space.href}>
                  <Link
                    href={space.href}
                    className="group inline-flex items-center gap-2 hover:text-[#F5DC84] transition-all hover:translate-x-0.5"
                  >
                    <span>{space.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E8CF7A]/0 group-hover:text-[#F5DC84] transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (3 cols): Bookings Desk & Primary CTAs */}
          <div className="lg:col-span-3 space-y-5">
            <div className="zamra-eyebrow text-[#E8CF7A]">
              Bookings &amp; Enquiries
            </div>

            <div className="space-y-1.5">
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                className="inline-flex items-center gap-2 font-num text-2xl font-bold tracking-tight text-white hover:text-[#F3D878] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E5C558] shrink-0" />
                <span>{ZAMRA_BRAND.contact.phonePrimary}</span>
              </a>
              <a
                href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                className="block font-num text-xs text-white/60 hover:text-white transition-colors"
              >
                Office: {ZAMRA_BRAND.contact.phoneSecondary}
              </a>
              <a
                href={`mailto:${ZAMRA_BRAND.contact.email}`}
                className="block text-xs text-white/75 hover:text-[#F3D878] transition-colors pt-0.5"
              >
                {ZAMRA_BRAND.contact.email}
              </a>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <Link
                href="/contact#enquiry-form"
                className="zamra-enquire-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full text-[#11100E] text-[11px] font-bold uppercase tracking-[0.15em] shadow-[0_12px_28px_-10px_rgba(201,162,39,0.55),inset_0_1px_0_rgba(255,250,224,0.65)]"
              >
                <span className="relative z-10">Enquire Availability</span>
              </Link>

              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/20 hover:border-[#E5C558]/65 text-white text-[11px] font-bold uppercase tracking-[0.14em] transition-all"
              >
                <span>Book a Venue Tour</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F3D878] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* TIER 2: Unobstructed Full-Width 12-Column Panoramic 3D Campus Map Showcase */}
        <div className="[perspective:1500px] mt-12">
          <div className="relative pl-2.5 pt-2.5">
            {/* Offset 3D Brass Wireframe Shadow Plane */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-2.5 bottom-2.5 rounded-[30px] border border-[#C9A227]/28 bg-gradient-to-br from-[#C9A227]/10 to-transparent"
            />

            <div
              ref={mapStageRef}
              onPointerMove={handleMapStageMove}
              onPointerLeave={handleMapStageLeave}
              style={
                {
                  "--mrx": "0deg",
                  "--mry": "0deg",
                  "--mx": "50%",
                  "--my": "15%",
                  transform:
                    "rotateX(var(--mrx, 0deg)) rotateY(var(--mry, 0deg)) translateZ(0)"
                } as React.CSSProperties
              }
              className="group relative rounded-[28px] bg-gradient-to-b from-[#1C1A15] via-[#14130F] to-[#100F0C] border border-[#C9A227]/45 p-3.5 shadow-[0_32px_72px_-20px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,241,196,0.22)] transition-transform duration-300 ease-out overflow-hidden"
            >
              {/* Cursor-Reactive 3D Specular Gold Rim Glint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 rounded-[28px]"
                style={{
                  background:
                    "radial-gradient(580px circle at var(--mx, 50%) var(--my, 15%), rgba(245, 220, 132, 0.13), transparent 68%)"
                }}
              />

              {/* Sleek Top Command Header Inside 3D Bezel (Zero Overlap Onto Map Canvas!) */}
              <div className="relative z-10 px-3 pt-1.5 pb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F5DC84]">
                      <MapPin className="w-3 h-3" />
                      <span>Campus Map</span>
                    </span>
                    <h3 className="font-display text-xl text-white font-medium">
                      GS Park, Kinfra, Near Govt. Medical College, Kalamassery
                    </h3>
                  </div>
                  <p className="text-xs text-white/55 pl-0.5">
                    {ZAMRA_BRAND.location.line1}, HMT Colony P.O., Kochi 683503
                    &bull; 1.3 km past Govt. Medical College &bull; 500+ Car
                    Parking
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Directions & Bookings Desk"
                    title="Chat on WhatsApp"
                    className="w-10 h-10 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(30,142,75,0.6),inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-gradient-to-b from-[#DFBD4B] to-[#B9911B] hover:from-[#EAD070] hover:to-[#C9A227] text-[#11100E] text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_10px_22px_-6px_rgba(201,162,39,0.55),inset_0_1px_0_rgba(255,251,226,0.65)] transition-transform hover:-translate-y-0.5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open Google Maps</span>
                  </a>
                </div>
              </div>

              {/* 100% Unobstructed Full-Width Panoramic Map Viewport (Hidden on /contact & /venue where the Live Map already sits right above the footer!) */}
              {pathname !== "/contact" && pathname !== "/venue" ? (
                <div className="relative h-[310px] lg:h-[350px] w-full rounded-[20px] overflow-hidden bg-[#161511] border border-white/10 shadow-inner">
                  <iframe
                    title="Zamra International Convention & Exhibition Centre Full Campus Map"
                    src={ZAMRA_BRAND.location.mapsEmbedUrl}
                    className="w-full h-full block border-0 opacity-95 group-hover:opacity-100 contrast-[1.03] saturate-[0.92] group-hover:saturate-100 transition-all duration-500"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* TIER 3: Clean Architectural Colophon */}
        <div className="relative mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>
            &copy; <span className="font-num">{new Date().getFullYear()}</span>{" "}
            {ZAMRA_BRAND.name}.
          </p>
          <p className="uppercase tracking-[0.15em] text-[10.5px] text-center sm:text-right text-white/50">
            Kalamassery, Kochi &bull; Convention Halls &bull; Exhibitions &bull;
            Décor &bull; Event Management
          </p>
        </div>
      </div>
    </footer>
  );
}
