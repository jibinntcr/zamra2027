"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParticleKind = "petal" | "star" | "mote";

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

// Warm Satin 24K & Champagne Gold palettes (clear yet soft on warm ivory)
const LIGHT_PALETTE = [
  "201, 162, 39", // Signature Zamra Satin Gold
  "214, 176, 54", // Warm Champagne Gold
  "194, 152, 32", // Brushed Brass Gold
  "222, 186, 68" // Sunlit Champagne Leaf
];

const DARK_PALETTE = [
  "242, 212, 120", // Soft Chandelier Gold
  "228, 190, 82", // Warm Satin Gold
  "248, 226, 152", // Champagne Dust
  "216, 174, 64" // Muted Amber Gold
];

export function emitCelebrationPulse(
  clientX: number,
  clientY: number,
  strength = 0.65
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("zamra:celebration-pulse", {
      detail: { clientX, clientY, strength }
    })
  );
}

/**
 * Minimal, whisper-soft champagne-gold ambient drift spanning Overview and Our Four Spaces.
 * Kept airy, low-density, and calm over reading zones so it never distracts from photography or text.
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
      const innerR = outerR * 0.22;
      c.beginPath();
      c.moveTo(0, -outerR);
      c.quadraticCurveTo(innerR * 0.38, -innerR * 0.38, outerR, 0);
      c.quadraticCurveTo(innerR * 0.38, innerR * 0.38, 0, outerR);
      c.quadraticCurveTo(-innerR * 0.38, innerR * 0.38, -outerR, 0);
      c.quadraticCurveTo(-innerR * 0.38, -innerR * 0.38, 0, -outerR);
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
        roll < 0.46 ? "petal" : roll < 0.74 ? "star" : "mote";

      // Petite, refined sizes (never chunky or distracting)
      const size =
        kind === "petal"
          ? 5.8 + Math.random() * 3.0
          : kind === "star"
          ? 3.2 + Math.random() * 1.8
          : 1.35 + Math.random() * 0.9;

      return {
        kind,
        x: px,
        y: py,
        vx: 0,
        vy: 0,
        // Slow, serene downward drift
        fallSpeed: 0.16 + Math.random() * 0.22,
        swayAmp: 0.15 + Math.random() * 0.22,
        swayFreq: 0.44 + Math.random() * 0.42,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.009,
        size,
        width: 1.35 + Math.random() * 0.8,
        colorIdx: Math.floor(Math.random() * LIGHT_PALETTE.length),
        // Balanced minimal resting visibility (0.36 to 0.54 — clearly visible yet calm)
        alpha: 0.36 + Math.random() * 0.18,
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

      // Airy, minimal spacing (~70% fewer particles than before)
      const spacing = width < 1024 ? 148 : 132;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const next: CascadingParticle[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = (c + 0.5) * spacing + (Math.random() - 0.5) * 76;
          const py = (r + 0.5) * spacing + (Math.random() - 0.5) * 76;
          next.push(createParticle(px, py));
        }
      }
      particles = next;
    }

    // Generous calm-zones over central typography & space captions so reading stays 100% clean
    function textClearanceFactor(px: number, py: number): number {
      const nx = px / width;
      const ny = py / height;

      // Zone 1: Centered Overview headline & description
      if (nx > 0.2 && nx < 0.8 && ny > 0.04 && ny < 0.24) {
        return 0.18;
      }

      // Zone 2: "Spaces shaped around your occasion" heading & space titles
      if (nx > 0.05 && nx < 0.95 && ny > 0.5 && ny < 0.96) {
        // Keep central cards calm while letting soft edge margins breathe
        if (nx > 0.12 && nx < 0.88) {
          return 0.42;
        }
      }

      // Gentle overall center softening so outer margins carry most of the delicate shimmer
      const distFromCenter = Math.abs(nx - 0.5) * 2; // 0 at center, 1 at screen edges
      return 0.72 + 0.28 * distFromCenter;
    }

    function renderFrame() {
      ctx!.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const ptr = pointerRef.current;
      tick += 0.016;

      if (ptr.pulseStrength > 0.01) {
        ptr.pulseRadius += 9.5;
        ptr.pulseStrength *= 0.93;
      } else {
        ptr.pulseStrength = 0;
      }

      // Whisper-soft cursor ambient glow
      if (ptr.active && !reducedMotion) {
        const grad = ctx!.createRadialGradient(
          ptr.x,
          ptr.y,
          0,
          ptr.x,
          ptr.y,
          200
        );
        grad.addColorStop(
          0,
          isDark ? "rgba(245, 212, 110, 0.07)" : "rgba(201, 162, 39, 0.06)"
        );
        grad.addColorStop(1, "rgba(201, 162, 39, 0)");
        ctx!.fillStyle = grad;
        ctx!.fillRect(ptr.x - 200, ptr.y - 200, 400, 400);
      }

      const interactionRadius = 185;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let cursorProximity = 0;

        if (!reducedMotion) {
          const breezeVx =
            Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;

          let ax = 0;
          let ay = 0;

          if (ptr.active) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.1 && dist < interactionRadius) {
              const falloff = 1 - dist / interactionRadius;
              cursorProximity = falloff;
              const force = falloff * falloff * 1.15;
              const ux = dx / dist;
              const uy = dy / dist;
              ax += ux * force - uy * force * 0.35 + ptr.vx * falloff * 0.03;
              ay += uy * force + ux * force * 0.35 + ptr.vy * falloff * 0.03;
            }
          }

          if (ptr.pulseStrength > 0.01) {
            const pdx = p.x - ptr.pulseX;
            const pdy = p.y - ptr.pulseY;
            const pdist = Math.hypot(pdx, pdy);
            const ringDelta = Math.abs(pdist - ptr.pulseRadius);
            if (pdist > 0.1 && ringDelta < 48) {
              const ringForce =
                (1 - ringDelta / 48) * ptr.pulseStrength * 1.8;
              ax += (pdx / pdist) * ringForce;
              ay += (pdy / pdist) * ringForce;
              cursorProximity = Math.max(
                cursorProximity,
                (1 - ringDelta / 48) * ptr.pulseStrength
              );
            }
          }

          p.vx = (p.vx + ax) * 0.91;
          p.vy = (p.vy + ay) * 0.91;

          p.x += breezeVx + p.vx;
          p.y += p.fallSpeed + p.vy;

          if (p.y > height + 16) {
            p.y = -14;
            p.x = Math.random() * width;
            p.vx = 0;
            p.vy = 0;
          } else if (p.y < -20) {
            p.y = height + 12;
          }
          if (p.x > width + 16) p.x = -12;
          else if (p.x < -16) p.x = width + 12;

          const totalVx = breezeVx + p.vx;
          const totalVy = p.fallSpeed + p.vy;
          if (p.kind === "petal") {
            const flowAngle =
              Math.atan2(totalVy, totalVx) +
              Math.sin(tick * 1.1 + p.phase) * 0.28;
            let diff = flowAngle - p.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            p.angle += diff * 0.06 + p.spin;
          } else {
            p.angle += p.spin;
          }
        }

        const clearance = textClearanceFactor(p.x, p.y);
        const rgb = palette[p.colorIdx];
        const twinkle = 0.85 + 0.15 * Math.sin(tick * 1.6 + p.phase);
        const drawAlpha = Math.min(
          0.68,
          (p.alpha * twinkle + cursorProximity * 0.22) * clearance
        );
        if (drawAlpha < 0.03) continue;

        const scale = 1 + cursorProximity * 0.22;

        ctx!.save();
        ctx!.translate(p.x, p.y);
        ctx!.fillStyle = `rgba(${rgb}, ${drawAlpha.toFixed(3)})`;

        if (p.kind === "star") {
          ctx!.rotate(p.angle * 0.5);
          drawFourPointStar(ctx!, p.size * scale);
          ctx!.fill();
        } else if (p.kind === "petal") {
          ctx!.rotate(p.angle);
          drawGoldPetal(ctx!, p.size * scale, p.width * scale);
          ctx!.fill();
        } else {
          ctx!.beginPath();
          ctx!.arc(0, 0, p.size * scale, 0, Math.PI * 2);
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
      ptr.pulseStrength = detail.strength ?? 0.65;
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
    emitCelebrationPulse(e.clientX, e.clientY, 0.75);
  }

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={handleClick}
      className="relative bg-gradient-to-b from-zamra-bg via-zamra-surface/85 to-zamra-bg border-b border-zamra-border overflow-hidden"
    >
      {/* Minimal Whisper-Subtle Champagne Gold Drift Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
