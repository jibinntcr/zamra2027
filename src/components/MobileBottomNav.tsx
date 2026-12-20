"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface FloatingTabItem {
  id: "home" | "gallery" | "enquire" | "spaces" | "events";
  ariaLabel: string;
  href: string;
  match: (pathname: string) => boolean;
}

const FLOATING_TABS: FloatingTabItem[] = [
  {
    id: "home",
    ariaLabel: "Home",
    href: "/",
    match: (p) => p === "/"
  },
  {
    id: "gallery",
    ariaLabel: "Event Gallery & Moments",
    href: "/gallery",
    match: (p) => p.startsWith("/gallery") || p.startsWith("/blog")
  },
  {
    id: "enquire",
    ariaLabel: "Direct Enquiry & Dates",
    href: "/contact#enquiry-form",
    match: (p) => p.startsWith("/contact")
  },
  {
    id: "spaces",
    ariaLabel: "Explore Halls & Spaces",
    href: "/venue",
    match: (p) => p.startsWith("/venue")
  },
  {
    id: "events",
    ariaLabel: "Zamra Events, Décor & Suites",
    href: "/events",
    match: (p) => p.startsWith("/events") || p.startsWith("/rooms")
  }
];

function FloatingTabIcon({
  id,
  active
}: {
  id: FloatingTabItem["id"];
  active: boolean;
}) {
  switch (id) {
    case "home":
      return active ? (
        <svg
          viewBox="0 0 24 24"
          className="w-[25px] h-[25px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10.55 2.82a2.25 2.25 0 0 1 2.9 0l6.3 5.4A2.75 2.75 0 0 1 20.75 10.3v7.95A2.75 2.75 0 0 1 18 21h-2.5A1.75 1.75 0 0 1 13.75 19.25v-3.5a1.75 1.75 0 1 0-3.5 0v3.5A1.75 1.75 0 0 1 8.5 21H6a2.75 2.75 0 0 1-2.75-2.75V10.3a2.75 2.75 0 0 1 1-2.08l6.3-5.4Z" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="w-[25px] h-[25px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10.7 3.35a2 2 0 0 1 2.6 0l6.15 5.28a2.4 2.4 0 0 1 .85 1.83v7.79A2.25 2.25 0 0 1 18.05 20.5h-2.3a1.5 1.5 0 0 1-1.5-1.5v-3.4a2.25 2.25 0 0 0-4.5 0V19a1.5 1.5 0 0 1-1.5 1.5h-2.3A2.25 2.25 0 0 1 3.7 18.25v-7.79c0-.7.31-1.37.85-1.83l6.15-5.28Z" />
        </svg>
      );

    case "gallery":
      return active ? (
        <svg
          viewBox="0 0 24 24"
          className="w-[24px] h-[24px]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="2.75"
            width="16"
            height="18.5"
            rx="5.75"
            fill="currentColor"
          />
          <path
            d="M10.15 9.15c0-.68.74-1.1 1.33-.76l4.05 2.35c.58.34.58 1.18 0 1.52l-4.05 2.35c-.59.34-1.33-.08-1.33-.76V9.15Z"
            fill="#F1F0EC"
            className="dark:fill-[#26231D]"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="w-[24px] h-[24px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4.5" y="3.25" width="15" height="17.5" rx="5.25" />
          <path d="M10.35 9.35c0-.54.59-.88 1.06-.6l3.7 2.15c.46.27.46.93 0 1.2l-3.7 2.15c-.47.28-1.06-.06-1.06-.6V9.35Z" />
        </svg>
      );

    case "enquire":
      return active ? (
        <svg
          viewBox="0 0 24 24"
          className="w-[24px] h-[24px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3.45 4.46c-1.08.35-1.26 1.8-.27 2.38l5.95 3.5 9.16-5.28a.65.65 0 0 1 .79.99l-7.24 7.77 1.98 6.26c.35 1.11 1.88 1.2 2.36.14l5.49-12.16c.56-1.24-.62-2.55-1.92-2.13L3.45 4.46Z" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="w-[24px] h-[24px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.2 4.8 3.9 9.75c-.92.28-1.01 1.54-.15 1.98l6.35 3.22 3.22 6.35c.44.86 1.7.77 1.98-.15L20.2 4.8Z" />
          <path d="m10.1 14.95 9.8-9.85" />
        </svg>
      );

    case "spaces":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-[24px] h-[24px]"
          fill="none"
          stroke="currentColor"
          strokeWidth={active ? "2.75" : "2.15"}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle
            cx="11"
            cy="11"
            r="6.85"
            fill={active ? "currentColor" : "none"}
            fillOpacity={active ? "0.14" : "0"}
          />
          <path d="m16.1 16.1 4.15 4.15" />
        </svg>
      );

    case "events":
    default:
      return (
        <span className="relative inline-flex items-center justify-center">
          <span
            className={`w-[32px] h-[32px] rounded-full bg-[#12100D] inline-flex items-center justify-center overflow-hidden shadow-[0_3px_8px_rgba(0,0,0,0.28),inset_0_1px_1px_rgba(255,255,255,0.22)] transition-all ${
              active
                ? "ring-[2.2px] ring-zamra-gold scale-[1.04]"
                : "ring-1 ring-black/15 dark:ring-white/20"
            }`}
          >
            <Image
              src="/img/logo.png"
              alt="Zamra Events & Services"
              width={96}
              height={58}
              className="w-[22px] h-auto object-contain"
            />
          </span>
          {/* Live Status Badge Dot (Matching Reference Screenshot 1:1) */}
          <span className="absolute -bottom-0.5 -right-0.5 w-[10px] h-[10px] rounded-full bg-[#F25268] ring-[2px] ring-white dark:ring-[#1B1916]" />
        </span>
      );
  }
}

export function MobileBottomNav() {
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/zadmin")) {
    return null;
  }

  return (
    <div
      className="md:hidden fixed inset-x-0 z-50 px-3.5 pointer-events-none select-none"
      style={{
        bottom: "max(0.75rem, calc(env(safe-area-inset-bottom) + 0.4rem))"
      }}
    >
      <nav
        aria-label="Mobile bottom navigation"
        className="pointer-events-auto max-w-[392px] mx-auto h-[62px] p-[6px] rounded-full bg-white/95 dark:bg-[#1B1916]/95 backdrop-blur-2xl backdrop-saturate-150 border border-black/[0.06] dark:border-white/[0.12] shadow-[0_12px_32px_-4px_rgba(17,16,14,0.20),0_3px_10px_-1px_rgba(17,16,14,0.09),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(0,0,0,0.03)] dark:shadow-[0_16px_36px_-4px_rgba(0,0,0,0.72),0_4px_12px_rgba(0,0,0,0.45),inset_0_1px_0.5px_rgba(255,255,255,0.16)]"
      >
        <ul className="grid grid-cols-5 items-center h-full w-full">
          {FLOATING_TABS.map((tab) => {
            const active = tab.match(pathname);
            return (
              <li key={tab.id} className="h-full">
                <Link
                  href={tab.href}
                  aria-label={tab.ariaLabel}
                  title={tab.ariaLabel}
                  aria-current={active ? "page" : undefined}
                  className={`relative h-full w-full rounded-full flex items-center justify-center transition-transform active:scale-90 ${
                    active
                      ? "text-[#11100E] dark:text-zamra-gold-light"
                      : "text-[#1C1B19] dark:text-white/75"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="zamra-3d-floating-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 430,
                        damping: 32
                      }}
                      className="absolute inset-0 rounded-full bg-[#F1F0EC] dark:bg-white/[0.12] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.9),0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.18)]"
                    />
                  ) : null}

                  <span className="relative z-10 inline-flex items-center justify-center">
                    <FloatingTabIcon id={tab.id} active={active} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
