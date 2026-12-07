"use client";

/**
 * PhysicsBg — touch/mouse-reactive physics-motion background for the
 * home hero. Founder's feedback on the first version (2026-12-06):
 * the plain particles were "so tiny and color is as same as the page
 * has, so that is rarely visible" — he wants the background clearly
 * VISIBLE and recognisably PHYSICS-related.
 *
 * So the field is now built from real physics motifs:
 *  - ATOMS are the heroes: a solid deep-blue nucleus with one or two
 *    electrons orbiting on tilted elliptical orbits — the orbit ring
 *    faintly stroked, the electron a bright red-pen dot (matching the
 *    atom mark in the logo, which also carries one red orbit). Atoms
 *    drift slowly across the hero and bounce softly at the edges,
 *    each with its own orbit radius, tilt, speed and phase.
 *  - PROJECTILE ARCS: every few seconds a point launches from an atom
 *    along a dotted parabolic trail (real projectile motion, sampled
 *    points that fade out), then disappears.
 *  - A few plain drifting dots remain as filler at medium visibility.
 *
 * The pointer — mouse or fingertip, via Pointer Events — pushes
 * atoms and dots away with a smooth repulsive force inside ~160px;
 * when it leaves, velocities ease back to each object's own drift.
 * Hovering near an atom also speeds its electrons up slightly.
 *
 * Care rules (the founder's standing living-effects guardrails):
 *  - the canvas is pointer-events: none and sits behind the hero
 *    content; listeners live on the hero section, so the spring sim
 *    below keeps its own touch handling untouched;
 *  - object counts are capped for mobile (atoms ~14–22, dots ~20–30),
 *    devicePixelRatio capped at 2;
 *  - pauses when the tab is hidden and when the hero scrolls
 *    off-screen (IntersectionObserver);
 *  - prefers-reduced-motion renders one static frame (atoms drawn
 *    mid-orbit), no loop;
 *  - all listeners and observers are cleaned up on unmount.
 */
import { useEffect, useRef } from "react";

const ACCENT = "37, 99, 235"; // #2563EB science blue
const ACCENT_DEEP = "29, 78, 216"; // #1D4ED8
const REDPEN = "201, 58, 46"; // #C93A2E — the electron colour

const POINTER_RADIUS = 160; // px — reach of the pointer's push
const POINTER_FORCE = 380; // px/s^2 at the centre of the radius
const MAX_SPEED = 110; // px/s — keeps the field calm
const GRAVITY = 320; // px/s^2 — for the projectile arcs

interface Orbit {
  tilt: number; // rotation of the ellipse, radians
  phase: number; // electron's current angle on the ellipse
  speed: number; // angular speed, rad/s (sign = direction)
}

interface Atom {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dx: number; // own drift velocity
  dy: number;
  r: number; // orbit radius, 14–26px
  nucleus: number; // nucleus radius, 4–6px
  flat: number; // ellipse flattening, ~0.45
  orbits: Orbit[]; // 1–2 electron orbits
  boost: number; // current electron speed multiplier (pointer effect)
}

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dx: number;
  dy: number;
  deep: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  y0: number; // launch height — the trail ends when it falls back
  trail: TrailPoint[];
  sampleAcc: number;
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
    let atoms: Atom[] = [];
    let dots: Dot[] = [];
    let projectile: Projectile | null = null;
    let nextLaunch = 2.5; // seconds until the first arc
    let raf = 0;
    let running = false;
    let inView = true;
    let lastTs = 0;
    // Pointer position in canvas coordinates; null when absent.
    let pointer: { x: number; y: number } | null = null;

    const makeField = () => {
      const area = w * h;
      const atomCount = Math.min(22, Math.max(14, Math.floor(area / 42000)));
      const dotCount = Math.min(30, Math.max(20, Math.floor(area / 30000)));
      atoms = Array.from({ length: atomCount }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 5 + Math.random() * 6; // 5–11 px/s — a slow drift
        const dx = Math.cos(angle) * speed;
        const dy = Math.sin(angle) * speed;
        const tilt = Math.random() * Math.PI;
        const dir = Math.random() < 0.5 ? 1 : -1;
        const orbits: Orbit[] = [
          {
            tilt,
            phase: Math.random() * Math.PI * 2,
            speed: dir * (0.8 + Math.random() * 0.8),
          },
        ];
        if (Math.random() < 0.55) {
          orbits.push({
            tilt: tilt + 0.7 + Math.random() * 0.7,
            phase: Math.random() * Math.PI * 2,
            speed: -dir * (0.7 + Math.random() * 0.8),
          });
        }
        const r = 14 + Math.random() * 12; // orbit radius 14–26px
        return {
          x: r + 6 + Math.random() * Math.max(w - 2 * r - 12, 1),
          y: r + 6 + Math.random() * Math.max(h - 2 * r - 12, 1),
          vx: dx,
          vy: dy,
          dx,
          dy,
          r,
          nucleus: 4 + Math.random() * 2, // 4–6px
          flat: 0.4 + Math.random() * 0.1,
          orbits,
          boost: 1,
        };
      });
      dots = Array.from({ length: dotCount }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 6 + Math.random() * 7;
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
      projectile = null;
      nextLaunch = 2.5;
    };

    // Shared drift physics for atoms and dots: pointer repulsion,
    // ease-back to own drift, speed cap, soft edge bounce.
    const drift = (
      o: { x: number; y: number; vx: number; vy: number; dx: number; dy: number },
      dt: number,
      margin: number,
    ) => {
      if (pointer) {
        const ox = o.x - pointer.x;
        const oy = o.y - pointer.y;
        const d = Math.hypot(ox, oy);
        if (d > 0.01 && d < POINTER_RADIUS) {
          const f =
            POINTER_FORCE *
            (1 - d / POINTER_RADIUS) *
            (1 - d / POINTER_RADIUS);
          o.vx += (ox / d) * f * dt;
          o.vy += (oy / d) * f * dt;
        }
      }
      const ease = 1 - Math.exp(-1.6 * dt);
      o.vx += (o.dx - o.vx) * ease;
      o.vy += (o.dy - o.vy) * ease;
      const sp = Math.hypot(o.vx, o.vy);
      if (sp > MAX_SPEED) {
        o.vx = (o.vx / sp) * MAX_SPEED;
        o.vy = (o.vy / sp) * MAX_SPEED;
      }
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      if (o.x < margin) {
        o.x = margin;
        o.vx = Math.abs(o.vx);
        o.dx = Math.abs(o.dx);
      } else if (o.x > w - margin) {
        o.x = w - margin;
        o.vx = -Math.abs(o.vx);
        o.dx = -Math.abs(o.dx);
      }
      if (o.y < margin) {
        o.y = margin;
        o.vy = Math.abs(o.vy);
        o.dy = Math.abs(o.dy);
      } else if (o.y > h - margin) {
        o.y = h - margin;
        o.vy = -Math.abs(o.vy);
        o.dy = -Math.abs(o.dy);
      }
    };

    const launchProjectile = () => {
      if (atoms.length === 0 || w < 80) return;
      const from =
        atoms[Math.floor(Math.random() * atoms.length)];
      const dir = from.x > w * 0.55 ? -1 : 1;
      projectile = {
        x: from.x,
        y: from.y,
        vx: dir * (130 + Math.random() * 80),
        vy: -(170 + Math.random() * 90),
        y0: from.y,
        trail: [],
        sampleAcc: 0,
      };
    };

    const step = (dt: number) => {
      for (const a of atoms) {
        drift(a, dt, a.r + 4);
        // Pointer near an atom speeds its electrons up a little.
        let target = 1;
        if (pointer) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < POINTER_RADIUS) target = 1 + 0.9 * (1 - d / POINTER_RADIUS);
        }
        a.boost += (target - a.boost) * Math.min(1, 6 * dt);
        for (const o of a.orbits) o.phase += o.speed * a.boost * dt;
      }
      for (const d of dots) drift(d, dt, 3);

      // Projectile arcs: launch occasionally, integrate with gravity,
      // sample the path into a fading dotted trail.
      nextLaunch -= dt;
      if (!projectile && nextLaunch <= 0) launchProjectile();
      if (projectile) {
        const p = projectile;
        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.sampleAcc += dt;
        if (p.sampleAcc >= 0.016) {
          p.sampleAcc = 0;
          p.trail.push({ x: p.x, y: p.y, age: 0 });
        }
        for (const t of p.trail) t.age += dt;
        p.trail = p.trail.filter((t) => t.age < 1.4);
        if (p.y > p.y0 + 30 || p.x < -20 || p.x > w + 20) {
          projectile = null;
          nextLaunch = 3.5 + Math.random() * 3.5; // next in ~3.5–7s
        }
      }
    };

    const electronPos = (a: Atom, o: Orbit) => {
      const ex = a.r * Math.cos(o.phase);
      const ey = a.r * a.flat * Math.sin(o.phase);
      const c = Math.cos(o.tilt);
      const s = Math.sin(o.tilt);
      return { x: a.x + ex * c - ey * s, y: a.y + ex * s + ey * c };
    };

    const drawAtom = (a: Atom) => {
      // Orbit rings first.
      for (const o of a.orbits) {
        ctx.strokeStyle = `rgba(${ACCENT}, 0.35)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(a.x, a.y, a.r, a.r * a.flat, o.tilt, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Nucleus: solid deep blue.
      ctx.fillStyle = `rgba(${ACCENT_DEEP}, 0.88)`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.nucleus, 0, Math.PI * 2);
      ctx.fill();
      // Electrons: bright red-pen dots on their orbits.
      for (const o of a.orbits) {
        const e = electronPos(a, o);
        ctx.fillStyle = `rgba(${REDPEN}, 0.95)`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // Projectile trail under everything else.
      if (projectile) {
        for (const t of projectile.trail) {
          const fade = Math.max(0, 1 - t.age / 1.4);
          ctx.fillStyle = `rgba(${ACCENT}, ${(0.5 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${ACCENT_DEEP}, 0.7)`;
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Filler dots.
      for (const d of dots) {
        ctx.fillStyle = d.deep
          ? `rgba(${ACCENT_DEEP}, 0.55)`
          : `rgba(${ACCENT}, 0.5)`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.deep ? 2 : 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Atoms on top — they are the heroes of the field.
      for (const a of atoms) drawAtom(a);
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
      if (changed || atoms.length === 0) makeField();
      if (reduced) draw(); // one static frame, atoms mid-orbit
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
