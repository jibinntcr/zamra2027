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
    <section className="relative bg-zamra-obsidian text-zamra-ivory py-20 sm:py-24 overflow-hidden border-b border-zamra-gold/25">
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zamra-obsidian via-zamra-obsidian/85 to-zamra-obsidian/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(212,175,54,0.14),transparent_55%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.14em] text-zamra-ivory/60">
          <ol className="flex items-center gap-2">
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

        <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold">
          <span className="w-7 h-[1.5px] bg-zamra-gold" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.07] max-w-4xl text-zamra-ivory">
          {title}
        </h1>

        <p className="text-base sm:text-lg text-zamra-ivory/80 max-w-2xl leading-relaxed">
          {subtitle}
        </p>

        {actions ? <div className="pt-2 flex flex-wrap gap-3.5">{actions}</div> : null}
      </div>
    </section>
  );
}
