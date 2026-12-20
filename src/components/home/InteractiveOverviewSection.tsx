"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Check,
  ShieldCheck,
  Sparkles,
  type LucideIcon
} from "lucide-react";

interface OverviewPillar {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  points: readonly string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
}

const OVERVIEW_PILLARS: readonly OverviewPillar[] = [
  {
    id: "campus",
    tab: "Single-Level Campus",
    eyebrow: "GS Park, Kinfra • Kalamassery, Kochi",
    title: "Four interconnected spaces on one step-free floor.",
    description:
      "Connect our 3,500-seat pillarless air-conditioned auditorium directly to the 800-seat banquet dining hall, exhibition floor, and The Mini Hall—so elders, wedding guests, and delegates never climb a single stair.",
    metricValue: "100% Step-Free",
    metricLabel: "Auditorium • Dining • Expo • 500+ Parking",
    points: [
      "Up to 3,500 seated (5,250 floating*) in the pillarless Main Hall",
      "Same-level air-conditioned dining for ~800 guests per sitting",
      "Paved on-site parking for 500+ cars & wide coach bays"
    ],
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    imageAlt:
      "Champagne ivory Mughlai arches, crystal chandeliers, and step-free central promenade inside Zamra International, Kalamassery, Kochi",
    ctaLabel: "Explore All Four Spaces",
    ctaHref: "/venue",
    icon: Building2
  },
  {
    id: "decor",
    tab: "Stage Decoration",
    eyebrow: "In-House Stage & Space Styling",
    title: "Bespoke stage architecture tailored to your theme.",
    description:
      "Ask Zamra’s in-house décor team to craft custom wedding stages, Mughlai arches, crystal chandelier canopies, and floral backdrops across the Main Convention Hall or The Mini Hall.",
    metricValue: "Custom Styling",
    metricLabel: "Stages • Chandeliers • Floral Themes",
    points: [
      "Custom wedding, nikah, and reception stage styling in your colours",
      "High-clearance acoustic ceiling built for grand chandelier rigging",
      "Option to use Zamra’s décor team or bring your own decorator"
    ],
    image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    imageAlt:
      "Sculptural gold and ivory wave stage beneath twin crystal chandeliers inside Zamra International, Kochi",
    ctaLabel: "Explore Event Decoration",
    ctaHref: "/events#engagement-modes",
    icon: Sparkles
  },
  {
    id: "management",
    tab: "Event Management",
    eyebrow: "Planning & Day-Of Coordination",
    title: "Calm end-to-end planning and guest-flow coordination.",
    description:
      "From initial hall layout planning to on-the-day scheduling, stage readiness, and dining transitions, our Kalamassery team keeps large celebrations, conferences, and expos effortless.",
    metricValue: "In-House Team",
    metricLabel: "Weddings • Summits • Trade Exhibitions",
    points: [
      "Dedicated layout planning and event-day schedule coordination",
      "Seamless ceremony-to-banquet guest transitions on one floor",
      "Full generator power backup and twin HD LED stage projection"
    ],
    image: "/img/webp/carousel-2.webp",
    imageAlt:
      "Coordinated hall seating, central promenade, and dual LED projection walls at Zamra International",
    ctaLabel: "View Event Services",
    ctaHref: "/events",
    icon: CalendarCheck
  },
  {
    id: "suites",
    tab: "Bridal & VIP Suites",
    eyebrow: "Event-Day Backstage Hospitality",
    title: "Private air-conditioned dressing and VIP green rooms.",
    description:
      "Steps away from the main stage, private air-conditioned dressing suites and VIP speaker green rooms with built-in safe lockers give brides, grooms, and keynote dignitaries a calm space to prepare.",
    metricValue: "Stage-Side AC",
    metricLabel: "Built-In Safe Lockers • Direct Stage Access",
    points: [
      "Air-conditioned bridal & groom dressing rooms beside the stage",
      "Built-in lockable storage for jewellery and event-day valuables",
      "Quiet backstage green rooms for keynote speakers & performers"
    ],
    image: "/img/zamra-stages/ivory-gold-filigree-mandap.webp",
    imageAlt:
      "Intricate ivory and gold filigree ceremonial stage with backstage access at Zamra International",
    ctaLabel: "Explore Dressing & Green Rooms",
    ctaHref: "/rooms",
    icon: ShieldCheck
  }
] as const;

type ParticleKind = "petal" | "star" | "gem";

interface CelebrationParticle {
  kind: ParticleKind;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  size: number;
  width: number;
  colorIdx: number;
  alpha: number;
  phase: number;
}

// Pure, gleaming 24K Celebration Gold, Sunlit Champagne & Warm Marigold Gold (rich jewel tones, zero muddy discs)
const LIGHT_PALETTE = [
  "206, 158, 24", // Signature Zamra 24K Gold
  "224, 168, 28", // Warm Celebration Marigold Gold
  "190, 138, 16", // Burnished Royal Gold
  "234, 184, 48", // Sunlit Champagne Gold
  "176, 122, 14" // Deep Heritage Gold
];

const DARK_PALETTE = [
  "248, 216, 114", // Radiant Chandelier Gold
  "230, 186, 62", // 24K Zamra Gold
  "255, 232, 152", // Champagne Starlight
  "220, 158, 38", // Warm Lantern Amber
  "240, 198, 86" // Luminous Brass
];

export function InteractiveOverviewSection() {
  const [activeId, setActiveId] = useState<string>(OVERVIEW_PILLARS[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    active: boolean;
    pulseX: number;
    pulseY: number;
    pulseRadius: number;
    pulseStrength: number;
  }>({
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false,
    pulseX: 0,
    pulseY: 0,
    pulseRadius: 0,
    pulseStrength: 0
  });

  const activePillar =
    OVERVIEW_PILLARS.find((p) => p.id === activeId) ?? OVERVIEW_PILLARS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: CelebrationParticle[] = [];
    let rafId = 0;
    let isVisible = true;
    let tick = 0;

    function drawFourPointStar(c: CanvasRenderingContext2D, outerR: number) {
      const innerR = outerR * 0.24;
      c.beginPath();
      c.moveTo(0, -outerR);
      c.quadraticCurveTo(innerR * 0.4, -innerR * 0.4, outerR, 0);
      c.quadraticCurveTo(innerR * 0.4, innerR * 0.4, 0, outerR);
      c.quadraticCurveTo(-innerR * 0.4, innerR * 0.4, -outerR, 0);
      c.quadraticCurveTo(-innerR * 0.4, -innerR * 0.4, 0, -outerR);
      c.closePath();
    }

    function drawGoldPetal(
      c: CanvasRenderingContext2D,
      len: number,
      w: number
    ) {
      const halfL = len * 0.5;
      c.beginPath();
      c.moveTo(-halfL, 0);
      c.quadraticCurveTo(0, -w, halfL, 0);
      c.quadraticCurveTo(0, w, -halfL, 0);
      c.closePath();
    }

    function buildParticles() {
      const rect = section!.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 1024 ? 66 : 58;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const next: CelebrationParticle[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hx = (c + 0.5) * spacing + (Math.random() - 0.5) * 30;
          const hy = (r + 0.5) * spacing + (Math.random() - 0.5) * 30;

          // Keep the core headline + subtitle reading box 100% clean so zero particles cross letters
          const nx = hx / width - 0.5;
          const ny = hy / height - 0.22;
          const inHeadlineCore = Math.abs(nx) < 0.28 && Math.abs(ny) < 0.15;
          if (inHeadlineCore) continue;

          const baseAngle =
            Math.atan2(ny, nx) + Math.PI * 0.5 + (Math.random() - 0.5) * 0.4;

          const roll = Math.random();
          const kind: ParticleKind =
            roll < 0.56 ? "petal" : roll < 0.82 ? "star" : "gem";

          const size =
            kind === "petal"
              ? 8.2 + Math.random() * 5.2
              : kind === "star"
              ? 5.0 + Math.random() * 3.2
              : 2.2 + Math.random() * 1.4;

          next.push({
            kind,
            homeX: hx,
            homeY: hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            angle: baseAngle,
            spin: (Math.random() - 0.5) * 0.007,
            size,
            width: 2.1 + Math.random() * 1.25,
            colorIdx: Math.floor(Math.random() * LIGHT_PALETTE.length),
            // Solid, jewel-like low-transparency opacity (0.85 to 1.0)
            alpha: 0.85 + Math.random() * 0.15,
            phase: Math.random() * Math.PI * 2
          });
        }
      }
      particles = next;
    }

    function renderFrame() {
      ctx!.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const ptr = pointerRef.current;
      tick += 0.016;

      if (ptr.pulseStrength > 0.01) {
        ptr.pulseRadius += 10;
        ptr.pulseStrength *= 0.93;
      } else {
        ptr.pulseStrength = 0;
      }

      // Warm chandelier spotlight aura following cursor
      if (ptr.active && !reducedMotion) {
        const grad = ctx!.createRadialGradient(
          ptr.x,
          ptr.y,
          0,
          ptr.x,
          ptr.y,
          230
        );
        grad.addColorStop(
          0,
          isDark ? "rgba(245, 212, 110, 0.16)" : "rgba(201, 162, 39, 0.16)"
        );
        grad.addColorStop(
          0.5,
          isDark ? "rgba(201, 162, 39, 0.06)" : "rgba(201, 162, 39, 0.06)"
        );
        grad.addColorStop(1, "rgba(201, 162, 39, 0)");
        ctx!.fillStyle = grad;
        ctx!.fillRect(ptr.x - 230, ptr.y - 230, 460, 460);
      }

      const interactionRadius = 215;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let cursorProximity = 0;

        if (!reducedMotion) {
          // Graceful floating celebration breeze around home anchor
          const ambientX =
            p.homeX + Math.cos(tick * 0.8 + p.phase) * 7.5;
          const ambientY =
            p.homeY + Math.sin(tick * 0.68 + p.phase * 1.25) * 7.5;

          let ax = (ambientX - p.x) * 0.042;
          let ay = (ambientY - p.y) * 0.042;

          // Interactive cursor dance: zero-gravity repulsion + celebratory orbital swirl
          if (ptr.active) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.1 && dist < interactionRadius) {
              const falloff = 1 - dist / interactionRadius;
              cursorProximity = falloff;
              const force = falloff * falloff * 2.75;
              const ux = dx / dist;
              const uy = dy / dist;
              ax += ux * force - uy * force * 0.38 + ptr.vx * falloff * 0.065;
              ay += uy * force + ux * force * 0.38 + ptr.vy * falloff * 0.065;
            }
          }

          // Celebratory golden ripple ring on click / tab change
          if (ptr.pulseStrength > 0.01) {
            const pdx = p.x - ptr.pulseX;
            const pdy = p.y - ptr.pulseY;
            const pdist = Math.hypot(pdx, pdy);
            const ringDelta = Math.abs(pdist - ptr.pulseRadius);
            if (pdist > 0.1 && ringDelta < 54) {
              const ringForce =
                (1 - ringDelta / 54) * ptr.pulseStrength * 3.8;
              ax += (pdx / pdist) * ringForce;
              ay += (pdy / pdist) * ringForce;
              cursorProximity = Math.max(
                cursorProximity,
                (1 - ringDelta / 54) * ptr.pulseStrength
              );
            }
          }

          p.vx = (p.vx + ax) * 0.86;
          p.vy = (p.vy + ay) * 0.86;
          p.x += p.vx;
          p.y += p.vy;

          const speed = Math.hypot(p.vx, p.vy);
          if (p.kind === "petal" && speed > 0.2) {
            const targetAngle = Math.atan2(p.vy, p.vx);
            let diff = targetAngle - p.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            p.angle += diff * 0.18;
          } else {
            p.angle += p.spin;
          }
        }

        const rgb = palette[p.colorIdx];
        const twinkle = 0.9 + 0.1 * Math.sin(tick * 2.1 + p.phase);
        const drawAlpha = Math.min(
          1,
          p.alpha * twinkle + cursorProximity * 0.22
        );
        const scale = 1 + cursorProximity * 0.28;

        ctx!.save();
        ctx!.translate(p.x, p.y);

        if (p.kind === "star") {
          // Razor-crisp curved 4-point celebration sparkle star (✦) with central champagne gleam
          ctx!.rotate(p.angle * 0.45);
          const r = p.size * scale;
          drawFourPointStar(ctx!, r);
          ctx!.fillStyle = `rgba(${rgb}, ${drawAlpha.toFixed(3)})`;
          ctx!.fill();

          ctx!.fillStyle = `rgba(255, 248, 214, ${(drawAlpha * 0.85).toFixed(
            3
          )})`;
          ctx!.beginPath();
          ctx!.arc(0, 0, Math.max(0.8, r * 0.18), 0, Math.PI * 2);
          ctx!.fill();
        } else if (p.kind === "petal") {
          // Sculpted flowing 24K gold-leaf petal with warm specular highlight
          ctx!.rotate(p.angle);
          const len = p.size * scale;
          const w = p.width * scale;
          drawGoldPetal(ctx!, len, w);
          ctx!.fillStyle = `rgba(${rgb}, ${drawAlpha.toFixed(3)})`;
          ctx!.fill();

          ctx!.strokeStyle = `rgba(255, 247, 210, ${(drawAlpha * 0.7).toFixed(
            3
          )})`;
          ctx!.lineWidth = 0.75;
          ctx!.beginPath();
          ctx!.moveTo(-len * 0.25, 0);
          ctx!.lineTo(len * 0.25, 0);
          ctx!.stroke();
        } else {
          // Crisp solid 24K gold micro-pearl drop (no muddy outer disc)
          const r = p.size * scale;
          ctx!.fillStyle = `rgba(${rgb}, ${drawAlpha.toFixed(3)})`;
          ctx!.beginPath();
          ctx!.arc(0, 0, r, 0, Math.PI * 2);
          ctx!.fill();

          ctx!.fillStyle = `rgba(255, 250, 224, ${(drawAlpha * 0.75).toFixed(
            3
          )})`;
          ctx!.beginPath();
          ctx!.arc(-r * 0.28, -r * 0.28, r * 0.34, 0, Math.PI * 2);
          ctx!.fill();
        }

        ctx!.restore();
      }

      ptr.vx *= 0.85;
      ptr.vy *= 0.85;

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    buildParticles();
    renderFrame();

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildParticles();
        if (reducedMotion) renderFrame();
      }, 120);
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nowVisible = Boolean(entry?.isIntersecting);
        if (nowVisible && !isVisible && !reducedMotion) {
          isVisible = true;
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(renderFrame);
        } else {
          isVisible = nowVisible;
          if (!nowVisible) cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  function handlePointerMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const ptr = pointerRef.current;
    if (ptr.active) {
      ptr.vx = nx - ptr.x;
      ptr.vy = ny - ptr.y;
    }
    ptr.x = nx;
    ptr.y = ny;
    ptr.active = true;
  }

  function handlePointerLeave() {
    pointerRef.current.active = false;
  }

  function handleSectionClick(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ptr = pointerRef.current;
    ptr.pulseX = e.clientX - rect.left;
    ptr.pulseY = e.clientY - rect.top;
    ptr.pulseRadius = 12;
    ptr.pulseStrength = 1;
  }

  function triggerPulseAtElement(el: HTMLElement | null) {
    const secRect = sectionRef.current?.getBoundingClientRect();
    const elRect = el?.getBoundingClientRect();
    if (!secRect || !elRect) return;
    const ptr = pointerRef.current;
    ptr.pulseX = elRect.left + elRect.width * 0.5 - secRect.left;
    ptr.pulseY = elRect.top + elRect.height * 0.5 - secRect.top;
    ptr.pulseRadius = 18;
    ptr.pulseStrength = 0.9;
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={handleSectionClick}
      aria-labelledby="zamra-overview-heading"
      className="relative py-28 lg:py-36 bg-zamra-bg border-b border-zamra-border overflow-hidden select-none"
    >
      {/* 1. Interactive Celebration Gold-Leaf, Diamond Star & Chandelier Pearl Particle Field */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 space-y-12 lg:space-y-14 select-text">
        {/* 2. Clean Centered Minimalist Editorial Header (Inspired by antigravity.google) */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zamra-surface/85 backdrop-blur-md border border-[#C9A227]/35 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-zamra-gold animate-pulse" />
            <span className="zamra-eyebrow text-[10.5px] text-zamra-gold-deep">
              Overview &bull; Kalamassery, Kochi
            </span>
          </div>

          <h2
            id="zamra-overview-heading"
            className="font-display text-4xl lg:text-[3.85rem] font-medium leading-[1.06] tracking-[-0.025em] text-zamra-text"
          >
            Grand architectural scale,{" "}
            <span className="block italic font-normal text-zamra-gold-deep mt-1">
              effortless single-level flow.
            </span>
          </h2>

          <p className="text-base lg:text-[17.5px] text-zamra-muted leading-[1.8] max-w-2xl mx-auto">
            Set at GS Park, Kinfra in Kalamassery, Kochi, Zamra International
            brings a 3,500-seat pillarless auditorium, an 800-seat banquet
            dining hall, custom in-house stage décor, and calm event
            coordination onto one step-free ground floor.
          </p>

          {/* Clean Dual Pill CTAs */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/venue"
              className="group inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full bg-[#12110E] hover:bg-[#1E1C17] text-white border border-[#12110E] shadow-[0_12px_28px_-8px_rgba(17,16,14,0.35)] text-xs font-semibold uppercase tracking-[0.16em] transition-all hover:-translate-y-0.5"
            >
              <span>Explore The Venue</span>
              <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-light transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-surface/85 hover:bg-zamra-surface backdrop-blur-md border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs font-semibold uppercase tracking-[0.16em] shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span>Book a Venue Tour</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
            </Link>
          </div>
        </div>

        {/* 3. Interactive 4-Pillar Floating Glass Capsule Switcher */}
        <div className="flex flex-col items-center space-y-7">
          <div
            role="tablist"
            aria-label="Explore Zamra International overview pillars"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-zamra-surface/85 dark:bg-[#171512]/90 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-[0_14px_34px_-10px_rgba(17,16,14,0.12),inset_0_1px_0.5px_rgba(255,255,255,0.8)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.45)]"
          >
            {OVERVIEW_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillar.id;
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={(e) => {
                    setActiveId(pillar.id);
                    triggerPulseAtElement(e.currentTarget);
                  }}
                  className={`relative px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.04em] transition-colors flex items-center gap-2 ${
                    isActive
                      ? "text-white dark:text-[#11100E]"
                      : "text-zamra-muted hover:text-zamra-text"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="zamra-antigravity-pillar-pill"
                      transition={{
                        type: "spring",
                        stiffness: 430,
                        damping: 32
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-[#12110E] dark:bg-zamra-gold shadow-[0_6px_16px_rgba(17,16,14,0.25)]"
                    />
                  ) : null}
                  <Icon
                    className={`w-3.5 h-3.5 relative z-10 ${
                      isActive
                        ? "text-zamra-gold-light dark:text-[#11100E]"
                        : "text-zamra-gold-deep"
                    }`}
                  />
                  <span className="relative z-10">{pillar.tab}</span>
                </button>
              );
            })}
          </div>

          {/* 4. Weightless Frosted-Glass Showcase Window (Zero Overlapping Sticker Clutter) */}
          <div className="w-full rounded-[32px] bg-zamra-surface/85 dark:bg-[#161411]/88 backdrop-blur-2xl border border-black/[0.07] dark:border-white/[0.1] p-3.5 lg:p-5 shadow-[0_32px_80px_-22px_rgba(17,16,14,0.16)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
              >
                {/* Clean Unobstructed 4K Photograph Window */}
                <div className="lg:col-span-7">
                  <div className="group relative aspect-[16/10.5] rounded-[22px] overflow-hidden bg-[#12110E] ring-1 ring-black/[0.06] dark:ring-white/[0.1]">
                    <Image
                      src={activePillar.image}
                      alt={activePillar.imageAlt}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 92vw, 56vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    {/* Single Minimalist Floating Glass Metric Pill */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#11100E]/80 backdrop-blur-md border border-white/15 text-white shadow-lg">
                        <span className="font-display italic text-base text-zamra-gold-light leading-none">
                          {activePillar.metricValue}
                        </span>
                        <span className="w-[1px] h-3 bg-white/20" />
                        <span className="text-[11px] text-white/85 font-medium">
                          {activePillar.metricLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Crisp, Uncluttered Details & Direct Link */}
                <div className="lg:col-span-5 px-2 lg:px-0 lg:pr-4 py-2 space-y-5">
                  <div className="space-y-2.5">
                    <span className="zamra-eyebrow text-[10.5px] text-zamra-gold-deep block">
                      {activePillar.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl lg:text-[2.1rem] font-medium leading-[1.14] tracking-[-0.02em] text-zamra-text">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm lg:text-[15px] text-zamra-muted leading-[1.75]">
                      {activePillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-zamra-border/80 text-[13.5px] text-zamra-text">
                    {activePillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex items-center gap-4">
                    <Link
                      href={activePillar.ctaHref}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-subtle hover:bg-[#12110E] border border-zamra-border hover:border-[#12110E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.14em] transition-all"
                    >
                      <span>{activePillar.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
