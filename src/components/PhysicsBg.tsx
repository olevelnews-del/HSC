"use client";

/**
 * PhysicsBg — touch/mouse-reactive physics-motion background for the
 * home hero (founder's request, 2026-12-06: "physics motion in
 * background which will run according to fingertouch or mouse cursor").
 *
 * A calm field of science-blue particles on the lab paper: each one
 * drifts slowly on its own velocity, bounces softly off the edges,
 * and draws a faint bond line to neighbours that come close (the
 * site's molecule-drift language). The pointer — mouse or fingertip,
 * via Pointer Events — pushes particles away with a smooth repulsive
 * force inside ~120px; when the pointer leaves, each particle's
 * velocity eases back to its own drift. No gravity wells, no bursts.
 *
 * Care rules (the founder's standing living-effects guardrails):
 *  - the canvas is pointer-events: none and sits behind the hero
 *    content; listeners live on the hero section, so the spring sim
 *    below keeps its own touch handling untouched;
 *  - particle count is capped by hero area (roughly 40–70, mobile
 *    included), devicePixelRatio capped at 2;
 *  - pauses when the tab is hidden and when the hero scrolls
 *    off-screen (IntersectionObserver);
 *  - prefers-reduced-motion renders one static frame, no loop;
 *  - all listeners and observers are cleaned up on unmount.
 */
import { useEffect, useRef } from "react";

const ACCENT = "37, 99, 235"; // #2563EB science blue
const ACCENT_DEEP = "29, 78, 216"; // #1D4ED8

const POINTER_RADIUS = 120; // px — reach of the pointer's push
const POINTER_FORCE = 300; // px/s^2 at the centre of the radius
const LINK_DIST = 95; // px — bond-line reach between particles
const MAX_SPEED = 95; // px/s — keeps the field calm

interface Particle {
  x: number;
  y: number;
  vx: number; // current velocity
  vy: number;
  dx: number; // own drift velocity (the "home" velocity)
  dy: number;
  deep: boolean;
}

export default function PhysicsBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const section = canvas.parentElement;
    if (!section) return;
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
    // Pointer position in canvas coordinates; null when absent.
    let pointer: { x: number; y: number } | null = null;

    const makeParticles = () => {
      // Roughly 40–70 particles, scaled by hero area, mobile included.
      const count = Math.min(70, Math.max(40, Math.floor((w * h) / 15000)));
      particles = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 6 + Math.random() * 7; // 6–13 px/s — a slow drift
        const dx = Math.cos(angle) * speed;
        const dy = Math.sin(angle) * speed;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: dx,
          vy: dy,
          dx,
          dy,
          deep: i % 5 === 4,
        };
      });
    };

    const step = (dt: number) => {
      for (const p of particles) {
        // Pointer repulsion: smooth falloff, strongest at the centre.
        if (pointer) {
          const ox = p.x - pointer.x;
          const oy = p.y - pointer.y;
          const d = Math.hypot(ox, oy);
          if (d > 0.01 && d < POINTER_RADIUS) {
            const f =
              POINTER_FORCE * (1 - d / POINTER_RADIUS) * (1 - d / POINTER_RADIUS);
            p.vx += (ox / d) * f * dt;
            p.vy += (oy / d) * f * dt;
          }
        }
        // Ease back toward the particle's own drift velocity.
        const ease = 1 - Math.exp(-1.6 * dt);
        p.vx += (p.dx - p.vx) * ease;
        p.vy += (p.dy - p.vy) * ease;
        // Cap the speed so a hard swipe never turns into a burst.
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > MAX_SPEED) {
          p.vx = (p.vx / sp) * MAX_SPEED;
          p.vy = (p.vy / sp) * MAX_SPEED;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        // Soft boundary bounce: reflect velocity and drift together so
        // the particle never fights the wall.
        if (p.x < 3) {
          p.x = 3;
          p.vx = Math.abs(p.vx);
          p.dx = Math.abs(p.dx);
        } else if (p.x > w - 3) {
          p.x = w - 3;
          p.vx = -Math.abs(p.vx);
          p.dx = -Math.abs(p.dx);
        }
        if (p.y < 3) {
          p.y = 3;
          p.vy = Math.abs(p.vy);
          p.dy = Math.abs(p.dy);
        } else if (p.y > h - 3) {
          p.y = h - 3;
          p.vy = -Math.abs(p.vy);
          p.dy = -Math.abs(p.dy);
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // Bond lines first, under the dots.
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DIST) {
            ctx.strokeStyle = `rgba(${ACCENT}, ${((1 - d / LINK_DIST) * 0.13).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = p.deep
          ? `rgba(${ACCENT_DEEP}, 0.42)`
          : `rgba(${ACCENT}, 0.32)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.deep ? 1.4 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (ts: number) => {
      if (!running) return;
      const dt = Math.min(Math.max((ts - lastTs) / 1000, 0), 0.05);
      lastTs = ts;
      step(dt);
      draw();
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
      const rect = section.getBoundingClientRect();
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
      if (reduced) draw(); // one static frame
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(section);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Pointer tracking on the section (events bubble up from the hero
    // content and the sim; the canvas itself never intercepts them).
    const updatePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onPointerMove = (e: PointerEvent) => updatePointer(e);
    const onPointerDown = (e: PointerEvent) => updatePointer(e);
    const clearPointer = () => {
      pointer = null;
    };
    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerdown", onPointerDown);
    section.addEventListener("pointerleave", clearPointer);
    section.addEventListener("pointerup", clearPointer);
    section.addEventListener("pointercancel", clearPointer);

    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerdown", onPointerDown);
      section.removeEventListener("pointerleave", clearPointer);
      section.removeEventListener("pointerup", clearPointer);
      section.removeEventListener("pointercancel", clearPointer);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-physics-bg="true"
      className="pointer-events-none absolute inset-0 block h-full w-full"
    />
  );
}
