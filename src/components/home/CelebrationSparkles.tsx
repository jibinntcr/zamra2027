"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  pulseSpeed: number;
  phase: number;
  hue: string;
}

export function CelebrationSparkles({ burstKey = 0 }: { burstKey?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const palette = [
      "212, 175, 54", // Brand Gold #D4AF36
      "236, 206, 107", // Champagne Gold
      "250, 240, 195" // Warm Candlelight Ivory
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const count = 44;
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.4 + 0.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.12),
      alpha: Math.random() * 0.55 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
      hue: palette[Math.floor(Math.random() * palette.length)]
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.pulseSpeed;

        if (p.y < -12) {
          p.y = canvas.height + 12;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -12) p.x = canvas.width + 12;
        if (p.x > canvas.width + 12) p.x = -12;

        const currentAlpha =
          p.alpha * (0.65 + 0.35 * Math.sin(p.phase));

        // Soft chandelier bokeh halo
        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.r * 4.5
        );
        grad.addColorStop(0, `rgba(${p.hue}, ${currentAlpha})`);
        grad.addColorStop(0.45, `rgba(${p.hue}, ${currentAlpha * 0.35})`);
        grad.addColorStop(1, `rgba(${p.hue}, 0)`);

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Celebratory gold shimmer burst when switching scenes
  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas || particlesRef.current.length === 0) return;
    for (let i = 0; i < 14; i++) {
      const p = particlesRef.current[i % particlesRef.current.length];
      p.vy = -(Math.random() * 0.85 + 0.35);
      p.alpha = 0.82;
    }
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 opacity-85"
    />
  );
}
