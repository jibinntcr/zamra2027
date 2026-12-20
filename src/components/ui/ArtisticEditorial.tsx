import type { ReactNode } from "react";

/**
 * Engraved brass heritage seal inspired by Zamra International's golden crescent-arch emblem
 * and Mughlai porte-cochère geometry. Designed to sit organically at the overlap of editorial photo collages.
 */
export function ZamraHeritageMedallion({
  className = ""
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-24 h-24 lg:w-28 lg:h-28 ${className}`}
    >
      <div className="relative w-full h-full rounded-full bg-[#12110E]/95 backdrop-blur-md border border-[#DFBD4B]/55 shadow-[0_16px_38px_rgba(17,16,14,0.34)] flex items-center justify-center">
        {/* Rotating circular brass inscription */}
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full p-1.5 text-[#E8CA66] motion-safe:animate-[spin_46s_linear_infinite]"
        >
          <defs>
            <path
              id="zamra-seal-circle"
              d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <circle
            cx="60"
            cy="60"
            r="53"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="0.75"
          />
          <text
            fill="currentColor"
            fontSize="7.6"
            fontWeight="600"
            letterSpacing="2.45"
          >
            <textPath href="#zamra-seal-circle" startOffset="0%">
              ZAMRA INTERNATIONAL ✦ KOCHI ✦
            </textPath>
          </text>
        </svg>

        {/* Stationary inner architectural double-arch crest */}
        <div className="absolute inset-[27px] lg:inset-[31px] rounded-full border border-[#DFBD4B]/35 flex items-center justify-center bg-[#181612]">
          <svg
            viewBox="0 0 36 36"
            className="w-6 h-6 text-[#F2D675]"
            fill="none"
          >
            <path
              d="M8 27V17C8 11.477 12.477 7 18 7C23.523 7 28 11.477 28 17V27"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <path
              d="M12.5 27V17.5C12.5 14.462 14.962 12 18 12C21.038 12 23.5 14.462 23.5 17.5V27"
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeWidth="1"
            />
            <path
              d="M6 27H30"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18.5" r="1.6" fill="currentColor" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Hand-crafted architectural arch & diamond filigree divider for human editorial pacing between sections.
 */
export function BrassFiligreeDivider({
  className = ""
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 text-zamra-gold/75 select-none ${className}`}
    >
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A227]/65" />
      <svg viewBox="0 0 44 16" className="w-9 h-3.5 text-[#C9A227]" fill="none">
        <path
          d="M2 8H14M30 8H42"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <path
          d="M22 1.5L27.5 8L22 14.5L16.5 8L22 1.5Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="22" cy="8" r="1.6" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A227]/65" />
    </div>
  );
}

/**
 * Editorial plate caption beneath bespoke non-boxy photo compositions (like an architectural monograph).
 */
export function EditorialPlateCaption({
  plate,
  caption,
  align = "left"
}: {
  plate: string;
  caption: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <div
      className={`flex items-center gap-2.5 text-[11.5px] text-zamra-muted ${
        align === "right" ? "justify-end text-right" : ""
      }`}
    >
      <span className="font-display italic text-zamra-gold-deep font-medium shrink-0">
        {plate}
      </span>
      <span className="h-[1px] w-5 bg-zamra-gold/55 shrink-0" />
      <span className="italic leading-snug">{caption}</span>
    </div>
  );
}
