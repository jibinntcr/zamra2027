import Image from "next/image";
import Link from "next/link";

interface MarqueePillar {
  value: string;
  label: string;
  sub: string;
  image: string;
  href: string;
}

const MARQUEE_PILLARS: readonly MarqueePillar[] = [
  {
    value: "3,500",
    label: "Pillarless Auditorium",
    sub: "Seated • Up to 5,250 Floating*",
    image: "/img/celebrations/royal-gold-stage.webp",
    href: "/venue#main-hall"
  },
  {
    value: "~800",
    label: "Same-Level Banquet",
    sub: "Guests per Sitting • Zero Stairs",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    href: "/venue#dining-hall"
  },
  {
    value: "In-House",
    label: "Décor & Coordination",
    sub: "Custom Stages + Event Management",
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    href: "/events"
  },
  {
    value: "500+",
    label: "On-Site Parking",
    sub: "Paved Cars, Forecourt & Coaches",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    href: "/contact"
  },
  {
    value: "5,000+",
    label: "Exhibition & Expo Floor",
    sub: "Column-Free Stalls & Ground Loading*",
    image: "/img/webp/carousel-2.webp",
    href: "/venue#exhibition-hall"
  },
  {
    value: "Stage-Side",
    label: "AC Bridal & Green Rooms",
    sub: "Stage-Side AC Dressing & Safe Lockers",
    image: "/img/zamra-stages/ivory-gold-filigree-mandap.webp",
    href: "/rooms"
  },
  {
    value: "~150–250*",
    label: "The Mini Hall",
    sub: "Boutique Celebrations & Meetings",
    image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    href: "/venue#mini-hall"
  }
];

function BrassMarqueeOrnament() {
  return (
    <div
      aria-hidden="true"
      className="px-6 sm:px-9 lg:px-11 flex items-center gap-2.5 select-none shrink-0"
    >
      <span className="h-[1px] w-4 sm:w-6 bg-gradient-to-r from-transparent to-[#C9A227]/55" />
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-[#DFBD4B]/80"
        fill="none"
      >
        <path
          d="M12 2.5L15.2 8.8L21.5 12L15.2 15.2L12 21.5L8.8 15.2L2.5 12L8.8 8.8L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-4 sm:w-6 bg-gradient-to-l from-transparent to-[#C9A227]/55" />
    </div>
  );
}

function MarqueeSequence({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex items-center shrink-0"
    >
      {MARQUEE_PILLARS.map((item) => (
        <div key={item.label} className="flex items-center shrink-0">
          <Link
            href={item.href}
            tabIndex={ariaHidden ? -1 : undefined}
            className="group/item inline-flex items-center gap-3.5 sm:gap-4 py-1.5 px-2.5 rounded-2xl transition-all duration-300 hover:bg-white/[0.04]"
          >
            {/* Miniature Mughlai-Arch 4K Jewel Medallion */}
            <span className="relative w-11 h-14 sm:w-12 sm:h-[62px] rounded-t-full rounded-b-[10px] overflow-hidden bg-[#181510] ring-1 ring-[#E5C558]/45 group-hover/item:ring-[#F5DC84] shadow-[0_10px_24px_rgba(0,0,0,0.55)] shrink-0 transition-all duration-300 group-hover/item:-translate-y-0.5">
              <Image
                src={item.image}
                alt=""
                fill
                quality={85}
                sizes="96px"
                className="object-cover transition-transform duration-700 group-hover/item:scale-110"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
              <span className="pointer-events-none absolute inset-[2.5px] rounded-t-full rounded-b-[8px] border border-white/20" />
            </span>

            {/* Sculptural Editorial Metric & Caption */}
            <span className="block text-left">
              <span className="flex items-baseline gap-2">
                <span className="gold-text-gradient font-display italic text-[1.65rem] sm:text-[2.05rem] font-normal leading-none tracking-[-0.01em] pr-0.5">
                  {item.value}
                </span>
              </span>
              <span className="block text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white group-hover/item:text-[#F5DC84] transition-colors mt-1.5">
                {item.label}
              </span>
              <span className="block text-[11px] sm:text-xs text-white/60 mt-0.5">
                {item.sub}
              </span>
            </span>
          </Link>

          <BrassMarqueeOrnament />
        </div>
      ))}
    </div>
  );
}

export function SignatureMarqueeFrieze() {
  return (
    <section
      aria-label="Zamra Signature Venue Capacities & Highlights"
      className="zamra-marquee-wrapper relative bg-[#0E0D0A] zamra-jaali-pattern text-white border-y border-[#C9A227]/35 overflow-hidden select-none"
    >
      {/* Fine Inner Double-Brass Architectural Shimmer Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[3px] h-[1px] bg-gradient-to-r from-transparent via-[#E5C558]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[1px] bg-gradient-to-r from-transparent via-[#E5C558]/25 to-transparent"
      />

      {/* Soft Obsidian Velvet Edge Vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 lg:w-32 bg-gradient-to-r from-[#0E0D0A] via-[#0E0D0A]/80 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 lg:w-32 bg-gradient-to-l from-[#0E0D0A] via-[#0E0D0A]/80 to-transparent z-10"
      />

      {/* Unhurried Seamless Infinite Marquee Track (Pauses Smoothly on Hover / Focus) */}
      <div className="py-3.5 sm:py-4 lg:py-5 overflow-x-auto no-scrollbar">
        <div className="zamra-marquee-track">
          <MarqueeSequence />
          <MarqueeSequence ariaHidden />
        </div>
      </div>
    </section>
  );
}
