"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Slider, Stat, fmt } from "@/components/chapter5";
import {
  hangingSpringExtensionM,
  springForceN,
  springPotentialEnergyJ,
  springPeriodS,
} from "@/lib/physics";

/**
 * Home page's second live demo — a hanging spring (স্প্রিং নিক্তি): a
 * spring hangs vertically from a support bar and a block hangs from it.
 * At rest the stretch is exactly x = mg/k, and the scene is drawn to a
 * REAL scale so the numbers and the picture agree: the spring's natural
 * length is L0 = 15 cm and everything is drawn at PX_PER_CM px per cm,
 * with a cm ruler down the right side. k visibly changes the scene
 * twice over — a stiffer spring stretches less AND is drawn with a
 * thicker, tighter coil (wire width and coil half-width both map k) —
 * and m changes both the stretch and the block's size (side ∝ √m).
 * While it plays, the block oscillates about equilibrium with
 * stretch(t) = x_eq·(1 + 0.4·sin(2π·phase)) and one pass lasts the real
 * period T = 2π√(m/k), clamped to [1.2 s, 6 s] of screen time. The
 * F = kx / U = ½kx² readouts follow the stretch actually on screen.
 * Play loops, Pause freezes, Restart zeroes and plays; the loop pauses
 * off-screen / in a hidden tab, and under prefers-reduced-motion Play
 * just shows the static equilibrium frame — same contract as the old
 * home sim and the chapter sims.
 */
export default function HomeSpringSim() {
  const [k, setK] = useState(50);
  const [m, setM] = useState(0.6);

  const period = useMemo(() => springPeriodS(m, k), [m, k]);
  const durationMs = Math.min(6000, Math.max(1200, period * 1000));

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
        let p = phaseRef.current + dt / durationMs;
        if (p >= 1) p %= 1;
        phaseRef.current = p;
        setPhase(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, durationMs]);

  const play = useCallback(() => {
    if (isReduced()) {
      phaseRef.current = 0; // static frame at equilibrium (phase 0 = x_eq)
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

  /* ---- physics (src/lib/physics.ts mirrors python/work_energy.py) ---- */
  const xEqM = hangingSpringExtensionM(m, k); // equilibrium stretch, x = mg/k
  // While playing the block oscillates about equilibrium; at phase 0 (and
  // whenever paused at the start) it sits exactly at x_eq.
  const stretchM = xEqM * (1 + 0.4 * Math.sin(2 * Math.PI * phase));
  const stretchCm = stretchM * 100;
  const force = springForceN(k, stretchM);
  const energy = springPotentialEnergyJ(k, stretchM);

  /* ---- drawing, all to the stated real scale ---- */
  const PX_PER_CM = 2.3;
  const L0_CM = 15; // natural length of the spring
  const TOP_Y = 26; // where the spring hangs from
  const CX = 155; // spring centre line
  const naturalEndY = TOP_Y + L0_CM * PX_PER_CM;
  const springLenPx = (L0_CM + stretchCm) * PX_PER_CM;
  const blockTopY = TOP_Y + springLenPx;
  // k made visible in the wire itself: stiffer → thicker wire, tighter coil.
  const wireWidth = 1.6 + ((k - 20) / 180) * 1.8;
  const coilHalfW = 17 - ((k - 20) / 180) * 6;
  // Block side ∝ √m, so doubling the mass is visible but not cartoonish.
  const blockSide = 38 * Math.sqrt(m);
  const blockBottomY = blockTopY + blockSide;

  // 7 zigzag coils: points alternate left/right between the spring's top
  // and the block's top; the vertical spacing is the drawn spring length
  // divided evenly — no arbitrary constants.
  const COILS = 7;
  const coilPoints: string[] = [`${CX},${TOP_Y}`];
  for (let i = 1; i < COILS * 2; i++) {
    const px = CX + (i % 2 === 1 ? coilHalfW : -coilHalfW);
    const py = TOP_Y + (springLenPx / (COILS * 2)) * i;
    coilPoints.push(`${px},${py}`);
  }
  coilPoints.push(`${CX},${blockTopY}`);

  // Ruler: ticks every 10 cm of spring length, measured from the spring top.
  const rulerX = 296;
  const rulerTicks = Array.from({ length: 10 }, (_, i) => i * 10); // 0..90 cm

  return (
    <div
      ref={rootRef}
      className="rounded-md border border-line bg-card p-5 sm:p-6"
    >
      <p className="text-sm font-semibold text-mustard-deep">
        সিমুলেশন · নিজে বদলে দেখো
      </p>
      <h4 className="mt-1 text-lg font-bold">
        স্প্রিং নিক্তিতে ভর ঝুলালে কতটা বাড়ে?
      </h4>

      {/* The formulas this sim actually runs on */}
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border border-line bg-cream-2 px-3 py-2 font-mono text-sm font-bold">
        <span>x = mg/k</span>
        <span aria-hidden="true" className="text-navy/40">
          ·
        </span>
        <span>F = kx</span>
        <span aria-hidden="true" className="text-navy/40">
          ·
        </span>
        <span>U = ½kx²</span>
      </div>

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
            ? "চলছে — সাম্যাবস্থানের দুই পাশে দুলছে, এক পাক = দোলনকাল T"
            : phase > 0
              ? "থেমে আছে — চালাও চাপলে ঠিক এখান থেকেই আবার চলবে"
              : "ব্লকটা এখন সাম্যাবস্থানে আছে — চালাও চাপলে দুলতে থাকবে"}
        </span>
      </div>

      <svg
        viewBox="0 0 340 330"
        className="mt-3 w-full rounded-md border border-line bg-cream-2"
        role="img"
        aria-label="খাড়া স্প্রিংয়ে ঝুলন্ত ব্লক — প্রসারণ আসল স্কেলে আঁকা"
      >
        {/* support bar the spring hangs from */}
        <rect x="70" y="12" width="170" height="7" fill="#17233B" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1={81 + i * 22}
            y1="12"
            x2={75 + i * 22}
            y2="5"
            stroke="#17233B"
            strokeWidth="1.5"
          />
        ))}
        {/* hook from the bar down to the spring's top */}
        <line
          x1={CX}
          y1="19"
          x2={CX}
          y2={TOP_Y}
          stroke="#17233B"
          strokeWidth="2"
        />

        {/* natural-length reference: where the spring's end sits unloaded */}
        <line
          x1="24"
          y1={naturalEndY}
          x2="282"
          y2={naturalEndY}
          stroke="#C93A2E"
          strokeWidth="1"
          strokeDasharray="5 4"
        />
        <text x="24" y={naturalEndY - 5} fontSize="10" fill="#C93A2E">
          স্বাভাবিক দৈর্ঘ্য 15 cm
        </text>

        {/* ruler: spring length in cm, measured from the spring's top */}
        <line
          x1={rulerX}
          y1={TOP_Y}
          x2={rulerX}
          y2={TOP_Y + 90 * PX_PER_CM}
          stroke="#17233B"
          strokeWidth="1"
        />
        {rulerTicks.map((cm) => (
          <g key={cm}>
            <line
              x1={rulerX}
              y1={TOP_Y + cm * PX_PER_CM}
              x2={rulerX + (cm % 30 === 0 ? 8 : 5)}
              y2={TOP_Y + cm * PX_PER_CM}
              stroke="#17233B"
              strokeWidth="1"
            />
            <text
              x={rulerX + 11}
              y={TOP_Y + cm * PX_PER_CM + 3}
              fontSize="9"
              fill="#17233B"
              className="font-mono"
            >
              {cm}
            </text>
          </g>
        ))}
        <text
          x={rulerX + 11}
          y={TOP_Y - 8}
          fontSize="9"
          fill="#17233B"
          className="font-mono"
        >
          cm
        </text>

        {/* the spring: 7 zigzag coils, wire thickness + tightness from k */}
        <polyline
          points={coilPoints.join(" ")}
          fill="none"
          stroke="#17233B"
          strokeWidth={wireWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* stretch annotation: from the natural-length line to the block */}
        <line
          x1={CX + coilHalfW + 22}
          y1={naturalEndY}
          x2={CX + coilHalfW + 22}
          y2={blockTopY}
          stroke="#17233B"
          strokeWidth="1"
        />
        <line
          x1={CX + coilHalfW + 18}
          y1={naturalEndY}
          x2={CX + coilHalfW + 26}
          y2={naturalEndY}
          stroke="#17233B"
          strokeWidth="1"
        />
        <line
          x1={CX + coilHalfW + 18}
          y1={blockTopY}
          x2={CX + coilHalfW + 26}
          y2={blockTopY}
          stroke="#17233B"
          strokeWidth="1"
        />
        <text
          x={CX + coilHalfW + 28}
          y={(naturalEndY + blockTopY) / 2 + 3}
          fontSize="10"
          fill="#17233B"
          className="font-mono"
        >
          x = {fmt(stretchCm, 1)} cm
        </text>

        {/* the hanging block: side = 38·√m px, so m is visible in its size */}
        <rect
          x={CX - blockSide / 2}
          y={blockTopY}
          width={blockSide}
          height={blockSide}
          rx="3"
          fill="#2563EB"
          stroke="#17233B"
          strokeWidth="1.5"
        />
        <text
          x={CX}
          y={blockBottomY + 15}
          fontSize="11"
          fill="#17233B"
          textAnchor="middle"
          className="font-mono"
        >
          {fmt(m, 1)} kg
        </text>
      </svg>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Slider
          label="স্প্রিং ধ্রুবক k"
          value={k}
          min={20}
          max={200}
          step={1}
          unit="N/m"
          onChange={setK}
        />
        <Slider
          label="ব্লকের ভর m"
          value={m}
          min={0.2}
          max={1.2}
          step={0.1}
          unit="kg"
          onChange={setM}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat
          label="সাম্য প্রসারণ x = mg/k"
          value={`${fmt(xEqM * 100, 1)} cm`}
          accent
        />
        <Stat label="এই মুহূর্তে বল F = kx" value={`${fmt(force)} N`} />
        <Stat label="সঞ্চিত শক্তি U = ½kx²" value={`${fmt(energy)} J`} />
        <Stat label="দোলনকাল T = 2π√(m/k)" value={`${fmt(period)} s`} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        ভর বাড়লে প্রসারণ বাড়ে, ঠিক mg/k অনুপাতে; k বাড়লে একই ভরে প্রসারণ কমে।
      </p>
    </div>
  );
}
