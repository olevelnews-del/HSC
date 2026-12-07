"use client";

import { useEffect, useRef, useState } from "react";
import { Slider, Stat, SubstLine, fmt } from "@/components/chapter5";
import { twoSpringsSeries, twoSpringsParallel } from "@/lib/physics";

/**
 * Home hero sim — the HSC two-spring problem, compact edition (it
 * replaced the much taller hanging spring-balance sim on 2026-12-06 at
 * the founder's request). Two springs, k1 and k2, one hanging mass m:
 *
 *  - SERIES (একের নিচে আরেকটা): the tension is mg in BOTH springs, so
 *    x1 = mg/k1, x2 = mg/k2 and the total stretch is the sum; the pair
 *    acts like one spring with 1/k = 1/k1 + 1/k2.
 *  - PARALLEL (পাশাপাশি): both springs stretch by the same x =
 *    mg/(k1 + k2) and the weight splits F1 = k1·x, F2 = k2·x.
 *
 * Physics is src/lib/physics.ts, mirroring python/work_energy.py
 * (two_springs_series / two_springs_parallel, verified in
 * python/test_physics.py). The scene draws extensions at a real scale
 * of 100 px per metre; only when the total stretch passes ~1 m — where
 * the implausible-value warning fires anyway — is the drawing
 * compressed proportionally to fit, and the warning says so.
 *
 * When a slider or the mode changes, the drawn springs settle to the
 * new lengths with a small damped-spring animation (the readouts and
 * the substitution always show the true target values immediately);
 * under prefers-reduced-motion the scene snaps straight to them. The
 * drawn mass block also grows with m — width and height scale with
 * √m, clamped to the scene — in both modes.
 */
type Mode = "series" | "parallel";

const L0_PX = 34; // drawn natural length of each spring
const PX_PER_M = 100; // scene scale for extensions
const VIEW_H = 230;
const CX = 180; // centre line (series) / midpoint (parallel)

const INITIAL = twoSpringsSeries(2, 100, 50);

/** Zigzag coil points for one spring, top at (cx, topY), drawn length lenPx. */
function coilPoints(
  cx: number,
  topY: number,
  lenPx: number,
  halfW: number,
  coils = 6,
): string {
  const pts: string[] = [`${cx},${topY}`];
  for (let i = 1; i < coils * 2; i++) {
    pts.push(
      `${cx + (i % 2 === 1 ? halfW : -halfW)},${topY + (lenPx / (coils * 2)) * i}`,
    );
  }
  pts.push(`${cx},${topY + lenPx}`);
  return pts.join(" ");
}

/** k made visible in the wire itself: stiffer → thicker wire, tighter coil. */
function wireFor(k: number) {
  const t = (k - 20) / 180;
  return { width: 1.6 + t * 1.4, halfW: 16 - t * 5 };
}

/** Spring constant label with a real subscript, placed left of a coil. */
function KLabel({
  x,
  y,
  sym,
  sub,
}: {
  x: number;
  y: number;
  sym: string;
  sub: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize="12"
      fill="#17233B"
      textAnchor="end"
      className="font-mono"
    >
      {sym}
      <tspan dy="3" fontSize="9">
        {sub}
      </tspan>
    </text>
  );
}

export default function TwoSpringSim() {
  const [mode, setMode] = useState<Mode>("series");
  const [k1, setK1] = useState(100);
  const [k2, setK2] = useState(50);
  const [m, setM] = useState(2);

  /* ---- physics (true values — readouts use these, never the animation) ---- */
  const ser = twoSpringsSeries(m, k1, k2);
  const par = twoSpringsParallel(m, k1, k2);
  const targetA = mode === "series" ? ser.x1 : par.x;
  const targetB = mode === "series" ? ser.x2 : par.x;

  /* ---- settle animation for the DRAWN extensions ---- */
  const [dispA, setDispA] = useState(INITIAL.x1);
  const [dispB, setDispB] = useState(INITIAL.x2);
  const dispRef = useRef({ a: INITIAL.x1, b: INITIAL.x2 });
  const velRef = useRef({ a: 0, b: 0 });
  const targetRef = useRef({ a: INITIAL.x1, b: INITIAL.x2 });
  targetRef.current = { a: targetA, b: targetB };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      dispRef.current = { ...targetRef.current };
      velRef.current = { a: 0, b: 0 };
      setDispA(targetRef.current.a);
      setDispB(targetRef.current.b);
      return;
    }
    let raf = 0;
    let last: number | null = null;
    const STIFF = 110;
    const DAMP = 14; // c^2 < 4*STIFF: slightly underdamped, settles in ~1 s
    const tick = (now: number) => {
      if (last === null) last = now;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = targetRef.current;
      const d = dispRef.current;
      const v = velRef.current;
      let settled = true;
      (["a", "b"] as const).forEach((key) => {
        const acc = STIFF * (t[key] - d[key]) - DAMP * v[key];
        v[key] += acc * dt;
        d[key] += v[key] * dt;
        if (Math.abs(t[key] - d[key]) > 0.0004 || Math.abs(v[key]) > 0.004)
          settled = false;
      });
      if (settled) {
        d.a = t.a;
        d.b = t.b;
        v.a = 0;
        v.b = 0;
      }
      setDispA(d.a);
      setDispB(d.b);
      if (!settled) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, k1, k2, m]);

  /* ---- drawing ---- */
  // Compression (proportional, so x1:x2 stays honest) only past the fit
  // budget — the same territory where the warning below fires.
  const totalTrue = mode === "series" ? ser.xTotal : par.x;
  const budgetPx = mode === "series" ? 96 : 128;
  const scale =
    totalTrue * PX_PER_M > budgetPx ? budgetPx / (totalTrue * PX_PER_M) : 1;
  const extA = dispA * PX_PER_M * scale;
  const extB = dispB * PX_PER_M * scale;
  const lenA = L0_PX + extA;
  const lenB = L0_PX + extB;
  const wire1 = wireFor(k1);
  const wire2 = wireFor(k2);
  // The block GROWS with the mass: width and height scale with √m (so
  // its face area tracks m), clamped so at m = 0.5 kg it is clearly
  // small and at m = 5 kg clearly large — but never wide or tall enough
  // to break the scene. It hangs from its top-centre hook, so the
  // spring attachment point is the same at every size.
  const blockW = Math.min(96, Math.max(44, 30 * Math.sqrt(m) + 20));
  const blockH = Math.min(40, Math.max(20, 11 * Math.sqrt(m) + 12));
  const massLabel = `${fmt(m, 1)} kg`;
  // Parallel springs share one bar, so they share one drawn length too
  // (the average of the two settle channels — identical at rest).
  const lenP = (lenA + lenB) / 2;

  const TOP = 16; // spring top line (below the ceiling bar)
  let sceneBottom: number;
  if (mode === "series") {
    sceneBottom = TOP + lenA + 7 + lenB + 6 + blockH;
  } else {
    sceneBottom = TOP + lenP + 8 + 8 + blockH;
  }
  const offY = Math.max(0, (VIEW_H - sceneBottom) / 2);

  const ceiling = (x1: number, x2: number) => (
    <>
      <rect x={x1} y={offY + 8} width={x2 - x1} height={7} fill="#17233B" />
      {Array.from({ length: Math.floor((x2 - x1) / 22) }).map((_, i) => (
        <line
          key={i}
          x1={x1 + 11 + i * 22}
          y1={offY + 8}
          x2={x1 + 5 + i * 22}
          y2={offY + 1}
          stroke="#17233B"
          strokeWidth="1.5"
        />
      ))}
    </>
  );

  const massBlock = (cx: number, topY: number) => (
    <>
      <rect
        x={cx - blockW / 2}
        y={topY}
        width={blockW}
        height={blockH}
        rx="3"
        fill="#2563EB"
        stroke="#17233B"
        strokeWidth="1.5"
      />
      <text
        x={cx}
        y={topY + blockH / 2 + 4}
        fontSize={blockW >= 56 ? 11 : 10}
        fill="#FFFFFF"
        textAnchor="middle"
        className="font-mono"
      >
        {massLabel}
      </text>
    </>
  );

  const warning =
    totalTrue > 1
      ? `প্রসারণ ${fmt(totalTrue)} m — এতটা টানলে আসল স্প্রিং হুকের সূত্রের সীমা ছাড়িয়ে ছিঁড়ে যেতে পারে। হিসাবটা সূত্র অনুযায়ী ঠিকই আছে, কিন্তু বাস্তবে এত নরম স্প্রিংয়ে এত ভারী ভর ঝোলানো যায় না — k বাড়িয়ে বা ভর কমিয়ে দেখো।${
          scale < 1
            ? " ছবিতে প্রসারণটা জায়গা অনুযায়ী সংকুচিত করে দেখানো হয়েছে।"
            : ""
        }`
      : undefined;

  return (
    <div className="lab-card p-4 sm:p-5">
      <p className="lab-label">সিমুলেশন · নিজে বদলে দেখো</p>
      <h4 className="mt-1 text-lg font-bold leading-snug">
        দুটো স্প্রিং জুড়লে প্রসারণ কত হয়?
      </h4>

      {/* Mode toggle — the joint decides the physics */}
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="স্প্রিং জোড়ার ধরন">
        <button
          type="button"
          onClick={() => setMode("series")}
          aria-pressed={mode === "series"}
          className={`rounded-md px-3.5 py-2 text-sm font-bold ${
            mode === "series"
              ? "bg-[#2563eb] text-white"
              : "border border-[#b9d2f2] bg-white text-[#1d4ed8] hover:border-[#2563eb]"
          }`}
        >
          একের নিচে আরেকটা (series)
        </button>
        <button
          type="button"
          onClick={() => setMode("parallel")}
          aria-pressed={mode === "parallel"}
          className={`rounded-md px-3.5 py-2 text-sm font-bold ${
            mode === "parallel"
              ? "bg-[#2563eb] text-white"
              : "border border-[#b9d2f2] bg-white text-[#1d4ed8] hover:border-[#2563eb]"
          }`}
        >
          পাশাপাশি (parallel)
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-4 sm:flex-row">
        {/* Scene */}
        <div className="shrink-0 sm:w-[54%]">
          <svg
            viewBox={`0 0 360 ${VIEW_H}`}
            className="w-full rounded-md border border-[#d9e6f5] bg-[#eaf2fd]"
            role="img"
            aria-label={
              mode === "series"
                ? "একের নিচে আরেকটা জোড়া দুটো স্প্রিংয়ে ঝুলন্ত ভর — প্রতিটা স্প্রিং নিজের প্রসারণ অনুযায়ী টানা"
                : "পাশাপাশি জোড়া দুটো স্প্রিং একই প্রসারণে একটা ভর ধরে আছে"
            }
          >
            {mode === "series" ? (
              <>
                {ceiling(100, 260)}
                <line
                  x1={CX}
                  y1={offY + 15}
                  x2={CX}
                  y2={offY + TOP}
                  stroke="#17233B"
                  strokeWidth="2"
                />
                <polyline
                  points={coilPoints(CX, offY + TOP, lenA, wire1.halfW)}
                  fill="none"
                  stroke="#17233B"
                  strokeWidth={wire1.width}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <KLabel x={CX - wire1.halfW - 8} y={offY + TOP + lenA / 2 + 4} sym="k" sub="1" />
                {/* connector plate between the two springs */}
                <rect
                  x={CX - 22}
                  y={offY + TOP + lenA}
                  width={44}
                  height={7}
                  fill="#17233B"
                />
                <polyline
                  points={coilPoints(CX, offY + TOP + lenA + 7, lenB, wire2.halfW)}
                  fill="none"
                  stroke="#17233B"
                  strokeWidth={wire2.width}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <KLabel x={CX - wire2.halfW - 8} y={offY + TOP + lenA + 7 + lenB / 2 + 4} sym="k" sub="2" />
                <line
                  x1={CX}
                  y1={offY + TOP + lenA + 7 + lenB}
                  x2={CX}
                  y2={offY + TOP + lenA + 7 + lenB + 6}
                  stroke="#17233B"
                  strokeWidth="2"
                />
                {massBlock(CX, offY + TOP + lenA + 7 + lenB + 6)}
              </>
            ) : (
              <>
                {ceiling(60, 300)}
                {[118, 242].map((cx, i) => {
                  const w = i === 0 ? wire1 : wire2;
                  const len = lenP;
                  return (
                    <g key={cx}>
                      <line
                        x1={cx}
                        y1={offY + 15}
                        x2={cx}
                        y2={offY + TOP}
                        stroke="#17233B"
                        strokeWidth="2"
                      />
                      <polyline
                        points={coilPoints(cx, offY + TOP, len, w.halfW)}
                        fill="none"
                        stroke="#17233B"
                        strokeWidth={w.width}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                      <KLabel x={cx - w.halfW - 8} y={offY + TOP + len / 2 + 4} sym="k" sub={String(i + 1)} />
                    </g>
                  );
                })}
                {/* shared bar both springs pull on */}
                <rect
                  x={78}
                  y={offY + TOP + lenP}
                  width={204}
                  height={8}
                  fill="#17233B"
                />
                {/* force split labels, just above the bar at each spring */}
                <text
                  x={118 - wire1.halfW - 8}
                  y={offY + TOP + lenP - 6}
                  fontSize="10.5"
                  fill="#C93A2E"
                  textAnchor="end"
                  className="font-mono"
                >
                  F₁ = {fmt(par.f1, 1)} N
                </text>
                <text
                  x={242 + wire2.halfW + 8}
                  y={offY + TOP + lenP - 6}
                  fontSize="10.5"
                  fill="#C93A2E"
                  textAnchor="start"
                  className="font-mono"
                >
                  F₂ = {fmt(par.f2, 1)} N
                </text>
                <line
                  x1={CX}
                  y1={offY + TOP + lenP + 8}
                  x2={CX}
                  y2={offY + TOP + lenP + 16}
                  stroke="#17233B"
                  strokeWidth="2"
                />
                {massBlock(CX, offY + TOP + lenP + 16)}
              </>
            )}
          </svg>
        </div>

        {/* Controls + readouts */}
        <div className="min-w-0 flex-1">
          <div className="grid gap-3">
            <Slider
              label="প্রথম স্প্রিং k₁"
              value={k1}
              min={20}
              max={200}
              step={5}
              unit="N/m"
              onChange={setK1}
            />
            <Slider
              label="দ্বিতীয় স্প্রিং k₂"
              value={k2}
              min={20}
              max={200}
              step={5}
              unit="N/m"
              onChange={setK2}
            />
            <Slider
              label="ঝোলানো ভর m"
              value={m}
              min={0.5}
              max={5}
              step={0.1}
              unit="kg"
              onChange={setM}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {mode === "series" ? (
              <>
                <Stat label="প্রসারণ x₁ (উপরের)" value={`${fmt(ser.x1 * 100, 1)} cm`} />
                <Stat label="প্রসারণ x₂ (নিচের)" value={`${fmt(ser.x2 * 100, 1)} cm`} />
                <Stat
                  label="মোট প্রসারণ x₁ + x₂"
                  value={`${fmt(ser.xTotal * 100, 1)} cm`}
                  accent
                />
                <Stat label="সমতুল্য ধ্রুবক k" value={`${fmt(ser.kEq, 1)} N/m`} />
              </>
            ) : (
              <>
                <Stat
                  label="প্রসারণ x (দুটোতেই সমান)"
                  value={`${fmt(par.x * 100, 1)} cm`}
                  accent
                />
                <Stat label="সমতুল্য ধ্রুবক k" value={`${fmt(par.kEq, 0)} N/m`} />
                <Stat label="বল F₁ = k₁x" value={`${fmt(par.f1, 1)} N`} />
                <Stat label="বল F₂ = k₂x" value={`${fmt(par.f2, 1)} N`} />
              </>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#33506e]">
            {mode === "series"
              ? "series-এ দুটো স্প্রিংয়েই টান একই — পুরো mg। তাই নরম স্প্রিংটা (ছোট k) বেশি বাড়ে, আর জোড়াটা যেকোনো একটা স্প্রিংয়ের চেয়েও নরম হয়ে যায়।"
              : "parallel-এ প্রসারণ দুটোতেই সমান, কিন্তু বল ভাগ হয়ে যায় — শক্ত স্প্রিংটা (বড় k) বেশি অংশ নেয়। F₁ + F₂ মিলিয়ে ঠিক mg হয় কিনা রিডআউটে মেলাও।"}
          </p>
        </div>
      </div>

      <SubstLine
        formula={
          mode === "series"
            ? "1/k = 1/k₁ + 1/k₂ · x = mg/k"
            : "k = k₁ + k₂ · x = mg/k"
        }
        lines={
          mode === "series"
            ? [
                `1/k = 1/${k1} + 1/${k2} → k = ${fmt(ser.kEq, 1)} N/m`,
                `x₁ = mg/k₁ = ${fmt(m, 1)} × 9.8 / ${k1} = ${fmt(ser.x1 * 100, 1)} cm`,
                `x₂ = mg/k₂ = ${fmt(m, 1)} × 9.8 / ${k2} = ${fmt(ser.x2 * 100, 1)} cm`,
                `x = x₁ + x₂ = ${fmt(ser.x1 * 100, 1)} + ${fmt(ser.x2 * 100, 1)} = ${fmt(ser.xTotal * 100, 1)} cm`,
              ]
            : [
                `k = k₁ + k₂ = ${k1} + ${k2} = ${fmt(par.kEq, 0)} N/m`,
                `x = mg/k = ${fmt(m, 1)} × 9.8 / ${fmt(par.kEq, 0)} = ${fmt(par.x * 100, 1)} cm`,
                `F₁ = k₁x = ${k1} × ${fmt(par.x, 3)} = ${fmt(par.f1, 1)} N`,
                `F₂ = k₂x = ${k2} × ${fmt(par.x, 3)} = ${fmt(par.f2, 1)} N · F₁ + F₂ = ${fmt(par.f1 + par.f2, 1)} N = mg ✓`,
              ]
        }
        warning={warning}
      />
    </div>
  );
}
