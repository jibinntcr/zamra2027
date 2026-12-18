"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface TabItem {
  id: string;
  label: string;
  href: string;
  isCenterAction?: boolean;
  match: (pathname: string) => boolean;
}

const MOBILE_TABS: TabItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    match: (p) => p === "/"
  },
  {
    id: "spaces",
    label: "Spaces",
    href: "/venue",
    match: (p) => p.startsWith("/venue") || p.startsWith("/rooms")
  },
  {
    id: "enquire",
    label: "Enquire",
    href: "/contact#enquiry-form",
    isCenterAction: true,
    match: (p) => p.startsWith("/contact")
  },
  {
    id: "events",
    label: "Events",
    href: "/events",
    match: (p) => p.startsWith("/events")
  },
  {
    id: "gallery",
    label: "Gallery",
    href: "/gallery",
    match: (p) => p.startsWith("/gallery") || p.startsWith("/blog")
  }
];

function TabIcon({ id, active }: { id: string; active: boolean }) {
  switch (id) {
    case "home":
      return active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor" aria-hidden="true">
          <path d="M11.47 2.47a.75.75 0 0 1 1.06 0l8.25 8.25a.75.75 0 0 1-.53 1.28H19v7.75A1.75 1.75 0 0 1 17.25 21.5h-3.5a.75.75 0 0 1-.75-.75v-4.5a1 1 0 0 0-1-1h-0a1 1 0 0 0-1 1v4.5a.75.75 0 0 1-.75.75h-3.5A1.75 1.75 0 0 1 5 19.75V12H3.75a.75.75 0 0 1-.53-1.28l8.25-8.25Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5.5 9.5V20a1 1 0 0 0 1 1h3.75v-5.25a1.75 1.75 0 0 1 3.5 0V21h3.75a1 1 0 0 0 1-1V9.5" />
        </svg>
      );

    case "spaces":
      return active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.95" />
          <path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.8 8.2 13.6 13.6 8.2 15.8 10.4 10.4 15.8 8.2" />
        </svg>
      );

    case "enquire":
      return (
        <span
          className={`w-[28px] h-[28px] rounded-[8px] inline-flex items-center justify-center transition-all ${
            active
              ? "bg-zamra-gold text-[#11100E] shadow-[0_2px_12px_rgba(201,162,39,0.45)]"
              : "border-[1.85px] border-current bg-zamra-gold/10 text-zamra-gold-deep dark:text-zamra-gold-light"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5.5v13M5.5 12h13" />
          </svg>
        </span>
      );

    case "events":
      return active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor" aria-hidden="true">
          <path d="M12 2.25a.75.75 0 0 1 .69.46l2.12 5.02 5.02 2.12a.75.75 0 0 1 0 1.38l-5.02 2.12-2.12 5.02a.75.75 0 0 1-1.38 0l-2.12-5.02-5.02-2.12a.75.75 0 0 1 0-1.38l5.02-2.12 2.12-5.02A.75.75 0 0 1 12 2.25Z" />
          <path d="M19 15.5a.5.5 0 0 1 .46.3l.74 1.74 1.74.74a.5.5 0 0 1 0 .92l-1.74.74-.74 1.74a.5.5 0 0 1-.92 0l-.74-1.74-1.74-.74a.5.5 0 0 1 0-.92l1.74-.74.74-1.74a.5.5 0 0 1 .46-.3Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3 2.1 5.1L19.2 10l-5.1 2.1L12 17.2l-2.1-5.1L4.8 10l5.1-1.9L12 3Z" />
          <path d="m19 16 .8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7Z" />
        </svg>
      );

    case "gallery":
    default:
      return active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="currentColor" />
          <path d="M3 8.5h18" stroke="var(--zamra-surface)" strokeWidth="1.6" />
          <path d="m8.5 3 2.2 5.5M14.5 3l2.2 5.5" stroke="var(--zamra-surface)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="m10.4 11.6 4.6 2.65a.45.45 0 0 1 0 .78l-4.6 2.65a.45.45 0 0 1-.68-.39V12a.45.45 0 0 1 .68-.4Z" fill="var(--zamra-surface)" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="4.5" />
          <path d="M3.5 8.5h17" />
          <path d="m8.5 3.5 2 5M14.5 3.5l2 5" />
          <polygon points="10.2 11.8 15 14.5 10.2 17.2 10.2 11.8" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function MobileBottomNav() {
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 dark:bg-[#11100E]/95 backdrop-blur-2xl border-t border-black/[0.08] dark:border-white/[0.1] shadow-[0_-8px_28px_rgba(0,0,0,0.08)] select-none"
      style={{
        paddingBottom: "max(0.35rem, env(safe-area-inset-bottom))"
      }}
    >
      <ul className="grid grid-cols-5 items-center h-[56px] max-w-md mx-auto px-1">
        {MOBILE_TABS.map((tab) => {
          const active = tab.match(pathname);
          return (
            <li key={tab.id} className="h-full">
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`relative h-full w-full flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                  active
                    ? "text-[#11100E] dark:text-zamra-gold-light"
                    : "text-[#6E6A63] dark:text-white/60 hover:text-[#11100E] dark:hover:text-white"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="zamra-mobile-tab-line"
                    className="absolute top-0 w-7 h-[2px] rounded-full bg-zamra-gold"
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  />
                ) : null}

                <TabIcon id={tab.id} active={active} />

                <span
                  className={`text-[10px] leading-none tracking-[0.02em] ${
                    active ? "font-bold text-[#11100E] dark:text-zamra-gold-light" : "font-medium"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
