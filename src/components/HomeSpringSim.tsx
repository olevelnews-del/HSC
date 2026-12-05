"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Slider, Stat, fmt } from "@/components/chapter5";
import {
  springForceN,
  springPotentialEnergyJ,
  springLaunchSpeedMs,
  springPeriodS,
} from "@/lib/physics";

/**
 * Home page's second live demo — an interactive spring–mass oscillator,
 * deliberately a different simulation from the hero's projectile: the
 * founder asked that the two home sims not look the same. Sliders set
 * k, the stretch amplitude x and the mass m; while it plays, the mass
 * oscillates with x(t) = x·cos(2π·phase) and the F = kx / U = ½kx²
 * readouts follow the stretch actually on screen. Play loops forever,
 * Pause freezes in place, Restart zeroes and plays — same contract as
 * the chapter sims' SimShell (this component carries its own copy of
 * that loop because the home page does not import the chapter shell).
 */
export default function HomeSpringSim() {
  const [k, setK] = useState(200);
  const [xCm, setXCm] = useState(12);
  const [m, setM] = useState(1);

  const DURATION = 3600;
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);
  const phaseRef = useRef(0);
  const visibleRef = useRef(true);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const isReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      if (last === null) last = now;
      const dt = Math.min(now - last, 50);
      last = now;
      if (!document.hidden && visibleRef.current && dt > 0) {
        let p = phaseRef.current + dt / DURATION;
        if (p >= 1) p %= 1;
        phaseRef.current = p;
        setPhase(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const play = useCallback(() => {
    if (isReduced()) {
      phaseRef.current = 0; // static frame at maximum stretch
      setPhase(0);
      return;
    }
    setPlaying(true);
  }, []);
  const pause = useCallback(() => setPlaying(false), []);
  const restart = useCallback(() => {
    phaseRef.current = 0;
    setPhase(0);
    if (!isReduced()) setPlaying(true);
  }, []);

  // Instantaneous stretch follows SHM: x(t) = x_max · cos(2π · phase).
  const stretchCm = xCm * Math.cos(2 * Math.PI * phase);
  const stretchM = stretchCm / 100;
  const force = springForceN(k, Math.abs(stretchM));
  const energy = springPotentialEnergyJ(k, stretchM);
  const vMax = useMemo(
    () => springLaunchSpeedMs(k, xCm / 100, m),
    [k, xCm, m],
  );
  const period = useMemo(() => springPeriodS(m, k), [m, k]);

  const coils = 9;
  const springW = 110 + stretchCm * 3.4;

  return (
    <div
      ref={rootRef}
      className="rounded-md border border-line bg-white p-5 sm:p-6"
    >
      <p className="text-sm font-semibold text-mustard-deep">
        সিমুলেশন · নিজে বদলে দেখো
      </p>
      <h4 className="mt-1 text-lg font-bold">
        স্প্রিং টানলে কত শক্তি জমে — আর ছাড়লে কী হয়?
      </h4>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={play}
          disabled={playing}
          className="rounded-md bg-navy px-4 py-1.5 text-sm font-bold text-cream hover:bg-navy-2 disabled:cursor-default disabled:opacity-40"
        >
          চালাও
        </button>
        <button
          type="button"
          onClick={pause}
          disabled={!playing}
          className="rounded-md border border-line bg-cream-2 px-4 py-1.5 text-sm font-bold hover:bg-mustard/40 disabled:cursor-default disabled:opacity-40"
        >
          থামাও
        </button>
        <button
          type="button"
          onClick={restart}
          className="rounded-md border border-line bg-cream-2 px-4 py-1.5 text-sm font-bold hover:bg-mustard/40"
        >
          আবার শুরু
        </button>
        <span className="text-xs font-semibold text-navy/50" aria-live="polite">
          {playing
            ? "চলছে — শেষ হলে নিজে নিজে আবার শুরু হবে"
            : phase > 0
              ? "থেমে আছে — চালাও চাপলে ঠিক এখান থেকেই আবার চলবে"
              : "চালাও চাপলে স্প্রিংটা দুলতে থাকবে"}
        </span>
      </div>

      <svg
        viewBox="0 0 340 110"
        className="mt-3 w-full rounded-md border border-line bg-cream-2"
      >
        <rect x="8" y="20" width="8" height="70" fill="#17233B" />
        {Array.from({ length: coils }).map((_, i) => {
          const x1 = 16 + (springW / coils) * i;
          const x2 = 16 + (springW / coils) * (i + 1);
          const yTop = i % 2 === 0 ? 38 : 72;
          const yBot = i % 2 === 0 ? 72 : 38;
          return (
            <line
              key={i}
              x1={x1}
              y1={yTop}
              x2={x2}
              y2={yBot}
              stroke="#17233B"
              strokeWidth="2"
            />
          );
        })}
        <rect
          x={16 + springW}
          y="40"
          width="36"
          height="30"
          rx="3"
          fill="#E3A008"
          stroke="#17233B"
          strokeWidth="1.5"
        />
        <text x="20" y="102" fontSize="11" fill="#17233B">
          {stretchCm >= 0
            ? `প্রসারণ x = ${fmt(stretchCm, 1)} cm`
            : `সংকোচন x = ${fmt(Math.abs(stretchCm), 1)} cm`}
        </text>
        <text x="330" y="102" fontSize="11" fill="#17233B" textAnchor="end">
          m = {fmt(m, 1)} kg
        </text>
      </svg>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Slider
          label="স্প্রিং ধ্রুবক k"
          value={k}
          min={20}
          max={1000}
          step={10}
          unit="N/m"
          onChange={setK}
        />
        <Slider
          label="টানার পরিমাণ x"
          value={xCm}
          min={2}
          max={30}
          unit="cm"
          onChange={setXCm}
        />
        <Slider
          label="ব্লকের ভর m"
          value={m}
          min={0.2}
          max={5}
          step={0.1}
          unit="kg"
          onChange={setM}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="এই মুহূর্তে বল F = kx" value={`${fmt(force)} N`} />
        <Stat label="জমানো শক্তি U = ½kx²" value={`${fmt(energy)} J`} />
        <Stat
          label="মাঝবিন্দুতে বেগ v = x√(k/m)"
          value={`${fmt(vMax)} m/s`}
          accent
        />
        <Stat label="দোলনকাল T = 2π√(m/k)" value={`${fmt(period)} s`} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        x দ্বিগুণ করে দেখো — বল দ্বিগুণ, কিন্তু শক্তি <b>চার গুণ</b>। আর ভর
        বাড়ালে দোলন ধীর হয়, কিন্তু মাঝবিন্দুর বেগ কমে যায় — ঠিক এই
        হিসাবগুলোই অধ্যায় ৫-এর স্প্রিং CQ-তে আসে।
      </p>
    </div>
  );
}
