import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeroProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
}

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  actions
}: PageHeroProps) {
  return (
    <section className="relative bg-[#11100E] zamra-jaali-pattern text-white pt-20 pb-8 sm:pt-40 sm:pb-24 border-b border-[#C9A227]/25 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0A08]/65 via-transparent to-[#11100E]/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="hidden md:flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/55 mb-7"
        >
          <Link href="/" className="hover:text-zamra-gold-light transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-zamra-gold-light">{breadcrumb}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-3 sm:space-y-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-[1px] w-5 sm:w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-[10px] sm:text-[11px] leading-snug text-zamra-gold-light">
                {eyebrow}
              </span>
            </div>
            <h1 className="font-display text-[1.85rem] sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              {title}
            </h1>
            <p className="text-xs sm:text-lg text-white/75 max-w-2xl leading-relaxed line-clamp-2 md:line-clamp-none">
              {subtitle}
            </p>
            {actions ? (
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2 [&>*]:justify-center">
                {actions}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <div className="relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
              {/* Offset Warm Brass Couture Contour */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 right-0 bottom-0 zamra-couture-leaf border border-[#C9A227]/45"
              />
              <div className="relative aspect-[16/9.5] sm:aspect-[16/10.8] zamra-couture-leaf overflow-hidden bg-[#11100E] ring-1 ring-[#C9A227]/30 shadow-glass">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1023px) 100vw, 2560px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:inline-flex absolute -top-2.5 -right-1 w-6 h-6 rounded-full bg-[#11100E] border border-[#C9A227]/55 text-[#E5C558] text-[10px] items-center justify-center shadow-md"
              >
                ✦
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
