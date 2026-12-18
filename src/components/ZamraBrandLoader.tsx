import React from "react";

const ZAMRA_LETTERS = ["Z", "A", "M", "R", "A"] as const;

export interface ZamraBrandLoaderProps {
  /**
   * - "fullscreen": Full-viewport luxury obsidian curtain (route transitions & initial arrival)
   * - "section": Embedded rounded card loader for workspace/section data fetching
   * - "overlay": Translucent backdrop-blur overlay for modal uploads & high-res media transitions
   */
  variant?: "fullscreen" | "section" | "overlay";
  /** Contextual line beneath INTERNATIONAL (defaults to "North Kalamassery • Kochi") */
  statusText?: string;
  /** Determinate fills smoothly over ~0.92s (initial entrance); indeterminate glides while awaiting async I/O */
  progressMode?: "indeterminate" | "determinate";
  /** Optional DOM id (used by initial pre-hydration loader) */
  id?: string;
  /** Optional extra classes (e.g. exit opacity transition) */
  className?: string;
}

export function ZamraBrandLoader({
  variant = "fullscreen",
  statusText = "North Kalamassery • Kochi",
  progressMode = "indeterminate",
  id,
  className = ""
}: ZamraBrandLoaderProps) {
  const isCompact = variant === "overlay" || variant === "section";
  const ringSize = isCompact ? 104 : 132;
  const emblemSize = isCompact ? 58 : 76;
  const gradientId = `zamra-gold-arc-${variant}`;

  const wrapperClasses =
    variant === "fullscreen"
      ? "fixed inset-0 z-[90] bg-[#11100E] text-white flex flex-col items-center justify-center px-6 select-none overflow-hidden"
      : variant === "overlay"
      ? "absolute inset-0 z-30 bg-[#11100E]/85 backdrop-blur-md text-white flex flex-col items-center justify-center px-6 rounded-[inherit] select-none overflow-hidden"
      : "relative w-full min-h-[320px] rounded-[8px] bg-[#11100E] border border-zamra-gold/25 text-white flex flex-col items-center justify-center px-6 py-12 select-none overflow-hidden shadow-card";

  return (
    <div
      id={id}
      data-zamra-loader={variant}
      role="status"
      aria-live="polite"
      aria-label={statusText || "Loading Zamra International"}
      className={`${wrapperClasses} ${className}`}
    >
      {/* Warm Ambient Radial Gold Halo */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(201, 162, 39, 0.19) 0%, rgba(201, 162, 39, 0.05) 38%, rgba(18, 18, 18, 0) 70%)"
        }}
        className={`zamra-loader-halo pointer-events-none absolute rounded-full ${
          isCompact ? "w-[280px] h-[280px]" : "w-[460px] h-[460px]"
        }`}
      />

      {/* Architectural Corner Gold Hairlines (Fullscreen only) */}
      {variant === "fullscreen" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-5 sm:inset-8 border border-[#C9A227]/15 rounded-3xl"
        />
      ) : null}

      {/* Core Brand Lockup */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* 1. Orbital Gold Medallion + Original Untouched Zamra Emblem */}
        <div
          style={{ width: ringSize, height: ringSize }}
          className="relative flex items-center justify-center mb-6"
        >
          {/* Whisper Outer Ring */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#C9A227]/20"
          />
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-full border border-white/[0.06]"
          />

          {/* Luminous Rotating Gold Arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="zamra-loader-orbit absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF4C8" stopOpacity="0.98" />
                <stop offset="45%" stopColor="#C9A227" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="58.5"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeDasharray="128 245"
            />
          </svg>

          {/* Untouched Original Zamra Gold Emblem Artwork */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/logo-emblem.png"
            alt=""
            width={emblemSize}
            height={emblemSize}
            loading="eager"
            decoding="sync"
            style={{
              width: emblemSize,
              height: emblemSize,
              filter: "drop-shadow(0 6px 20px rgba(201, 162, 39, 0.28))"
            }}
            className="zamra-loader-emblem object-contain"
          />
        </div>

        {/* 2. Kinetic Staggered "Z A M R A" Shimmer Wordmark */}
        <div
          aria-hidden="true"
          className={`font-display font-medium leading-none flex items-center justify-center ${
            isCompact
              ? "text-2xl sm:text-3xl gap-2 sm:gap-2.5"
              : "text-3xl sm:text-[2.6rem] gap-2.5 sm:gap-3.5"
          }`}
        >
          {ZAMRA_LETTERS.map((letter, idx) => (
            <span
              key={`${letter}-${idx}`}
              className="inline-block overflow-hidden py-1"
            >
              <span
                style={{ animationDelay: `${idx * 48}ms, 180ms` }}
                className="zamra-loader-letter"
              >
                {letter}
              </span>
            </span>
          ))}
        </div>

        {/* 3. Expanding Gold Hairline + INTERNATIONAL Sub-Wordmark */}
        <div
          aria-hidden="true"
          className="zamra-loader-rule my-3 h-[1px] w-28 sm:w-36 bg-gradient-to-r from-transparent via-zamra-gold/75 to-transparent"
        />

        <div className="zamra-loader-sub space-y-1.5">
          <div
            aria-hidden="true"
            className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.42em] pl-[0.42em] text-white/85"
          >
            International
          </div>

          {statusText ? (
            <p className="text-[11px] sm:text-xs text-zamra-gold-light/80 font-medium tracking-[0.06em]">
              {statusText}
            </p>
          ) : null}
        </div>

        {/* 4. Refined Gold Progress Filament */}
        <div
          aria-hidden="true"
          className={`mt-6 h-[1.5px] rounded-full bg-white/10 overflow-hidden relative ${
            isCompact ? "w-28" : "w-36 sm:w-44"
          }`}
        >
          {progressMode === "determinate" ? (
            <div className="zamra-loader-bar-determinate h-full w-full rounded-full bg-gradient-to-r from-[#B8860B] via-[#FFF2C2] to-[#C9A227]" />
          ) : (
            <div className="zamra-loader-bar-indeterminate h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#F4E29E] to-transparent" />
          )}
        </div>
      </div>

      <span className="sr-only">
        {statusText || "Loading Zamra International Convention & Exhibition Centre"}
      </span>
    </div>
  );
}
