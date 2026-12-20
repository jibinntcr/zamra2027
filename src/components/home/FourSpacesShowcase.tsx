"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { emitCelebrationPulse } from "@/components/home/CelebrationFlowCanvas";

interface ArchitecturalSpaceItem {
  numeral: string;
  name: string;
  badge: string;
  occasionMood: string;
  caption: string;
  image: string;
  objectPosition?: string;
  shapeClass: string;
  staggerClass: string;
  href: string;
}

const ARCHITECTURAL_VENUES: readonly ArchitecturalSpaceItem[] = [
  {
    numeral: "01",
    name: "Main Convention Hall",
    badge: "Up to 3,500 Seated",
    occasionMood: "Grand Weddings & Conventions",
    caption:
      "100% pillarless auditorium with elevated stage & twin HD LED walls.",
    image: "/img/celebrations/royal-gold-stage.webp",
    shapeClass: "zamra-arch-portal",
    staggerClass: "lg:mt-0",
    href: "/venue#main-hall"
  },
  {
    numeral: "02",
    name: "Banquet & Dining Hall",
    badge: "~800 / Sitting",
    occasionMood: "Zero-Stair Sadhya & Gala Feasts",
    caption:
      "Step-free dining pavilion on the exact same ground floor.",
    image: "/img/celebrations/chandelier-gala-banquet.webp",
    objectPosition: "50% 62%",
    shapeClass: "zamra-couture-leaf-alt",
    staggerClass: "lg:mt-12",
    href: "/venue#dining-hall"
  },
  {
    numeral: "03",
    name: "Pillarless Exhibition & Expo Floor",
    badge: "5,000+ Visitors*",
    occasionMood: "B2B Trade Fairs & Product Launches",
    caption:
      "Column-free indoor floor with ground-level loading & full backup.",
    image: "/img/webp/carousel-2.webp",
    shapeClass: "zamra-arch-portal",
    staggerClass: "lg:mt-2",
    href: "/venue#exhibition-hall"
  },
  {
    numeral: "04",
    name: "The Mini Hall",
    badge: "~150–250 Seated*",
    occasionMood: "Intimate Nikahs & Executive Seminars",
    caption:
      "Intimate air-conditioned wing for engagements, family events & meetings.",
    image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    shapeClass: "zamra-couture-leaf",
    staggerClass: "lg:mt-14",
    href: "/venue#mini-hall"
  }
];

function SpacePortalCard({
  venue,
  index,
  hoveredIdx,
  onHoverChange
}: {
  venue: ArchitecturalSpaceItem;
  index: number;
  hoveredIdx: number | null;
  onHoverChange: (idx: number | null) => void;
}) {
  const isHovered = hoveredIdx === index;
  const isSiblingDimmed = hoveredIdx !== null && hoveredIdx !== index;

  function handlePointerMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 9).toFixed(2);
    const ry = ((px - 0.5) * 10).toFixed(2);
    const bx = ((0.5 - px) * 10).toFixed(1);
    const by = ((0.5 - py) * 10).toFixed(1);

    el.style.setProperty("--portal-rx", `${rx}deg`);
    el.style.setProperty("--portal-ry", `${ry}deg`);
    el.style.setProperty("--contour-tx", `${bx}px`);
    el.style.setProperty("--contour-ty", `${by}px`);
    el.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);
  }

  function handlePointerEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    onHoverChange(index);
    const rect = e.currentTarget.getBoundingClientRect();
    emitCelebrationPulse(
      rect.left + rect.width * 0.5,
      rect.top + rect.height * 0.38,
      0.65
    );
  }

  function handlePointerLeave(e: React.MouseEvent<HTMLAnchorElement>) {
    onHoverChange(null);
    const el = e.currentTarget;
    el.style.setProperty("--portal-rx", "0deg");
    el.style.setProperty("--portal-ry", "0deg");
    el.style.setProperty("--contour-tx", "0px");
    el.style.setProperty("--contour-ty", "0px");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={venue.staggerClass}
    >
      <Link
        href={venue.href}
        onMouseMove={handlePointerMove}
        onMouseEnter={handlePointerEnter}
        onMouseLeave={handlePointerLeave}
        style={
          {
            "--portal-rx": "0deg",
            "--portal-ry": "0deg",
            "--contour-tx": "0px",
            "--contour-ty": "0px",
            "--sheen-x": "50%",
            "--sheen-y": "35%"
          } as React.CSSProperties
        }
        className={`group block space-y-4 [perspective:1100px] transition-all duration-500 ${
          isSiblingDimmed ? "opacity-70 scale-[0.985]" : "opacity-100"
        }`}
      >
        {/* Top Editorial Figure Number & Capacity Tag */}
        <div className="flex items-center justify-between gap-2 px-1">
          <span
            className={`font-display italic text-2xl leading-none transition-all duration-300 ${
              isHovered
                ? "gold-text-gradient -translate-y-0.5 scale-110"
                : "text-zamra-gold-deep"
            }`}
          >
            {venue.numeral}
          </span>
          <span
            className={`font-num text-[10.5px] font-semibold uppercase tracking-[0.13em] transition-colors duration-300 ${
              isHovered ? "text-zamra-gold-deep" : "text-zamra-muted"
            }`}
          >
            {venue.badge}
          </span>
        </div>

        {/* 3D Tilt Architectural Portal + Counter-Parallax Brass Contour + Chandelier Sheen */}
        <div className="relative pr-2.5 pb-2.5">
          {/* Warm Celebratory Backlight Aura on Hover */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-3 ${venue.shapeClass} bg-gradient-to-tr from-[#C9A227]/0 via-[#DFBD4B]/25 to-[#F5DC84]/0 blur-xl transition-opacity duration-500 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Counter-Shifting Brass Contour Frame (3D Parallax Separation) */}
          <div
            aria-hidden="true"
            style={{
              transform:
                "translate3d(var(--contour-tx), var(--contour-ty), 0)"
            }}
            className={`pointer-events-none absolute top-2.5 left-2.5 right-0 bottom-0 ${venue.shapeClass} border transition-all duration-300 ease-out ${
              isHovered
                ? "border-[#C9A227] shadow-[0_0_20px_rgba(201,162,39,0.22)]"
                : "border-[#C9A227]/45"
            }`}
          />

          {/* Sculpted Non-Boxy 4K Portal Canvas with Smooth 3D Tilt */}
          <div
            style={{
              transform:
                "rotateX(var(--portal-rx)) rotateY(var(--portal-ry))",
              transformStyle: "preserve-3d"
            }}
            className={`relative aspect-[3/3.85] ${venue.shapeClass} overflow-hidden bg-[#11100E] shadow-[0_18px_42px_-14px_rgba(17,16,14,0.22)] group-hover:shadow-[0_30px_64px_-14px_rgba(17,16,14,0.36)] transition-[transform,box-shadow] duration-200 ease-out`}
          >
            <Image
              src={venue.image}
              alt={venue.name}
              fill
              quality={95}
              sizes="(max-width: 1024px) 46vw, 24vw"
              style={
                venue.objectPosition
                  ? { objectPosition: venue.objectPosition }
                  : undefined
              }
              className="object-cover transition-transform duration-1000 group-hover:scale-[1.07]"
            />

            {/* Base Architectural Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 opacity-65 group-hover:opacity-80 transition-opacity duration-500" />

            {/* Cursor-Tracking Golden Chandelier Specular Gleam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(240px circle at var(--sheen-x) var(--sheen-y), rgba(248, 222, 130, 0.24), transparent 68%)"
              }}
            />

            {/* Celebratory Floating Glass Occasion Pill Revealed Inside Frame on Hover */}
            <div
              className={`pointer-events-none absolute inset-x-3.5 bottom-3.5 flex justify-center transition-all duration-300 ${
                isHovered
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2.5"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#11100E]/82 backdrop-blur-md border border-[#E5C558]/50 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F6DF8E] shadow-lg truncate">
                <Sparkles className="w-3 h-3 text-zamra-gold shrink-0" />
                <span className="truncate">{venue.occasionMood}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Open Book-Style Editorial Typography Below Image */}
        <div className="px-1 space-y-1.5 pt-0.5">
          <h3 className="font-display text-2xl font-medium leading-snug text-zamra-text group-hover:text-zamra-gold-deep transition-colors">
            {venue.name}
          </h3>
          <p className="text-xs text-zamra-muted leading-relaxed">
            {venue.caption}
          </p>
          <span className="pt-1 inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
            <span>Explore Space</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function FourSpacesShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="zamra-spaces-portraits-heading"
      className="relative pt-12 pb-28 lg:pt-14 lg:pb-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-deep">
                Our Four Spaces
              </span>
            </div>
            <h2
              id="zamra-spaces-portraits-heading"
              className="font-display text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Spaces shaped around{" "}
              <span className="italic font-normal text-zamra-gold-deep">
                your occasion.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/venue"
              className="px-4 py-2 rounded-full bg-zamra-surface/85 hover:bg-zamra-surface backdrop-blur-md border border-zamra-border hover:border-zamra-gold text-xs font-bold uppercase tracking-[0.15em] text-zamra-gold-deep hover:text-zamra-text shadow-sm transition-all"
            >
              <span>All Halls &amp; Capacities</span>
            </Link>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12110E] hover:bg-[#1E1C17] text-xs font-bold uppercase tracking-[0.15em] text-white shadow-sm transition-all"
            >
              <span>Full Gallery</span>
              <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-light transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Staggered 4-Column 3D Interactive Architectural Silhouettes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8 items-start">
          {ARCHITECTURAL_VENUES.map((venue, idx) => (
            <SpacePortalCard
              key={venue.name}
              venue={venue}
              index={idx}
              hoveredIdx={hoveredIdx}
              onHoverChange={setHoveredIdx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
