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
  { key: "conferences", label: "Conferences & Summits", shortLabel: "Summits" },
  { key: "exhibitions", label: "Exhibitions & Expos", shortLabel: "Expos" },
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

  useEffect(() => {
    setFilter(validInitial);
    setLightboxIndex(null);
  }, [validInitial]);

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
      {/* Soft 3D Capsule Filter Bar — Proportional Flex on Mobile (Zero 'Weddin...' Truncation at 360px!) & Full Wrapped Pills on Desktop (Zero '...' Truncation!) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div
          className="flex sm:flex-wrap items-center justify-between sm:justify-start gap-0.5 sm:gap-2 p-1 sm:p-0 rounded-full sm:rounded-none bg-[#ECE8DF] sm:bg-transparent dark:bg-white/[0.07] sm:dark:bg-transparent border border-black/[0.05] sm:border-0 dark:border-white/[0.08] shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.08)] sm:shadow-none"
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
                className={`flex-1 sm:flex-none shrink-0 min-h-[38px] sm:min-h-[42px] px-2 sm:px-4 rounded-full text-[11px] sm:text-[13px] font-semibold text-center whitespace-nowrap transition-all active:scale-95 ${
                  active
                    ? "bg-white dark:bg-[#221F1A] sm:bg-[#121212] text-[#11100E] dark:text-zamra-gold-light sm:text-zamra-gold-light shadow-[0_3px_10px_rgba(0,0,0,0.12),inset_0_1.5px_1px_rgba(255,255,255,1)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0.5px_rgba(255,255,255,0.18)] sm:shadow-sm"
                    : "bg-transparent sm:bg-zamra-surface text-zamra-muted sm:text-zamra-text sm:border sm:border-zamra-border hover:border-zamra-gold"
                }`}
              >
                <span className="sm:hidden">{f.shortLabel}</span>
                <span className="hidden sm:inline">
                  {f.label} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <p className="hidden md:block text-xs text-zamra-muted shrink-0" aria-live="polite">
          Showing {visibleItems.length} authentic photographs
        </p>
      </div>

      {/* Curated Exhibition Lookbook — Alternating Arch Portals & Couture Curves on Open Ivory Canvas */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-8 items-start">
        {visibleItems.map((photo, idx) => {
          const isCenterArch = idx % 3 === 1;
          const isLeftCouture = idx % 3 === 0;
          const shapeClass = isCenterArch
            ? "rounded-t-[82px] md:rounded-t-[136px] rounded-b-[16px] md:rounded-b-[20px]"
            : isLeftCouture
            ? "rounded-tl-[44px] md:rounded-tl-[76px] rounded-br-[44px] md:rounded-br-[76px] rounded-tr-[14px] rounded-bl-[14px]"
            : "rounded-tr-[44px] md:rounded-tr-[76px] rounded-bl-[44px] md:rounded-bl-[76px] rounded-tl-[14px] rounded-br-[14px]";
          const aspectClass = isCenterArch
            ? "aspect-[3/3.65] md:aspect-[4/4.25]"
            : "aspect-[4/4.1] md:aspect-[4/3.15]";
          const staggerClass = isCenterArch ? "lg:mt-6" : "";

          return (
            <article
              key={photo.id}
              className={`group flex flex-col space-y-3 ${staggerClass}`}
            >
              <div className="relative pr-1.5 pb-1.5 md:pr-2 md:pb-2">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1.5 left-1.5 md:top-2 md:left-2 right-0 bottom-0 ${shapeClass} border border-[#C9A227]/35 group-hover:border-[#C9A227] transition-colors duration-500`}
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full-screen photo: ${photo.title}`}
                  className={`relative ${aspectClass} ${shapeClass} w-full overflow-hidden bg-[#121212] text-left shadow-card group-hover:shadow-card-hover transition-shadow focus:outline-none`}
                >
                  <Image
                    src={photo.webp}
                    unoptimized={!photo.webp.startsWith("/img/")}
                    alt={`${photo.title} at Zamra International Kalamassery`}
                    fill
                    quality={85}
                    sizes="(max-width: 768px) 48vw, (max-width: 1200px) 48vw, 420px"
                    style={
                      photo.objectPosition
                        ? { objectPosition: photo.objectPosition }
                        : undefined
                    }
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="md:hidden absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 via-black/25 to-transparent">
                    <span className="font-display text-[11.5px] font-medium text-white line-clamp-1">
                      {photo.title}
                    </span>
                  </div>
                  <span
                    className={`hidden md:flex absolute ${
                      isLeftCouture
                        ? "top-3.5 right-3.5"
                        : "bottom-3.5 right-3.5"
                    } w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-zamra-gold-light group-hover:bg-zamra-gold group-hover:text-[#121212] items-center justify-center transition-colors`}
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
              </div>

              <div className="hidden md:flex px-1 flex-1 flex-col space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-zamra-gold-deep">
                  <span className="font-display italic text-sm normal-case tracking-normal">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="h-[1px] w-4 bg-zamra-gold/55" />
                  <span className="truncate">{photo.hall}</span>
                </div>
                <h3 className="font-display text-xl font-medium text-zamra-text leading-snug group-hover:text-zamra-gold-deep transition-colors">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-zamra-muted leading-relaxed line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </article>
          );
        })}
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
