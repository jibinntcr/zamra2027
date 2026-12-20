"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const DESTINATION_LINKS = [
  { href: "/", label: "Home" },
  { href: "/venue", label: "The Venue & Capacities" },
  { href: "/events", label: "Weddings, Décor & Management" },
  { href: "/rooms", label: "Bridal Dressing & Green Rooms" },
  { href: "/gallery", label: "Event Gallery" },
  { href: "/blog", label: "Editorial & Guides" },
  { href: "/contact", label: "Contact & Wayfinding" }
] as const;

const SPACE_LINKS = [
  { href: "/venue#main-hall", label: "Main Convention Hall", meta: "3,500" },
  { href: "/venue#dining-hall", label: "Step-Free Dining", meta: "~800 / Sitting" },
  { href: "/venue#exhibition-hall", label: "Pillarless Exhibition Floor", meta: "5,000+*" },
  { href: "/venue#mini-hall", label: "The Mini Hall", meta: "~150–250*" },
  { href: "/rooms", label: "AC Bridal & VIP Green Rooms", meta: "Stage-Side" }
] as const;

export function Footer() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement | null>(null);
  const plinthRef = useRef<HTMLDivElement | null>(null);
  const mapCardRef = useRef<HTMLDivElement | null>(null);
  const rafPlinthRef = useRef<number | null>(null);
  const rafMapRef = useRef<number | null>(null);

  // Viewport-deferred iframe mount so Google Maps (~600 KB third-party JS) never impacts initial page load
  const [loadMapIframe, setLoadMapIframe] = useState<boolean>(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setLoadMapIframe(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadMapIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: "420px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (rafPlinthRef.current !== null) cancelAnimationFrame(rafPlinthRef.current);
      if (rafMapRef.current !== null) cancelAnimationFrame(rafMapRef.current);
    };
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  function handlePlinthMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!plinthRef.current) return;
    const rect = plinthRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = (((e.clientY - rect.top) / rect.height - 0.5) * -3.2).toFixed(2);
    const ry = (((e.clientX - rect.left) / rect.width - 0.5) * 4.2).toFixed(2);

    if (rafPlinthRef.current !== null) cancelAnimationFrame(rafPlinthRef.current);
    rafPlinthRef.current = requestAnimationFrame(() => {
      if (!plinthRef.current) return;
      plinthRef.current.style.setProperty("--fx", `${x.toFixed(1)}%`);
      plinthRef.current.style.setProperty("--fy", `${y.toFixed(1)}%`);
      plinthRef.current.style.setProperty("--rx", `${rx}deg`);
      plinthRef.current.style.setProperty("--ry", `${ry}deg`);
    });
  }

  function handlePlinthLeave() {
    if (!plinthRef.current) return;
    plinthRef.current.style.setProperty("--fx", "50%");
    plinthRef.current.style.setProperty("--fy", "30%");
    plinthRef.current.style.setProperty("--rx", "0deg");
    plinthRef.current.style.setProperty("--ry", "0deg");
  }

  function handleMapCardMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!mapCardRef.current) return;
    const rect = mapCardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const mx = ((nx + 0.5) * 100).toFixed(1);
    const my = ((ny + 0.5) * 100).toFixed(1);

    if (rafMapRef.current !== null) cancelAnimationFrame(rafMapRef.current);
    rafMapRef.current = requestAnimationFrame(() => {
      if (!mapCardRef.current) return;
      mapCardRef.current.style.setProperty("--mrx", `${(-ny * 8).toFixed(2)}deg`);
      mapCardRef.current.style.setProperty("--mry", `${(nx * 10).toFixed(2)}deg`);
      mapCardRef.current.style.setProperty("--mx", `${mx}%`);
      mapCardRef.current.style.setProperty("--my", `${my}%`);
    });
  }

  function handleMapCardLeave() {
    if (!mapCardRef.current) return;
    mapCardRef.current.style.setProperty("--mrx", "0deg");
    mapCardRef.current.style.setProperty("--mry", "0deg");
    mapCardRef.current.style.setProperty("--mx", "50%");
    mapCardRef.current.style.setProperty("--my", "25%");
  }

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0E0D0B] text-white/75 border-t border-[#C9A227]/30 pb-28 md:pb-0"
    >
      {/* Subtle 3D Architectural Perspective Horizon Plane & Ambient Gold Top Halo (Zero Asset Cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(201,162,39,0.14),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(201,162,39,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,162,39,0.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          transform: "perspective(680px) rotateX(62deg)",
          transformOrigin: "bottom center"
        }}
        className="pointer-events-none hidden md:block absolute inset-x-0 -bottom-10 h-64 opacity-45 [mask-image:linear-gradient(to_top,black_15%,transparent_90%)]"
      />

      {/* MOBILE (< md): Tactile 3D Obsidian & Brass Native-App Footer */}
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

        {/* Compact 3D Beveled Mobile Map & Directions Pill Card */}
        <a
          href={ZAMRA_BRAND.location.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left bg-gradient-to-b from-[#1D1B16] to-[#13120E] border border-[#C9A227]/35 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,238,186,0.16)]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/45 text-[#F5DC84] inline-flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F5DC84] block">
                Campus Wayfinding
              </span>
              <span className="text-xs text-white/85 font-medium truncate block">
                Near Govt. Medical College, Kalamassery
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C9A227] text-[#11100E] text-[10.5px] font-bold uppercase tracking-[0.12em] shrink-0">
            <span>Map</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/70">
          <Link href="/rooms" className="hover:text-zamra-gold-light">
            Green Rooms
          </Link>
          <span className="text-white/20">&bull;</span>
          <Link href="/blog" className="hover:text-zamra-gold-light">
            Editorial
          </Link>
          <span className="text-white/20">&bull;</span>
          <a href="/brand" className="text-zamra-gold-light/90">
            Brand
          </a>
        </div>

        <div className="flex justify-center">
          <SocialIconLinks variant="dark" />
        </div>

        <p className="text-[11px] text-white/40 pt-2 border-t border-white/10">
          &copy; <span className="font-num">{new Date().getFullYear()}</span>{" "}
          {ZAMRA_BRAND.shortName}, Kochi.
        </p>
      </div>

      {/* DESKTOP & TABLET (>= md): Optimized 3D Spatial Architectural Footer with Integrated Right-Hand Map Portal */}
      <div className="relative hidden md:block max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        {/* 1. 3D Floating Obsidian-Crystal Monolith Plinth */}
        <div className="[perspective:1400px] mb-14">
          <div
            ref={plinthRef}
            onPointerMove={handlePlinthMove}
            onPointerLeave={handlePlinthLeave}
            style={
              {
                "--fx": "50%",
                "--fy": "30%",
                "--rx": "0deg",
                "--ry": "0deg",
                transform:
                  "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0)"
              } as React.CSSProperties
            }
            className="relative rounded-[30px] bg-gradient-to-b from-[#1B1915] via-[#151310] to-[#100F0C] border border-[#C9A227]/35 px-8 lg:px-11 py-7 lg:py-8 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.88),0_0_0_1px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,241,196,0.22),inset_0_-1px_0_rgba(201,162,39,0.14)] transition-transform duration-300 ease-out overflow-hidden"
          >
            {/* Cursor-Reactive 3D Specular Gold Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(520px circle at var(--fx, 50%) var(--fy, 30%), rgba(245, 220, 132, 0.13), transparent 68%)"
              }}
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="flex items-center gap-6">
                <Link
                  href="/"
                  className="shrink-0 rounded-2xl bg-[#0D0C0A]/80 border border-[#C9A227]/30 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,241,196,0.14),0_10px_24px_-10px_rgba(0,0,0,0.75)] hover:border-[#C9A227]/60 transition-colors"
                >
                  <Image
                    src="/img/logo.png"
                    alt="Zamra International"
                    width={608}
                    height={367}
                    className="h-11 w-auto object-contain"
                  />
                </Link>

                <div className="space-y-1 max-w-lg">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8CF7A]/85 block">
                    Zamra International &bull; GS Park, Kinfra
                  </span>
                  <p className="font-display text-2xl lg:text-[1.75rem] text-white font-medium leading-snug">
                    Where every occasion{" "}
                    <span className="italic text-[#F3D878]">finds its space</span>{" "}
                    in Kalamassery, Kochi.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Link
                  href="/contact#enquiry-form"
                  className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.15em] shadow-[0_14px_32px_-10px_rgba(201,162,39,0.55),inset_0_1px_0_rgba(255,250,224,0.65)]"
                >
                  <span className="relative z-10">Enquire Availability</span>
                </Link>
                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  className="group inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/20 hover:border-[#E5C558]/65 text-white text-xs font-bold uppercase tracking-[0.14em] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_24px_-12px_rgba(0,0,0,0.8)] transition-all hover:-translate-y-0.5"
                >
                  <span>Book a Venue Tour</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F3D878] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Unified 12-Column Directory + Integrated 3D Spatial Campus Map Portal (Zero Redundant Bottom Banner) */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-10 lg:gap-8 items-start text-sm">
          {/* Col 1 (2 cols): Destinations */}
          <div className="md:col-span-3 lg:col-span-2 space-y-4">
            <div className="zamra-eyebrow text-[#E8CF7A]">Destinations</div>
            <ul className="space-y-2.5 text-[13.5px] text-white/72">
              {DESTINATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-all hover:translate-x-0.5"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1 flex items-center gap-3 text-xs">
                <a
                  href="/brand"
                  className="text-[#E8CF7A]/90 hover:text-[#F5DC84] transition-colors"
                >
                  Brand Guide
                </a>
                <span className="text-white/20">&bull;</span>
                <Link
                  href="/admin"
                  className="text-white/45 hover:text-[#E8CF7A] transition-colors"
                >
                  Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 (3 cols): Our Spaces */}
          <div className="md:col-span-3 lg:col-span-3 space-y-4">
            <div className="zamra-eyebrow text-[#E8CF7A]">Our Spaces</div>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              {SPACE_LINKS.map((space) => (
                <li key={space.href}>
                  <Link
                    href={space.href}
                    className="group flex items-baseline justify-between gap-2 pr-2 hover:text-white transition-all hover:translate-x-0.5"
                  >
                    <span>{space.label}</span>
                    <span className="font-num text-[11px] text-white/40 group-hover:text-[#E8CF7A] transition-colors shrink-0">
                      {space.meta}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (3 cols): Bookings Desk & Kalamassery Campus Address */}
          <div className="md:col-span-3 lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <div className="zamra-eyebrow text-[#E8CF7A]">
                Bookings &amp; Campus Desk
              </div>
              <div className="space-y-1">
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="inline-flex items-center gap-2 font-num text-[1.45rem] font-bold tracking-tight text-white hover:text-[#F3D878] transition-colors"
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
                  className="block text-xs text-white/75 hover:text-[#F3D878] transition-colors"
                >
                  {ZAMRA_BRAND.contact.email}
                </a>
              </div>
            </div>

            <address className="not-italic text-xs text-white/60 leading-relaxed border-t border-white/10 pt-3.5">
              <strong className="text-white/85 font-medium block mb-0.5">
                {ZAMRA_BRAND.location.line1}
              </strong>
              {ZAMRA_BRAND.location.line2}
              <br />
              {ZAMRA_BRAND.location.cityPin}
            </address>

            <div className="pt-0.5">
              <SocialIconLinks variant="dark" />
            </div>
          </div>

          {/* Col 4 (4 cols): 3D Interactive Spatial Campus Map Portal (Placed Directly Beside Bookings & Address) */}
          <div className="md:col-span-3 lg:col-span-4 [perspective:1100px]">
            <div className="relative pl-2 pt-2">
              {/* Offset 3D Floating Brass Wireframe Depth Shadow Plane */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-2 bottom-2 rounded-[26px] border border-[#C9A227]/30 bg-gradient-to-br from-[#C9A227]/10 to-transparent"
              />

              <div
                ref={mapCardRef}
                onPointerMove={handleMapCardMove}
                onPointerLeave={handleMapCardLeave}
                style={
                  {
                    "--mrx": "0deg",
                    "--mry": "0deg",
                    "--mx": "50%",
                    "--my": "25%",
                    transform:
                      "rotateX(var(--mrx, 0deg)) rotateY(var(--mry, 0deg)) translateZ(0)"
                  } as React.CSSProperties
                }
                className="group relative rounded-[24px] bg-gradient-to-b from-[#1E1C17] to-[#13120E] border border-[#C9A227]/45 p-2.5 shadow-[0_26px_56px_-16px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,241,196,0.25)] transition-transform duration-300 ease-out overflow-hidden"
              >
                {/* 3D Specular Rim Glint on Map Bezel */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 rounded-[24px]"
                  style={{
                    background:
                      "radial-gradient(320px circle at var(--mx, 50%) var(--my, 25%), rgba(245, 220, 132, 0.18), transparent 65%)"
                  }}
                />

                {/* Recessed 3D Map Viewport Well */}
                <div className="relative h-[218px] w-full rounded-[18px] overflow-hidden bg-[#151410] border border-white/10 shadow-inner">
                  {loadMapIframe ? (
                    <iframe
                      title="Zamra International Convention & Exhibition Centre Location Map"
                      src={ZAMRA_BRAND.location.mapsEmbedUrl}
                      className="w-full h-full block border-0 opacity-90 group-hover:opacity-100 contrast-[1.03] saturate-[0.88] group-hover:saturate-100 transition-all duration-500"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center zamra-jaali-pattern text-xs text-[#E8CF7A]/75">
                      GS Park, Kinfra &bull; Kalamassery
                    </div>
                  )}

                  {/* Top-Left 3D Floating Glass Pin Pill */}
                  <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#11100E]/85 backdrop-blur-md border border-[#E5C558]/45 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5DC84] shadow-md">
                    <MapPin className="w-3 h-3" />
                    <span>GS Park, Kinfra &bull; 500+ Parking</span>
                  </div>
                </div>

                {/* Bottom Tactile 3D Map Action Bar */}
                <div className="relative z-10 pt-2.5 px-1.5 pb-0.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[11.5px] font-medium text-white/90 truncate block">
                      GS Park, Near Medical College
                    </span>
                    <span className="text-[10.5px] text-white/50 truncate block">
                      10 mins &bull; Kochi Metro &amp; NH 544
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      title="WhatsApp Directions & Desk"
                      className="w-8 h-8 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(30,142,75,0.6),inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform hover:-translate-y-0.5"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-gradient-to-b from-[#DFBD4B] to-[#B9911B] hover:from-[#EAD070] hover:to-[#C9A227] text-[#11100E] text-[10.5px] font-bold uppercase tracking-[0.13em] shadow-[0_8px_18px_-6px_rgba(201,162,39,0.6),inset_0_1px_0_rgba(255,251,226,0.65)] transition-transform hover:-translate-y-0.5"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Crisp Architectural Colophon Bar */}
        <div className="relative mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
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
