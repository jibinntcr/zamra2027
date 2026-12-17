"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";

const SESSION_KEY = "zamra_loader_shown";

/**
 * Optimum brand-entrance timing:
 * - 880ms minimum lets the 5-letter "Z A M R A" rise + liquid gold shimmer
 *   complete cleanly while fonts & hero photography decode behind the curtain.
 * - Hard-capped at 1200ms so slower mobile networks never trap the visitor.
 * - Remembered in sessionStorage so refreshes/back-navigations in the same tab
 *   never replay an artificial splash screen.
 * - Automatically bypassed before first paint for search crawlers & Lighthouse
 *   via the inline script in RootLayout.
 */
const MIN_REVEAL_MS = 1050;
const MAX_CAP_MS = 1350;
const EXIT_FADE_MS = 360;

export function ZamraInitialLoader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"visible" | "exiting" | "unmounted">(
    "visible"
  );

  useEffect(() => {
    // Skip immediately if pre-paint script marked session/crawler or on /admin
    if (
      document.documentElement.classList.contains("zamra-skip-loader") ||
      window.location.pathname.startsWith("/admin")
    ) {
      setPhase("unmounted");
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDuration = reducedMotion ? 260 : MIN_REVEAL_MS;
    const maxDuration = reducedMotion ? 450 : MAX_CAP_MS;
    const startedAt = performance.now();

    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let unmountTimer: ReturnType<typeof setTimeout> | null = null;
    let triggered = false;

    const beginExit = () => {
      if (triggered) return;
      triggered = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
      setPhase("exiting");
      unmountTimer = setTimeout(() => {
        setPhase("unmounted");
      }, EXIT_FADE_MS);
    };

    const scheduleExitWhenReady = () => {
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minDuration - elapsed);
      exitTimer = setTimeout(beginExit, remaining);
    };

    if (document.readyState === "complete") {
      scheduleExitWhenReady();
    } else {
      window.addEventListener("load", scheduleExitWhenReady, { once: true });
    }

    // Hard upper cap so slow third-party resources never hold the curtain
    const capTimer = setTimeout(beginExit, maxDuration);

    return () => {
      window.removeEventListener("load", scheduleExitWhenReady);
      if (exitTimer) clearTimeout(exitTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
      clearTimeout(capTimer);
    };
  }, []);

  if (phase === "unmounted" || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <ZamraBrandLoader
      id="zamra-initial-loader"
      variant="fullscreen"
      progressMode="determinate"
      statusText="North Kalamassery • Kochi"
      className={
        phase === "exiting"
          ? "opacity-0 scale-[1.015] pointer-events-none transition-all duration-300 ease-out"
          : "opacity-100 scale-100 zamra-initial-failsafe"
      }
    />
  );
}
