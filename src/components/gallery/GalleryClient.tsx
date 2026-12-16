"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  X
} from "lucide-react";
import type { GalleryPhoto, OccasionCategory } from "@/data/zamra-data";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const FILTERS: { key: "all" | OccasionCategory; label: string }[] = [
  { key: "all", label: "All Occasions" },
  { key: "weddings", label: "Weddings & Receptions" },
  { key: "conferences", label: "Conferences & Conventions" },
  { key: "exhibitions", label: "Exhibitions & Trade Shows" },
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

  // Keyboard navigation inside lightbox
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
    <div className="space-y-10">
      {/* Occasion Filter Bar (Horizontally Swipeable on Compact Mobile, Centered on Tablet/Desktop) */}
      <div className="flex flex-col items-center gap-4">
        <div
          className="flex w-full sm:w-auto overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2.5 px-1 py-1"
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
                className={`shrink-0 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition-all ${
                  active
                    ? "bg-zamra-obsidian text-zamra-gold shadow-lg"
                    : "bg-white text-zamra-ink border border-zamra-sand hover:border-zamra-gold"
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        <p className="text-xs text-zamra-muted" aria-live="polite">
          Showing {visibleItems.length} authentic approved Zamra{" "}
          {visibleItems.length === 1 ? "photograph" : "photographs"}
        </p>
      </div>

      {/* Animated Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((photo, idx) => (
            <motion.article
              layout
              key={photo.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28 }}
              className="group rounded-2xl bg-white border border-zamra-sand hover:border-zamra-gold overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open full-screen photo: ${photo.title}`}
                className="relative aspect-[3/2] w-full overflow-hidden bg-zamra-obsidian text-left focus:outline-none"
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
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-zamra-obsidian/85 border border-zamra-gold/40 text-zamra-gold group-hover:bg-zamra-gold group-hover:text-zamra-obsidian flex items-center justify-center transition-colors">
                  <Expand className="w-4 h-4" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-zamra-gold-deep">
                  {photo.occasionLabel} &bull; {photo.hall}
                </div>
                <h3 className="font-display text-2xl font-semibold text-zamra-ink">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Approved Asset Expansion Notice */}
      <div className="rounded-3xl bg-zamra-parchment border border-zamra-gold/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-zamra-gold/50 text-[11px] font-bold uppercase tracking-wider text-amber-900">
            <Camera className="w-3.5 h-3.5" />
            <span>Additional Approved Photo Slots Ready</span>
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zamra-ink">
            Curated strictly from approved Zamra event photography
          </h3>
          <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
            Non-Zamra stock images from the legacy template were audited and
            removed. Once client publication sign-off is provided for recent
            Instagram/Facebook wedding stage setups, Mini Hall celebrations, and
            Bridal/Guest Room interiors, they can be seeded straight into
            MongoDB or <code className="font-mono text-xs">zamra-data.ts</code>.
          </p>
        </div>
        <a
          href={ZAMRA_BRAND.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-obsidian text-zamra-gold hover:bg-zamra-walnut text-xs font-bold uppercase tracking-[0.12em] shrink-0 transition-colors"
        >
          <span>View Latest Reels on Instagram</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Accessible Full-Screen Luxury Lightbox Modal */}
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
            className="fixed inset-0 z-[80] bg-zamra-obsidian/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-zamra-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs uppercase tracking-[0.16em] text-zamra-gold">
                {activePhoto.occasionLabel} &mdash; {lightboxIndex + 1} /{" "}
                {visibleItems.length}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="w-11 h-11 rounded-full border border-zamra-gold/40 bg-white/5 hover:bg-zamra-gold hover:text-zamra-obsidian text-zamra-ivory flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Photo Viewport (Supports Touch Swipe Left / Right on Mobile & Tablet) */}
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
                className="absolute left-1 sm:-left-12 w-11 h-11 rounded-full bg-zamra-obsidian/85 border border-zamra-gold/40 text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                className="absolute right-1 sm:-right-12 w-11 h-11 rounded-full bg-zamra-obsidian/85 border border-zamra-gold/40 text-zamra-gold hover:bg-zamra-gold hover:text-zamra-obsidian flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption Footer */}
            <div
              className="max-w-3xl mx-auto text-center space-y-1"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-2xl sm:text-3xl text-zamra-ivory font-semibold">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-zamra-ivory/75">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
