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
    <section className="relative bg-[#121212] text-white pt-32 sm:pt-36 pb-16 sm:pb-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-white/55"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-zamra-gold-light transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-zamra-gold-light font-medium" aria-current="page">
                {breadcrumb}
              </li>
            </ol>
          </nav>

          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
            {eyebrow}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-medium leading-[1.06] tracking-[-0.02em] text-white">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed">
            {subtitle}
          </p>

          {actions ? (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/15 bg-[#181817] shadow-glass">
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
