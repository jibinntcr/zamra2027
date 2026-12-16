import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeroProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  actions?: ReactNode;
}

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  image,
  actions
}: PageHeroProps) {
  return (
    <section className="relative bg-zamra-obsidian text-zamra-ivory py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.18em] text-zamra-ivory/45"
          >
            <ol className="flex items-center gap-2.5">
              <li>
                <Link href="/" className="hover:text-zamra-gold transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-zamra-gold font-semibold" aria-current="page">
                {breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zamra-gold">
            <span className="w-7 h-px bg-zamra-gold" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.04] tracking-[-0.015em] text-zamra-ivory">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-zamra-ivory/75 max-w-xl leading-relaxed">
            {subtitle}
          </p>

          {actions ? (
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              {actions}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/11] rounded-[6px] overflow-hidden border border-white/15 bg-zamra-noir">
            <Image
              src={image}
              alt={breadcrumb}
              fill
              priority
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
