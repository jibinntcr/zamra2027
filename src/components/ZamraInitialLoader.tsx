"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";

/**
 * Timings tuned for both reloads and any navigation loading delay:
 * - Every initial load & page reload shows the Zamra Brand Loading Screen immediately
 *   at t=0ms (preventing any unstyled/unhydrated flash) for ~980ms–1450ms while
 *   fonts and hero imagery finish loading.
 * - Any client-side navigation that experiences a loading delay (>= 130ms) smoothly
 *   displays the Zamra Brand Loading Screen until the destination route commits
 *   (held at least 600ms once visible so the Z A M R A animation never flickers).
 */
const INITIAL_MIN_MS = 980;
const INITIAL_MAX_CAP_MS = 1450;
const EXIT_FADE_MS = 340;

const NAV_DELAY_THRESHOLD_MS = 130;
const NAV_MIN_VISIBLE_MS = 600;
const NAV_SAFETY_CAP_MS = 5000;

function getContextualStatusText(pathname: string): string {
  if (pathname.startsWith("/gallery")) {
    return "Curating Event Gallery • North Kalamassery";
  }
  if (pathname === "/blog") {
    return "Loading Editorial & Event Guides";
  }
  if (pathname.startsWith("/blog/")) {
    return "Preparing Editorial Story";
  }
  if (pathname.startsWith("/venue")) {
    return "Loading Halls & Capacities";
  }
  if (pathname.startsWith("/events")) {
    return "Loading Event Decoration & Management";
  }
  if (pathname.startsWith("/rooms")) {
    return "Loading Dressing & VIP Green Rooms";
  }
  if (pathname.startsWith("/contact")) {
    return "Opening Enquiries & Directions";
  }
  if (pathname.startsWith("/admin")) {
    return "Opening Zamra Website Manager";
  }
  return "North Kalamassery • Kochi";
}

function NavigationDelayWatcher({
  onRouteStart,
  onRouteSettled
}: {
  onRouteStart: (targetPathname: string) => void;
  onRouteSettled: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname || "/"}?${searchParams?.toString() || ""}`;
  const lastRouteKeyRef = useRef(routeKey);

  // Whenever Next.js commits a new route/query, notify parent to lift the loader
  useEffect(() => {
    if (lastRouteKeyRef.current !== routeKey) {
      lastRouteKeyRef.current = routeKey;
      onRouteSettled();
    }
  }, [routeKey, onRouteSettled]);

  // Intercept internal link clicks to detect client-side route transitions
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      if (
        anchor.target &&
        anchor.target !== "_self"
      ) {
        return;
      }
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;

        // /brand is a standalone HTML document navigation; browser reload handles it
        const currKey = `${window.location.pathname}?${window.location.search.replace(/^\?/, "")}`;
        const nextKey = `${nextUrl.pathname}?${nextUrl.search.replace(/^\?/, "")}`;
        if (currKey === nextKey) return;

        onRouteStart(nextUrl.pathname);
      } catch {
        // Ignore malformed hrefs
      }
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [onRouteStart]);

  return null;
}

export function ZamraInitialLoader() {
  const pathname = usePathname();

  // 1. Initial load & page reload curtain state
  const [initialPhase, setInitialPhase] = useState<
    "visible" | "exiting" | "unmounted"
  >("visible");

  // 2. Client-side navigation delay curtain state
  const [navPhase, setNavPhase] = useState<"hidden" | "visible" | "exiting">(
    "hidden"
  );
  const [navStatusText, setNavStatusText] = useState(
    "North Kalamassery • Kochi"
  );

  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navExitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyCapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navShownAtRef = useRef<number>(0);
  const navActiveRef = useRef<boolean>(false);

  // Handle every initial visit AND every browser page reload
  useEffect(() => {
    if (document.documentElement.classList.contains("zamra-skip-loader")) {
      setInitialPhase("unmounted");
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDuration = reducedMotion ? 260 : INITIAL_MIN_MS;
    const maxDuration = reducedMotion ? 480 : INITIAL_MAX_CAP_MS;
    const startedAt = performance.now();

    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let unmountTimer: ReturnType<typeof setTimeout> | null = null;
    let triggered = false;

    const beginExit = () => {
      if (triggered) return;
      triggered = true;
      setInitialPhase("exiting");
      unmountTimer = setTimeout(() => {
        setInitialPhase("unmounted");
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

    const capTimer = setTimeout(beginExit, maxDuration);

    return () => {
      window.removeEventListener("load", scheduleExitWhenReady);
      if (exitTimer) clearTimeout(exitTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
      clearTimeout(capTimer);
    };
  }, []);

  const clearNavTimers = useCallback(() => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (minHoldTimerRef.current) {
      clearTimeout(minHoldTimerRef.current);
      minHoldTimerRef.current = null;
    }
    if (navExitTimerRef.current) {
      clearTimeout(navExitTimerRef.current);
      navExitTimerRef.current = null;
    }
    if (safetyCapTimerRef.current) {
      clearTimeout(safetyCapTimerRef.current);
      safetyCapTimerRef.current = null;
    }
  }, []);

  const dismissNavLoader = useCallback(() => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (safetyCapTimerRef.current) {
      clearTimeout(safetyCapTimerRef.current);
      safetyCapTimerRef.current = null;
    }

    if (!navActiveRef.current) {
      setNavPhase("hidden");
      return;
    }

    const elapsed = performance.now() - navShownAtRef.current;
    const holdRemaining = Math.max(0, NAV_MIN_VISIBLE_MS - elapsed);

    if (minHoldTimerRef.current) clearTimeout(minHoldTimerRef.current);
    minHoldTimerRef.current = setTimeout(() => {
      navActiveRef.current = false;
      setNavPhase("exiting");
      navExitTimerRef.current = setTimeout(() => {
        setNavPhase("hidden");
      }, EXIT_FADE_MS);
    }, holdRemaining);
  }, []);

  const startNavDelayWatch = useCallback(
    (targetPathname: string) => {
      clearNavTimers();
      setNavStatusText(getContextualStatusText(targetPathname));

      // Only display the loading screen if the transition experiences a real delay
      delayTimerRef.current = setTimeout(() => {
        navActiveRef.current = true;
        navShownAtRef.current = performance.now();
        setNavPhase("visible");

        safetyCapTimerRef.current = setTimeout(() => {
          navActiveRef.current = false;
          setNavPhase("exiting");
          navExitTimerRef.current = setTimeout(() => {
            setNavPhase("hidden");
          }, EXIT_FADE_MS);
        }, NAV_SAFETY_CAP_MS);
      }, NAV_DELAY_THRESHOLD_MS);
    },
    [clearNavTimers]
  );

  useEffect(() => {
    return () => clearNavTimers();
  }, [clearNavTimers]);

  return (
    <>
      <Suspense fallback={null}>
        <NavigationDelayWatcher
          onRouteStart={startNavDelayWatch}
          onRouteSettled={dismissNavLoader}
        />
      </Suspense>

      {/* 1. Initial Load & Every Page Reload Brand Curtain */}
      {initialPhase !== "unmounted" ? (
        <ZamraBrandLoader
          id="zamra-initial-loader"
          variant="fullscreen"
          progressMode="determinate"
          statusText={getContextualStatusText(pathname || "/")}
          className={
            initialPhase === "exiting"
              ? "opacity-0 scale-[1.015] pointer-events-none transition-all duration-300 ease-out"
              : "opacity-100 scale-100 zamra-initial-failsafe"
          }
        />
      ) : null}

      {/* 2. Route Navigation & Delay Brand Curtain */}
      {initialPhase === "unmounted" && navPhase !== "hidden" ? (
        <ZamraBrandLoader
          id="zamra-nav-delay-loader"
          variant="fullscreen"
          progressMode="indeterminate"
          statusText={navStatusText}
          className={
            navPhase === "exiting"
              ? "opacity-0 scale-[1.015] pointer-events-none transition-all duration-300 ease-out"
              : "opacity-100 scale-100 transition-opacity duration-200 ease-out"
          }
        />
      ) : null}
    </>
  );
}
