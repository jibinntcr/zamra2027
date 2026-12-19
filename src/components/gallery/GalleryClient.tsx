"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X
} from "lucide-react";
import { SocialIconLinks } from "@/components/SocialIcons";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import type { GalleryPhoto, OccasionCategory } from "@/data/zamra-data";

const FILTERS: { key: "all" | OccasionCategory; label: string; shortLabel: string }[] = [
  { key: "all", label: "All Occasions", shortLabel: "All" },
  { key: "weddings", label: "Weddings & Receptions", shortLabel: "Weddings" },
  { key: "conferences", label: "Conferences & Summits", shortLabel: "Conferences" },
  { key: "exhibitions", label: "Exhibitions & Expos", shortLabel: "Exhibitions" },
  { key: "venue", label: "Architecture & Arrival", shortLabel: "Campus" }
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
  const [lightboxImgLoaded, setLightboxImgLoaded] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const visibleItems =
    filter === "all" ? items : items.filter((i) => i.category === filter);

  const activePhotoSrc =
    lightboxIndex !== null ? visibleItems[lightboxIndex]?.webp : null;

  useEffect(() => {
    setLightboxImgLoaded(false);
  }, [activePhotoSrc]);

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
    <div className="space-y-5 md:space-y-10">
      {/* Soft Pill Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div
          className="flex overflow-x-auto no-scrollbar gap-1.5 sm:gap-2 py-1"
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
                className={`shrink-0 min-h-[36px] sm:min-h-[42px] px-3.5 sm:px-5 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                  active
                    ? "bg-[#121212] text-zamra-gold-light shadow-sm"
                    : "bg-zamra-surface text-zamra-text border border-zamra-border hover:border-zamra-gold"
                }`}
              >
                <span className="md:hidden">{f.shortLabel}</span>
                <span className="hidden md:inline">{f.label}</span> ({count})
              </button>
            );
          })}
        </div>

        <p className="hidden md:block text-xs text-zamra-muted shrink-0" aria-live="polite">
          Showing {visibleItems.length} authentic photographs
        </p>
      </div>

      {/* Mobile: Instagram 2-Column Pure Visual Grid | Desktop: 3-Column Editorial Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
        {visibleItems.map((photo, idx) => (
          <article
            key={photo.id}
            className="group rounded-xl md:rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card hover:shadow-card-hover transition-shadow flex flex-col"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full-screen photo: ${photo.title}`}
              className="relative aspect-square md:aspect-[3/2] w-full overflow-hidden bg-[#121212] text-left focus:outline-none"
            >
              <Image
                src={photo.webp}
                unoptimized={!photo.webp.startsWith("/img/")}
                alt={`${photo.title} at Zamra International Kalamassery`}
                fill
                quality={90}
                sizes="(max-width: 768px) 60vw, (max-width: 1200px) 50vw, 33vw"
                style={
                  photo.objectPosition
                    ? { objectPosition: photo.objectPosition }
                    : undefined
                }
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="md:hidden absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/75 via-black/20 to-transparent">
                <span className="text-[10.5px] font-medium text-white line-clamp-1">
                  {photo.title}
                </span>
              </div>
              <span className="hidden md:flex absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-zamra-gold-light group-hover:bg-zamra-gold group-hover:text-[#121212] items-center justify-center transition-colors">
                <Expand className="w-4 h-4" />
              </span>
            </button>

            <div className="hidden md:flex p-5 flex-1 flex-col space-y-1.5">
              <div className="text-xs font-medium text-zamra-gold-deep">
                {photo.occasionLabel} &bull; {photo.hall}
              </div>
              <h3 className="font-display text-xl font-medium text-zamra-text leading-snug">
                {photo.title}
              </h3>
              <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
                {photo.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Curation Note (Desktop Only — Keeps Mobile Gallery Pure Visual!) */}
      <div className="hidden md:flex rounded-2xl bg-zamra-subtle border border-zamra-border p-7 sm:p-9 flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
            Authentic Photography Policy
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
            Curated exclusively from real Zamra events &amp; spaces.
          </h3>
          <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
            Every photograph above shows real celebrations, conventions, and
            exhibitions hosted at Zamra International in Kalamassery. Follow our
            verified Instagram profile for live event reels.
          </p>
        </div>
        <div className="shrink-0">
          <SocialIconLinks variant="surface" includeWhatsApp={false} />
        </div>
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
            className="fixed inset-0 z-[80] bg-[#121212]/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              className="flex items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs font-medium text-zamra-gold-light">
                {activePhoto.occasionLabel} &bull; {activePhoto.hall}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-zamra-gold hover:text-[#121212] text-white flex items-center justify-center transition-colors"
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
              <div className="relative w-full h-full min-h-[280px] max-h-[68vh] rounded-2xl overflow-hidden">
                {!lightboxImgLoaded ? (
                  <ZamraBrandLoader
                    variant="overlay"
                    statusText="Loading Photograph..."
                  />
                ) : null}
                <Image
                  key={activePhoto.webp}
                  src={activePhoto.webp}
                  unoptimized={!activePhoto.webp.startsWith("/img/")}
                  alt={activePhoto.title}
                  fill
                  sizes="95vw"
                  onLoad={() => setLightboxImgLoaded(true)}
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
                className="absolute left-1 sm:-left-12 w-11 h-11 rounded-full bg-black/80 border border-white/20 text-zamra-gold-light hover:bg-zamra-gold hover:text-[#121212] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                className="absolute right-1 sm:-right-12 w-11 h-11 rounded-full bg-black/80 border border-white/20 text-zamra-gold-light hover:bg-zamra-gold hover:text-[#121212] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="max-w-3xl mx-auto text-center space-y-1"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-2xl sm:text-3xl text-white font-medium">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/70">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
