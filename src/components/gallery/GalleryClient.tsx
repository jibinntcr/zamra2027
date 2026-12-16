"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X
} from "lucide-react";
import type { GalleryPhoto, OccasionCategory } from "@/data/zamra-data";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const FILTERS: { key: "all" | OccasionCategory; label: string }[] = [
  { key: "all", label: "All Occasions" },
  { key: "weddings", label: "Weddings & Receptions" },
  { key: "conferences", label: "Conferences & Summits" },
  { key: "exhibitions", label: "Exhibitions & Expos" },
  { key: "venue", label: "Architecture & Arrival" }
];

export function GalleryClient({
  items,
  initialOccasion = "all"
}: {
  items: GalleryPhoto[];
  initialOccasion?: string;
}) {
  const validInitial = FILTERS.some((f) => f.key === initialOccasion)
    ? (initialOccasion as "all" | OccasionCategory)
    : "all";

  const [filter, setFilter] = useState<"all" | OccasionCategory>(validInitial);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleItems =
    filter === "all" ? items : items.filter((i) => i.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="space-y-12">
      {/* Minimalist Architectural Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zamra-sand pb-5">
        <div
          className="flex overflow-x-auto no-scrollbar gap-2"
          role="group"
          aria-label="Filter gallery photos by occasion"
        >
          {FILTERS.map((f) => {
            const active = filter === f.key;
            const count =
              f.key === "all"
                ? items.length
                : items.filter((item) => item.category === f.key).length;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(f.key);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 min-h-[44px] px-4 sm:px-5 rounded-[4px] text-xs font-bold uppercase tracking-[0.13em] transition-colors ${
                  active
                    ? "bg-zamra-obsidian text-zamra-gold"
                    : "bg-transparent text-zamra-ink border border-zamra-sand hover:border-zamra-obsidian"
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        <p className="text-xs text-zamra-muted shrink-0" aria-live="polite">
          {visibleItems.length} authentic photographs
        </p>
      </div>

      {/* Editorial Lookbook Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
        {visibleItems.map((photo, idx) => (
          <article key={photo.id} className="group flex flex-col space-y-3.5">
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full-screen photo: ${photo.title}`}
              className="relative aspect-[3/2] w-full rounded-[6px] overflow-hidden bg-zamra-obsidian border border-zamra-sand text-left focus:outline-none"
            >
              <Image
                src={photo.webp}
                alt={`${photo.title} at Zamra International Kalamassery`}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={
                  photo.objectPosition
                    ? { objectPosition: photo.objectPosition }
                    : undefined
                }
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 w-9 h-9 rounded-[4px] bg-zamra-obsidian/85 border border-white/20 text-zamra-gold group-hover:bg-zamra-gold group-hover:text-zamra-obsidian flex items-center justify-center transition-colors">
                <Expand className="w-4 h-4" />
              </span>
            </button>

            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
                {photo.occasionLabel} / {photo.hall}
              </div>
              <h3 className="font-display text-2xl font-medium text-zamra-ink leading-snug">
                {photo.title}
              </h3>
              <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
                {photo.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Curation Note */}
      <div className="rounded-[6px] bg-zamra-parchment border border-zamra-sand p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
            Authentic Photography Policy
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-ink">
            Curated exclusively from real Zamra events &amp; spaces.
          </h3>
          <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
            Every photograph above shows real celebrations, conventions, and
            exhibitions hosted at Zamra International in Kalamassery. Follow our
            verified Instagram profile for live event reels.
          </p>
        </div>
        <a
          href={ZAMRA_BRAND.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] bg-zamra-obsidian text-zamra-ivory hover:bg-zamra-walnut text-xs font-bold uppercase tracking-[0.15em] shrink-0 transition-colors"
        >
          <span>@zamrainternational</span>
          <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
        </a>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] bg-zamra-obsidian/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              className="flex items-center justify-between text-zamra-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs uppercase tracking-[0.18em] text-zamra-gold">
                {activePhoto.occasionLabel} &mdash; {lightboxIndex + 1} /{" "}
                {visibleItems.length}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="w-11 h-11 rounded-[4px] border border-white/20 bg-white/5 hover:bg-zamra-gold hover:text-zamra-obsidian text-zamra-ivory flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 my-4 max-w-5xl w-full mx-auto flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const delta =
                  (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) > 45) {
                  if (delta < 0) {
                    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                  } else {
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleItems.length) %
                        visibleItems.length
                    );
                  }
                }
              }}
            >
              <div className="relative w-full h-full min-h-[280px] max-h-[68vh]">
                <Image
                  src={activePhoto.webp}
                  alt={activePhoto.title}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) %
                      visibleItems.length
                  )
                }
                className="absolute left-1 sm:-left-12 w-11 h-11 rounded-[4px] bg-zamra-obsidian/90 border border-white/20 text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                className="absolute right-1 sm:-right-12 w-11 h-11 rounded-[4px] bg-zamra-obsidian/90 border border-white/20 text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="max-w-3xl mx-auto text-center space-y-1"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-2xl sm:text-3xl text-zamra-ivory font-medium">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-zamra-ivory/70">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
