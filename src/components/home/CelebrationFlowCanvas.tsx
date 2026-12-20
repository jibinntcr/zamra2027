"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParticleKind = "petal" | "star" | "gem";

interface CascadingParticle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  fallSpeed: number;
  swayAmp: number;
  swayFreq: number;
  angle: number;
  spin: number;
  size: number;
  width: number;
  colorIdx: number;
  alpha: number;
  phase: number;
}

// Vivid, low-transparency 24K Celebration Gold, Marigold Amber & Royal Brass palettes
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

export function emitCelebrationPulse(clientX: number, clientY: number, strength = 0.85) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("zamra:celebration-pulse", {
      detail: { clientX, clientY, strength }
    })
  );
}

/**
 * Continuous top-to-bottom celebratory golden particle cascade (24K gold-leaf petals,
 * 4-point diamond stars ✦, and champagne pearls) spanning seamlessly across Overview
 * and Our Four Spaces with cursor swirl, chandelier spotlight, and ripple bursts.
 */
export function CelebrationFlowCanvas({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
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

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: CascadingParticle[] = [];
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

    function createParticle(px: number, py: number): CascadingParticle {
      const roll = Math.random();
      const kind: ParticleKind =
        roll < 0.54 ? "petal" : roll < 0.82 ? "star" : "gem";

      const size =
        kind === "petal"
          ? 8.2 + Math.random() * 5.4
          : kind === "star"
          ? 4.8 + Math.random() * 3.2
          : 2.1 + Math.random() * 1.4;

      return {
        kind,
        x: px,
        y: py,
        vx: 0,
        vy: 0,
        // Gentle celebratory cascade from above to below
        fallSpeed: 0.28 + Math.random() * 0.42,
        swayAmp: 0.22 + Math.random() * 0.36,
        swayFreq: 0.55 + Math.random() * 0.55,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.014,
        size,
        width: 2.1 + Math.random() * 1.3,
        colorIdx: Math.floor(Math.random() * LIGHT_PALETTE.length),
        alpha: 0.84 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2
      };
    }

    function buildParticles() {
      const rect = wrapper!.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Balanced luxury density across the full two-chapter vertical span
      const spacing = width < 1024 ? 76 : 68;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const next: CascadingParticle[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = (c + 0.5) * spacing + (Math.random() - 0.5) * 42;
          const py = (r + 0.5) * spacing + (Math.random() - 0.5) * 42;
          next.push(createParticle(px, py));
        }
      }
      particles = next;
    }

    // Soft readability calm-zones so falling particles gently fade when passing directly behind main headlines
    function textClearanceFactor(px: number, py: number): number {
      const nx = px / width;
      const ny = py / height;

      // Zone 1: Centered Overview headline & 2-line intro (~top 7% to 22% of combined 2-section wrapper)
      if (nx > 0.23 && nx < 0.77 && ny > 0.055 && ny < 0.215) {
        const dx = Math.abs(nx - 0.5) / 0.27;
        const dy = Math.abs(ny - 0.135) / 0.08;
        const edge = Math.max(dx, dy);
        return Math.min(1, Math.max(0.08, (edge - 0.55) / 0.45));
      }

      // Zone 2: "Spaces shaped around your occasion" left heading (~52% to 62% of combined wrapper)
      if (nx > 0.04 && nx < 0.52 && ny > 0.51 && ny < 0.61) {
        return 0.22;
      }

      return 1;
    }

    function renderFrame() {
      ctx!.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const ptr = pointerRef.current;
      tick += 0.016;

      if (ptr.pulseStrength > 0.01) {
        ptr.pulseRadius += 10.5;
        ptr.pulseStrength *= 0.935;
      } else {
        ptr.pulseStrength = 0;
      }

      // Warm chandelier spotlight aura following cursor across both chapters
      if (ptr.active && !reducedMotion) {
        const grad = ctx!.createRadialGradient(
          ptr.x,
          ptr.y,
          0,
          ptr.x,
          ptr.y,
          240
        );
        grad.addColorStop(
          0,
          isDark ? "rgba(245, 212, 110, 0.15)" : "rgba(201, 162, 39, 0.14)"
        );
        grad.addColorStop(
          0.5,
          isDark ? "rgba(201, 162, 39, 0.05)" : "rgba(201, 162, 39, 0.05)"
        );
        grad.addColorStop(1, "rgba(201, 162, 39, 0)");
        ctx!.fillStyle = grad;
        ctx!.fillRect(ptr.x - 240, ptr.y - 240, 480, 480);
      }

      const interactionRadius = 210;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let cursorProximity = 0;

        if (!reducedMotion) {
          // 1. Natural top-to-bottom celebratory cascade + gentle horizontal breeze sway
          const breezeVx =
            Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;

          let ax = 0;
          let ay = 0;

          // 2. Interactive cursor swirl & zero-gravity celebration dance
          if (ptr.active) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.1 && dist < interactionRadius) {
              const falloff = 1 - dist / interactionRadius;
              cursorProximity = falloff;
              const force = falloff * falloff * 1.65;
              const ux = dx / dist;
              const uy = dy / dist;
              ax += ux * force - uy * force * 0.45 + ptr.vx * falloff * 0.045;
              ay += uy * force + ux * force * 0.45 + ptr.vy * falloff * 0.045;
            }
          }

          // 3. Celebratory golden ripple burst on click, tab switch, or hall card hover
          if (ptr.pulseStrength > 0.01) {
            const pdx = p.x - ptr.pulseX;
            const pdy = p.y - ptr.pulseY;
            const pdist = Math.hypot(pdx, pdy);
            const ringDelta = Math.abs(pdist - ptr.pulseRadius);
            if (pdist > 0.1 && ringDelta < 56) {
              const ringForce =
                (1 - ringDelta / 56) * ptr.pulseStrength * 2.6;
              ax += (pdx / pdist) * ringForce;
              ay += (pdy / pdist) * ringForce;
              cursorProximity = Math.max(
                cursorProximity,
                (1 - ringDelta / 56) * ptr.pulseStrength
              );
            }
          }

          p.vx = (p.vx + ax) * 0.9;
          p.vy = (p.vy + ay) * 0.9;

          p.x += breezeVx + p.vx;
          p.y += p.fallSpeed + p.vy;

          // Seamless top-to-bottom & horizontal wrap so celebration petals flow endlessly from above to below
          if (p.y > height + 18) {
            p.y = -16;
            p.x = Math.random() * width;
            p.vx = 0;
            p.vy = 0;
          } else if (p.y < -24) {
            p.y = height + 14;
          }
          if (p.x > width + 18) p.x = -14;
          else if (p.x < -18) p.x = width + 14;

          // Gently flutter petal orientation along its falling & swirling trajectory
          const totalVx = breezeVx + p.vx;
          const totalVy = p.fallSpeed + p.vy;
          if (p.kind === "petal") {
            const flowAngle =
              Math.atan2(totalVy, totalVx) +
              Math.sin(tick * 1.4 + p.phase) * 0.35;
            let diff = flowAngle - p.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            p.angle += diff * 0.08 + p.spin;
          } else {
            p.angle += p.spin;
          }
        }

        const clearance = textClearanceFactor(p.x, p.y);
        const rgb = palette[p.colorIdx];
        const twinkle = 0.88 + 0.12 * Math.sin(tick * 2.2 + p.phase);
        const drawAlpha = Math.min(
          1,
          (p.alpha * twinkle + cursorProximity * 0.2) * clearance
        );
        if (drawAlpha < 0.04) continue;

        const scale = 1 + cursorProximity * 0.3;

        ctx!.save();
        ctx!.translate(p.x, p.y);

        if (p.kind === "star") {
          ctx!.rotate(p.angle * 0.5);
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
      }, 140);
    };
    window.addEventListener("resize", onResize);

    const onCustomPulse = (evt: Event) => {
      const detail = (
        evt as CustomEvent<{
          clientX: number;
          clientY: number;
          strength?: number;
        }>
      ).detail;
      if (!detail || !wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const ptr = pointerRef.current;
      ptr.pulseX = detail.clientX - rect.left;
      ptr.pulseY = detail.clientY - rect.top;
      ptr.pulseRadius = 18;
      ptr.pulseStrength = detail.strength ?? 0.85;
    };
    window.addEventListener("zamra:celebration-pulse", onCustomPulse);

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
      { threshold: 0.01 }
    );
    io.observe(wrapper);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("zamra:celebration-pulse", onCustomPulse);
      io.disconnect();
    };
  }, []);

  function handlePointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = wrapperRef.current?.getBoundingClientRect();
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

  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    emitCelebrationPulse(e.clientX, e.clientY, 1);
  }

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={handleClick}
      className="relative bg-gradient-to-b from-zamra-bg via-zamra-surface/85 to-zamra-bg border-b border-zamra-border overflow-hidden"
    >
      {/* Continuous Top-to-Bottom 24K Gold Celebration Cascade Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
