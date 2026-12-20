"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Palette,
  ShieldCheck,
  Sparkles,
  Type,
  X
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const BRAND_SWATCHES = [
  {
    name: "Zamra 24K Gold",
    role: "Primary Brand Accent, Emblem & Key Highlights",
    hex: "#C9A227",
    rgb: "201, 162, 39",
    token: "--zamra-accent",
    textDark: true
  },
  {
    name: "Burnished Deep Gold",
    role: "High-Contrast Editorial Italic & Eyebrow Gold on Ivory",
    hex: "#8A6B10",
    rgb: "138, 107, 16",
    token: "--zamra-accent-deep",
    textDark: false
  },
  {
    name: "Chandelier Champagne",
    role: "Luminous Gold Type & Rim Accents on Obsidian Surfaces",
    hex: "#F5DC84",
    rgb: "245, 220, 132",
    token: "zamra-gold-light",
    textDark: true
  },
  {
    name: "Warm Alabaster Ivory",
    role: "Primary Architectural Canvas Background",
    hex: "#F8F5EF",
    rgb: "248, 245, 239",
    token: "--zamra-bg",
    textDark: true
  },
  {
    name: "Pure Cotton Surface",
    role: "Elevated Editorial Sheets & Cards",
    hex: "#FFFFFF",
    rgb: "255, 255, 255",
    token: "--zamra-surface",
    textDark: true
  },
  {
    name: "Obsidian Noir",
    role: "3D Glass Navbar, Evening Plinths, Footer & Dark Theme",
    hex: "#11100E",
    rgb: "17, 16, 14",
    token: "--zamra-on-surface",
    textDark: false
  },
  {
    name: "Warm Parchment",
    role: "Subtle Section Alternation & Recessed Wells",
    hex: "#F1ECE2",
    rgb: "241, 236, 226",
    token: "--zamra-surface-subtle",
    textDark: true
  },
  {
    name: "Muted Travertine Stone",
    role: "Secondary Body Copy & Supporting Captions",
    hex: "#5A564F",
    rgb: "90, 86, 79",
    token: "--zamra-muted",
    textDark: false
  }
] as const;

const BRAND_POSTERS = [
  {
    code: "01",
    title: "Flagship Architectural Launch Poster (A2)",
    format: "Print A2 • Brand Monolith",
    src: "/brand/posters/01-flagship-launch-a2.webp"
  },
  {
    code: "02",
    title: "Royal Weddings & Stage Styling Editorial (A2)",
    format: "Print A2 • Weddings & Décor",
    src: "/brand/posters/02-royal-weddings-editorial-a2.webp"
  },
  {
    code: "03",
    title: "MICE Conferences & B2B Trade Expo System (A2)",
    format: "Print A2 • Corporate & Expos",
    src: "/brand/posters/03-mice-trade-expo-b2b-a2.webp"
  },
  {
    code: "04",
    title: "NH 544 / Kalamassery Corridor Unipole Billboard",
    format: "Outdoor OOH • Highway Format",
    src: "/brand/posters/04-highway-billboard-nh544.webp"
  },
  {
    code: "05",
    title: "Instagram & Digital Story Vertical Totem (9:16)",
    format: "Social 9:16 • Digital Campaign",
    src: "/brand/posters/05-social-story-vertical-totem.webp"
  },
  {
    code: "06",
    title: "GS Park Campus Wayfinding & Architectural Monolith",
    format: "Environmental • On-Campus Signage",
    src: "/brand/posters/06-campus-wayfinding-monolith.webp"
  }
] as const;

export function BrandGuideView() {
  const [copiedHex, setCopiedHex] = useState<string>("");
  const [lightboxPoster, setLightboxPoster] = useState<
    (typeof BRAND_POSTERS)[number] | null
  >(null);

  async function copyColor(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex((c) => (c === hex ? "" : c)), 2000);
    } catch {}
  }

  return (
    <div className="space-y-9">
      {/* 1. Editorial Cover Monolith */}
      <div className="relative rounded-[32px] overflow-hidden bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/45 p-8 sm:p-11 shadow-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C9A227]/15 blur-3xl"
        />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/45 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5DC84]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>International Hospitality Identity System • Edition 2027</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
              Zamra International{" "}
              <span className="italic font-normal text-[#F5DC84]">
                Brand Guidelines.
              </span>
            </h2>

            <p className="text-sm sm:text-[15.5px] text-white/75 leading-relaxed max-w-2xl">
              Visual identity, logo lockup standards, 24K gold &amp; warm
              alabaster colour tokens, typography hierarchy, non-boxy
              architectural silhouettes, factual copy guardrails, and official
              campaign poster applications for{" "}
              <strong className="text-white font-medium">
                {ZAMRA_BRAND.name}
              </strong>{" "}
              in Kalamassery, Kochi.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/brand/Zamra-International-Brand-Guidelines-2027.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#DFBD4B] to-[#B9911B] hover:from-[#EAD070] hover:to-[#C9A227] text-[#11100E] text-xs font-bold uppercase tracking-[0.14em] shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Brand PDF</span>
              </a>

              <a
                href="/brand"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/20 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Open Full Monograph View</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#F5DC84]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[270px] rounded-[28px] bg-gradient-to-b from-[#1C1A15] to-[#0D0C0A] border border-[#C9A227]/45 p-7 text-center space-y-3 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,241,196,0.2)]">
              <Image
                src="/img/logo.png"
                alt="Zamra International Official Emblem"
                width={608}
                height={367}
                className="h-20 w-auto mx-auto object-contain"
              />
              <div className="pt-2 border-t border-white/10">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#F5DC84] font-semibold">
                  Tagline Signature
                </div>
                <div className="font-display italic text-base text-white/90 mt-1">
                  &ldquo;Where every occasion finds its space.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Brand Positioning & 4 Distinct Services + Strict Fact Guardrails */}
      <div className="rounded-3xl bg-[#F8F5EF] border border-[#E2DBD0] p-7 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E2DBD0] pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6B10] block">
              01 &bull; Brand Architecture &amp; Voice
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#171614] mt-1">
              One Campus, Four Distinct Hospitality Services
            </h3>
          </div>
          <span className="text-xs text-[#5A564F]">
            North Kalamassery, Kochi &bull; GS Park, Kinfra
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              num: "01",
              title: "Venue Hire",
              body: "3,500-seat pillarless Main Hall (5,250 floating*), ~800-seat step-free Dining Hall, Pillarless Exhibition Floor, and The Mini Hall (~150–250*)."
            },
            {
              num: "02",
              title: "Event Decoration",
              body: "In-house stage styling, chandelier & floral backdrops, and hall colour coordination tailored to the host’s occasion."
            },
            {
              num: "03",
              title: "Event Management",
              body: "Pre-event run-of-show planning and calm on-the-day coordination. Always name Event Decoration and Event Management separately."
            },
            {
              num: "04",
              title: "Bridal & VIP Green Rooms",
              body: "Event-day air-conditioned stage-side dressing rooms with built-in jewellery lockers and VIP speaker green rooms."
            }
          ].map((s) => (
            <div
              key={s.num}
              className="rounded-2xl bg-white border border-[#E2DBD0] p-5 space-y-2 shadow-sm"
            >
              <span className="font-display italic text-2xl text-[#8A6B10] block">
                {s.num}
              </span>
              <h4 className="font-display text-lg font-semibold text-[#171614]">
                {s.title}
              </h4>
              <p className="text-xs text-[#5A564F] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        {/* Mandatory Copy & Fact Guardrails */}
        <div className="rounded-2xl bg-white border border-[#C9A227]/45 p-5 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-[#8A6B10] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-[#5A564F] leading-relaxed">
            <strong className="text-[#171614] block text-sm">
              Mandatory Brand &amp; Factual Guardrails (All Agencies &amp; Staff)
            </strong>
            <p>
              &bull; <strong>No Hotel / Overnight Guest Rooms:</strong> Zamra is
              a dedicated convention &amp; exhibition centre—refer strictly to
              event-day stage-side AC Bridal/Groom Dressing Rooms and VIP
              Speaker Green Rooms.
              <br />
              &bull; <strong>No Public Tariff / Rent Quotes in Chat or Copy:</strong>{" "}
              Invite direct conversation with the Kalamassery Bookings Desk (
              <span className="font-num font-semibold text-[#171614]">
                +91 98471 33335
              </span>{" "}
              / Office{" "}
              <span className="font-num font-semibold text-[#171614]">
                +91 98471 44445
              </span>
              ) and guided venue tours.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Logo System & Clear-Space Specimens */}
      <div className="rounded-3xl bg-white border border-gray-200 p-7 sm:p-9 space-y-6 shadow-sm">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6B10] block">
            02 &bull; Emblem &amp; Lockup Standards
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-gray-900 mt-1">
            Original Gold Artwork Preservation &amp; Clear-Space
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#11100E] border border-[#C9A227]/40 p-8 flex flex-col items-center justify-center text-center space-y-3">
            <Image
              src="/img/logo.png"
              alt="Primary Dark Surface Lockup"
              width={608}
              height={367}
              className="h-16 w-auto object-contain"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5DC84]">
              Primary Lockup • Obsidian Noir (#11100E)
            </span>
          </div>

          <div className="rounded-2xl bg-[#1C1914] zamra-jaali-pattern border border-[#C9A227]/35 p-8 flex flex-col items-center justify-center text-center space-y-3">
            <div className="p-4 border border-dashed border-[#C9A227]/60 rounded-xl">
              <Image
                src="/img/logo.png"
                alt="Clear-Space Diagram"
                width={608}
                height={367}
                className="h-14 w-auto object-contain"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Minimum Clear-Space = 0.35× Emblem Height
            </span>
          </div>

          <div className="rounded-2xl bg-[#F8F5EF] border border-[#E2DBD0] p-6 flex flex-col justify-center space-y-2.5 text-xs text-[#5A564F]">
            <strong className="text-sm text-[#171614]">
              Logo Protection Rules
            </strong>
            <p>&bull; Preserve exact original proportions (608 × 367 ratio).</p>
            <p>
              &bull; Never stretch, recolour to neon yellow, or place directly
              over busy un-vignetted bright white stage highlights.
            </p>
            <p>
              &bull; On bright photography, anchor inside a translucent obsidian
              glass capsule or dark top scrim.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Interactive Color Palette Swatches */}
      <div className="rounded-3xl bg-white border border-gray-200 p-7 sm:p-9 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6B10] flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" />
              <span>03 &bull; Chromatic System (Click Any Swatch to Copy HEX)</span>
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-gray-900 mt-1">
              24K Celebration Gold on Warm Alabaster &amp; Obsidian
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_SWATCHES.map((sw) => (
            <button
              key={sw.hex}
              type="button"
              onClick={() => copyColor(sw.hex)}
              className="group text-left rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div
                style={{ backgroundColor: sw.hex }}
                className={`h-24 p-3.5 flex items-start justify-between border-b border-black/5 ${
                  sw.textDark ? "text-[#171614]" : "text-white"
                }`}
              >
                <span className="font-num text-xs font-bold tracking-wider uppercase">
                  {sw.hex}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/15 backdrop-blur-sm text-[10px] font-semibold inline-flex items-center gap-1">
                  {copiedHex === sw.hex ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </div>
              <div className="p-4 bg-white space-y-1">
                <div className="text-sm font-bold text-gray-900">{sw.name}</div>
                <div className="text-[11px] text-gray-500 leading-snug">
                  {sw.role}
                </div>
                <div className="pt-1 font-mono text-[10.5px] text-gray-400">
                  RGB({sw.rgb}) &bull; {sw.token}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 5. Typography & Signature Non-Boxy Architectural Geometry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-gray-200 p-7 sm:p-8 space-y-5 shadow-sm">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6B10] flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5" />
              <span>04 &bull; Typography System</span>
            </span>
            <h3 className="font-display text-2xl font-medium text-gray-900 mt-1">
              Editorial Serif + Precision Geometric Sans
            </h3>
          </div>

          <div className="space-y-4 divide-y divide-gray-100">
            <div className="pt-1 space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6B10]">
                Display Headlines • Playfair Display (Medium + Italic Accent)
              </span>
              <div className="font-display text-3xl sm:text-4xl text-[#171614] leading-tight">
                Where grand occasions{" "}
                <span className="italic text-[#8A6B10]">find their stage.</span>
              </div>
            </div>

            <div className="pt-4 space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6B10]">
                Body &amp; Editorial Reading • Inter (400 / 500 / 600)
              </span>
              <p className="font-sans text-sm text-[#5A564F] leading-relaxed">
                Clean, calm hospitality prose written in plain, welcoming
                English—avoiding SaaS jargon while keeping capacities and
                single-level guest flow crystal clear.
              </p>
            </div>

            <div className="pt-4 space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6B10]">
                Capacities, Dates &amp; Phone Numbers • Plus Jakarta Sans (Tabular Lining)
              </span>
              <div className="font-num text-2xl font-bold text-[#171614] tracking-tight">
                3,500 Seated &bull; ~800 / Sitting &bull; 500+ Cars &bull; +91
                98471 33335
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-[#F8F5EF] border border-[#E2DBD0] p-7 sm:p-8 space-y-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6B10] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>05 &bull; Architectural Silhouettes</span>
            </span>
            <h3 className="font-display text-2xl font-medium text-[#171614] mt-1">
              Human-Crafted Non-Boxy Frames
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="space-y-2 text-center">
              <div className="relative pr-2 pb-2">
                <div className="absolute top-2 left-2 right-0 bottom-0 zamra-arch-portal border border-[#C9A227]/60" />
                <div className="relative aspect-[3/3.6] zamra-arch-portal overflow-hidden bg-[#11100E]">
                  <Image
                    src="/img/celebrations/royal-gold-stage.webp"
                    alt="Mughlai Arch Portal Specimen"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#171614] block">
                Mughlai Arch Portal
              </span>
            </div>

            <div className="space-y-2 text-center">
              <div className="relative pr-2 pb-2">
                <div className="absolute top-2 left-2 right-0 bottom-0 zamra-couture-leaf border border-[#C9A227]/60" />
                <div className="relative aspect-[3/3.6] zamra-couture-leaf overflow-hidden bg-[#11100E]">
                  <Image
                    src="/img/zamra-stages/sculptural-gold-wave-stage.webp"
                    alt="Couture Leaf Silhouette Specimen"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#171614] block">
                Couture Leaf + Brass Offset
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Six Official Poster & OOH Applications Gallery */}
      <div className="rounded-3xl bg-white border border-gray-200 p-7 sm:p-9 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6B10] block">
              06 &bull; Campaign &amp; Environmental Poster Applications
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-gray-900 mt-1">
              6 Official Print, Billboard, Social &amp; Wayfinding Specimens
            </h3>
          </div>
          <span className="text-xs text-gray-500">
            Click any poster to inspect full resolution
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BRAND_POSTERS.map((poster) => (
            <button
              key={poster.code}
              type="button"
              onClick={() => setLightboxPoster(poster)}
              className="group text-left rounded-2xl bg-[#F8F5EF] border border-[#E2DBD0] overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              <div className="relative aspect-[4/4.6] bg-[#11100E] overflow-hidden">
                <Image
                  src={poster.src}
                  alt={poster.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4 bg-white space-y-1">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A6B10] block">
                  Specimen {poster.code} &bull; {poster.format}
                </span>
                <div className="font-display text-base font-semibold text-gray-900 group-hover:text-[#8A6B10] transition-colors">
                  {poster.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Poster Full-Resolution Lightbox */}
      {lightboxPoster ? (
        <div
          onClick={() => setLightboxPoster(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#11100E] border border-[#C9A227]/45 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between text-white">
              <div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#F5DC84] block">
                  {lightboxPoster.format}
                </span>
                <span className="font-display text-lg">
                  {lightboxPoster.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={lightboxPoster.src}
                  download
                  className="px-3.5 py-1.5 rounded-full bg-[#C9A227] text-[#11100E] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxPoster(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="relative flex-1 min-h-[65vh] bg-black">
              <Image
                src={lightboxPoster.src}
                alt={lightboxPoster.title}
                fill
                sizes="900px"
                className="object-contain p-3"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
