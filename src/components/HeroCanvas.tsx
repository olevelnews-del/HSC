"use client";

/**
 * Living hero background — physics happening quietly on ink.
 *
 * One layer only: slow-drifting "molecule" dots that draw a thin bond
 * line when close. (The hero already carries the interactive projectile
 * simulation, so no second projectile animation lives here.)
 *
 * Guardrails: pauses when the tab is hidden (visibilitychange) and when
 * off-screen (IntersectionObserver); prefers-reduced-motion renders one
 * static frame; particle count is capped on small screens; the canvas is
 * devicePixelRatio-aware and pointer-events: none.
 */
import { useEffect, useRef } from "react";

const PAPER = "247, 243, 234"; // #F7F3EA
const MUSTARD = "227, 160, 8"; // #E3A008

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  mustard: boolean;
}

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let running = false;
    let inView = true;
    let lastTs = 0;

    const makeParticles = () => {
      const small = w < 640;
      const byArea = Math.floor((w * h) / 42000);
      const count = small
        ? Math.min(18, Math.max(10, byArea))
        : Math.min(46, Math.max(16, byArea));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 7, // px/s — a slow drift
        vy: (Math.random() - 0.5) * 7,
        mustard: i % 5 === 4,
      }));
    };

    const drawMolecules = (move: boolean, dt: number) => {
      // bond lines first, under the dots
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 95) {
            ctx.strokeStyle = `rgba(${PAPER}, ${((1 - d / 95) * 0.1).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        if (move) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < -4) p.x = w + 4;
          if (p.x > w + 4) p.x = -4;
          if (p.y < -4) p.y = h + 4;
          if (p.y > h + 4) p.y = -4;
        }
        ctx.fillStyle = p.mustard
          ? `rgba(${MUSTARD}, 0.45)`
          : `rgba(${PAPER}, 0.32)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.mustard ? 1.3 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      drawMolecules(false, 0);
    };

    const frame = (ts: number) => {
      if (!running) return;
      const dt = Math.min(Math.max((ts - lastTs) / 1000, 0), 0.05);
      lastTs = ts;
      ctx.clearRect(0, 0, w, h);
      drawMolecules(true, dt);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduced || document.hidden || !inView) return;
      running = true;
      lastTs = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const changed =
        Math.abs(rect.width - w) > 40 || Math.abs(rect.height - h) > 40;
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (changed || particles.length === 0) makeParticles();
      if (reduced) drawStatic();
    };

    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 block h-full w-full"
    />
  );
}
