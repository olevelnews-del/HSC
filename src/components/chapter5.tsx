"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  workWithFriction,
  kineticEnergyJ,
  potentialEnergyJ,
  springForceN,
  springPotentialEnergyJ,
  fallingBodyState,
  heightWhereKeIsMultipleOfPe,
  powerFromForceVelocityW,
  wattsToHp,
  pumpPowerW,
} from "@/lib/physics";

export const fmt = (n: number, d = 2) =>
  n.toLocaleString("en-US", {
    maximumFractionDigits: d,
    minimumFractionDigits: 0,
  });

/* ---------- shared bits ---------- */

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-sm font-semibold">
        <span>{label}</span>
        <span className="border border-line bg-cream-2 px-2 py-0.5 font-mono text-sm">
          {fmt(value, step < 1 ? 2 : 0)} {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full"
      />
    </label>
  );
}

export function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`border px-3 py-2 ${accent ? "border-mustard bg-mustard/15" : "border-line bg-cream-2"}`}
    >
      <p className="text-xs font-bold text-navy/60">{label}</p>
      <p className="font-mono text-base font-bold leading-tight">{value}</p>
    </div>
  );
}

/** Handwritten-note style panel: paper card, ruled lines, marker highlight. */
export function NotePanel({
  id,
  step,
  title,
  children,
  prev,
  next,
  related,
}: {
  id: string;
  step: string;
  title: string;
  children: ReactNode;
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
  related?: { href: string; label: string };
}) {
  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-md border border-line bg-white p-5 pl-12 shadow-[5px_5px_0_0_#E3DCC8] sm:p-6 sm:pl-14"
      style={{
        backgroundImage:
          "linear-gradient(to right, transparent 0, transparent 39px, rgba(201,58,46,0.45) 39px, rgba(201,58,46,0.45) 40px, transparent 40px), repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(23,35,59,0.06) 28px)",
      }}
    >
      <p className="text-sm font-semibold text-mustard-deep">{step}</p>
      <h3 className="mt-1 text-xl font-bold leading-snug">{title}</h3>
      <div className="mt-3 space-y-2.5 text-base leading-relaxed">
        {children}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-dashed border-navy/15 pt-3 text-sm">
        {prev && (
          <Link
            href={prev.href}
            className="rounded-md border border-line bg-cream-2 px-3 py-1 font-semibold hover:bg-mustard/40"
          >
            ← {prev.label}
          </Link>
        )}
        {related && (
          <Link
            href={related.href}
            className="rounded-md border border-line bg-navy/5 px-3 py-1 font-semibold hover:bg-mustard/30"
          >
            সম্পর্কিত → {related.label}
          </Link>
        )}
        {next && (
          <Link
            href={next.href}
            className="ml-auto rounded-md bg-navy px-3 py-1 font-semibold text-cream hover:bg-navy-2"
          >
            {next.label} →
          </Link>
        )}
      </div>
    </div>
  );
}

export function Mark({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-sm bg-mustard/50 px-1 py-0.5 font-semibold text-inherit">
      {children}
    </mark>
  );
}

export function Tip({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-2 border-redpen px-3 py-1 text-base">
      <span className="annot mr-1">✎ মনে রাখো →</span> {children}
    </p>
  );
}

export function Warn({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-4 border-redpen bg-redpen/5 px-3 py-2 text-base">
      <span className="font-bold text-redpen">✗ যেখানে সবাই ভুল করে: </span>
      {children}
    </p>
  );
}

/** Formula-lab: the section's main formula taken apart symbol by symbol. */
export function FormulaLab({
  formula,
  rows,
  children,
}: {
  formula: string;
  rows: { sym: string; meaning: string; effect: string }[];
  children?: ReactNode;
}) {
  return (
    <div className="rounded-md border border-ink bg-navy p-5 text-cream sm:p-6">
      <p className="text-sm font-semibold text-mustard">সূত্রটা ভেঙে বোঝো</p>
      <p className="mt-2 text-center font-mono text-xl font-bold tracking-wide text-mustard sm:text-2xl">
        {formula}
      </p>
      <div className="mt-4 border-t border-cream/15">
        {rows.map((r) => (
          <div
            key={r.sym}
            className="border-b border-cream/15 px-1 py-2.5 text-sm leading-relaxed"
          >
            <span className="font-mono font-bold text-mustard">{r.sym}</span>
            <span className="text-cream/90"> — {r.meaning}। </span>
            <span className="text-cream/70">{r.effect}</span>
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}

function SimShell({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-md border border-line bg-white p-5 sm:p-6"
    >
      <p className="text-sm font-semibold text-mustard-deep">
        সিমুলেশন · নিজে বদলে দেখো
      </p>
      <h4 className="mt-1 text-lg font-bold">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/* ---------- 1) Work by an angled force (with friction toggle) ---------- */

export function WorkSim() {
  const [F, setF] = useState(40);
  const [theta, setTheta] = useState(30);
  const [s, setS] = useState(5);
  const [frictionOn, setFrictionOn] = useState(true);
  const [fk, setFk] = useState(8);

  const res = useMemo(
    () => workWithFriction(F, theta, s, frictionOn ? fk : 0),
    [F, theta, s, frictionOn, fk],
  );
  const rad = (theta * Math.PI) / 180;
  const blockX = 60 + Math.min(s, 12) * 16;
  const arrowLen = 30 + F * 0.9;

  return (
    <SimShell id="sim-work" title="কোণে টানা ব্লক — কাজ কত হবে?">
      <svg viewBox="0 0 340 130" className="w-full rounded-md border border-line bg-cream-2">
        <line
          x1="10"
          y1="105"
          x2="330"
          y2="105"
          stroke="#17233B"
          strokeWidth="2"
        />
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={i}
            x1={16 + i * 20}
            y1="105"
            x2={10 + i * 20}
            y2="113"
            stroke="#17233B"
            strokeWidth="1"
            opacity="0.4"
          />
        ))}
        <rect
          x={blockX}
          y="73"
          width="44"
          height="32"
          rx="3"
          fill="#E3A008"
          stroke="#17233B"
          strokeWidth="1.5"
        />
        <line
          x1={blockX + 44}
          y1="82"
          x2={blockX + 44 + arrowLen * Math.cos(rad)}
          y2={82 - arrowLen * Math.sin(rad)}
          stroke="#C93A2E"
          strokeWidth="2.5"
          markerEnd="url(#arrW)"
        />
        <line
          x1={blockX + 44}
          y1="82"
          x2={blockX + 44 + arrowLen}
          y2="82"
          stroke="#17233B"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text x={blockX + 52} y="98" fontSize="11" fill="#17233B">
          θ = {theta}°
        </text>
        <text
          x={blockX + 44 + arrowLen * Math.cos(rad) - 4}
          y={76 - arrowLen * Math.sin(rad)}
          fontSize="12"
          fontWeight="bold"
          fill="#C93A2E"
        >
          F
        </text>
        {frictionOn && (
          <>
            <line
              x1={blockX}
              y1="98"
              x2={blockX - 26}
              y2="98"
              stroke="#17233B"
              strokeWidth="2.5"
              markerEnd="url(#arrB)"
            />
            <text
              x={blockX - 34}
              y="90"
              fontSize="11"
              fontWeight="bold"
              fill="#17233B"
            >
              f
            </text>
          </>
        )}
        <defs>
          <marker
            id="arrW"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L7,3 L0,6 Z" fill="#C93A2E" />
          </marker>
          <marker
            id="arrB"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L7,3 L0,6 Z" fill="#17233B" />
          </marker>
        </defs>
      </svg>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Slider
          label="প্রযুক্ত বল F"
          value={F}
          min={5}
          max={100}
          unit="N"
          onChange={setF}
        />
        <Slider
          label="কোণ θ (বল ও সরণের মধ্যে)"
          value={theta}
          min={0}
          max={180}
          unit="°"
          onChange={setTheta}
        />
        <Slider
          label="সরণ s"
          value={s}
          min={1}
          max={12}
          unit="m"
          onChange={setS}
        />
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={frictionOn}
              onChange={(e) => setFrictionOn(e.target.checked)}
              className="h-4 w-4 accent-[#E3A008]"
            />
            ঘর্ষণ আছে (friction)
          </label>
          {frictionOn && (
            <div className="mt-2">
              <Slider
                label="ঘর্ষণ বল f"
                value={fk}
                min={0}
                max={30}
                unit="N"
                onChange={setFk}
              />
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="প্রযুক্ত বলের কাজ" value={`${fmt(res.appliedWork)} J`} />
        <Stat label="ঘর্ষণের কাজ" value={`${fmt(res.frictionWork)} J`} />
        <Stat label="নিট কাজ = ΔKE" value={`${fmt(res.netWork)} J`} accent />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        θ = 90° করে দেখো — কাজ <b>শূন্য</b>! θ 90° পেরোলেই কাজ ঋণাত্মক। আর ঘর্ষণের
        কাজ সবসময় ঋণাত্মক, কারণ ঘর্ষণ সবসময় গতির বিপরীতে। নিট কাজই বস্তুর গতিশক্তির
        পরিবর্তন (কাজ-শক্তি উপপাদ্য)।
      </p>
    </SimShell>
  );
}

/* ---------- 2) Spring energy ---------- */

export function SpringSim() {
  const [k, setK] = useState(200);
  const [xCm, setXCm] = useState(10);
  const x = xCm / 100;
  const force = springForceN(k, x);
  const energy = springPotentialEnergyJ(k, x);
  const coils = 9;
  const springW = 90 + xCm * 4.2;

  return (
    <SimShell id="sim-spring" title="স্প্রিং টানলে কত শক্তি জমে?">
      <svg viewBox="0 0 340 110" className="w-full rounded-md border border-line bg-cream-2">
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
          width="34"
          height="30"
          rx="3"
          fill="#E3A008"
          stroke="#17233B"
          strokeWidth="1.5"
        />
        <line
          x1={16 + springW + 34}
          y1="55"
          x2={16 + springW + 62}
          y2="55"
          stroke="#C93A2E"
          strokeWidth="2.5"
          markerEnd="url(#arrS)"
        />
        <text
          x={16 + springW + 40}
          y="45"
          fontSize="12"
          fontWeight="bold"
          fill="#C93A2E"
        >
          F
        </text>
        <text x="20" y="102" fontSize="11" fill="#17233B">
          x = {xCm} cm প্রসারণ
        </text>
        <defs>
          <marker
            id="arrS"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L7,3 L0,6 Z" fill="#C93A2E" />
          </marker>
        </defs>
      </svg>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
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
          label="প্রসারণ x"
          value={xCm}
          min={0}
          max={30}
          unit="cm"
          onChange={setXCm}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="টান বল F = kx" value={`${fmt(force)} N`} />
        <Stat label="সঞ্চিত শক্তি U = ½kx²" value={`${fmt(energy)} J`} accent />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        x দ্বিগুণ করে দেখো — বল দ্বিগুণ হলেও শক্তি হয় <b>চার গুণ</b> (x²-এর জন্য)।
        বোর্ডে এই স্কেলিংটাই বারবার আসে: সরণ দ্বিগুণ → কাজের বৃদ্ধি 300%।
      </p>
    </SimShell>
  );
}

/* ---------- 3) KE <-> PE conversion (falling body) ---------- */

export function EnergySim() {
  const [m, setM] = useState(2);
  const [H, setH] = useState(30);
  const [y, setY] = useState(10);
  const yy = Math.min(y, H);
  const st = fallingBodyState(m, H, yy);
  const total = Math.max(st.total, 0.0001);
  const kePct = (st.ke / total) * 100;
  const pePct = (st.pe / total) * 100;
  const ballCy = 18 + ((H - yy) / Math.max(H, 1)) * 150;
  const yStar = heightWhereKeIsMultipleOfPe(H, 2);

  return (
    <SimShell id="sim-energy" title="পড়ন্ত বস্তু — শক্তি রূপ বদলায়, হারায় না">
      <div className="flex gap-3">
        <svg
          viewBox="0 0 110 190"
          className="w-24 shrink-0 rounded-md border border-line bg-cream-2"
        >
          <line
            x1="8"
            y1="172"
            x2="102"
            y2="172"
            stroke="#17233B"
            strokeWidth="2"
          />
          <line
            x1="30"
            y1="14"
            x2="30"
            y2="172"
            stroke="#17233B"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.5"
          />
          <circle
            cx="30"
            cy={ballCy}
            r="11"
            fill="#E3A008"
            stroke="#17233B"
            strokeWidth="1.5"
          />
          <text x="48" y={ballCy + 4} fontSize="11" fill="#17233B">
            y = {fmt(yy, 0)} m
          </text>
          <text x="48" y="24" fontSize="10" fill="#17233B" opacity="0.7">
            H = {H} m
          </text>
        </svg>
        <div className="flex flex-1 items-end justify-center gap-6 rounded-md border border-line bg-cream-2 px-3 pb-3 pt-4">
          <div className="flex w-16 flex-col items-center gap-1">
            <div className="flex h-32 w-12 items-end overflow-hidden rounded-sm border border-line bg-white">
              <div
                className="w-full bg-navy transition-all"
                style={{ height: `${pePct}%` }}
              />
            </div>
            <p className="text-center text-xs font-bold">
              বিভব PE
              <br />
              {fmt(st.pe)} J
            </p>
          </div>
          <div className="flex w-16 flex-col items-center gap-1">
            <div className="flex h-32 w-12 items-end overflow-hidden rounded-sm border border-line bg-white">
              <div
                className="w-full bg-mustard transition-all"
                style={{ height: `${kePct}%` }}
              />
            </div>
            <p className="text-center text-xs font-bold">
              গতি KE
              <br />
              {fmt(st.ke)} J
            </p>
          </div>
          <div className="flex w-16 flex-col items-center gap-1">
            <div className="flex h-32 w-12 items-end overflow-hidden rounded-sm border border-line bg-white">
              <div
                className="w-full bg-redpen transition-all"
                style={{ height: "100%" }}
              />
            </div>
            <p className="text-center text-xs font-bold">
              মোট E<br />
              {fmt(st.total)} J
            </p>
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Slider
          label="ভর m"
          value={m}
          min={0.5}
          max={10}
          step={0.5}
          unit="kg"
          onChange={setM}
        />
        <Slider
          label="ফেলার উচ্চতা H"
          value={H}
          min={10}
          max={50}
          unit="m"
          onChange={(v) => {
            setH(v);
            if (y > v) setY(v);
          }}
        />
        <Slider
          label="বর্তমান উচ্চতা y"
          value={yy}
          min={0}
          max={H}
          unit="m"
          onChange={setY}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat
          label="এই মুহূর্তে বেগ v = √(2g(H−y))"
          value={`${fmt(st.speed)} m/s`}
        />
        <Stat
          label="যেখানে KE = 2 × PE"
          value={`y = H/3 = ${fmt(yStar)} m`}
          accent
        />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        y বদলালেও <b>মোট শক্তির বার একই থাকে</b> — এটাই শক্তির নিত্যতা। CQ-এর ঘ
        অংশে ঠিক এই হিসাবটাই দুই বিন্দুতে করে দেখাতে হয়। নিজে যাচাই করো: y ={" "}
        {fmt(yStar)} m-এ রাখলে KE ঠিক PE-এর দ্বিগুণ হয় কিনা।
      </p>
    </SimShell>
  );
}

/* ---------- 4) Power (two modes: W/t and F·v, with efficiency) ---------- */

export function PowerSim() {
  const [mode, setMode] = useState<"wt" | "fv">("wt");
  const [mass, setMass] = useState(1000);
  const [height, setHeight] = useState(100);
  const [time, setTime] = useState(60);
  const [eta, setEta] = useState(80);
  const [force, setForce] = useState(2450);
  const [vel, setVel] = useState(0.5);

  const pump = pumpPowerW(mass, height, time, eta);
  const pFv = powerFromForceVelocityW(force, vel);

  return (
    <SimShell id="sim-power" title="ক্ষমতা — একই কাজ, কম সময়ে মানে বেশি ক্ষমতা">
      <div className="flex gap-2">
        <button
          onClick={() => setMode("wt")}
          className={`rounded-md px-4 py-1.5 text-sm font-bold ${mode === "wt" ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
        >
          পাম্প মোড: P = mgh / t
        </button>
        <button
          onClick={() => setMode("fv")}
          className={`rounded-md px-4 py-1.5 text-sm font-bold ${mode === "fv" ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
        >
          ক্রেন মোড: P = F · v
        </button>
      </div>
      {mode === "wt" ? (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Slider
              label="পানির ভর m"
              value={mass}
              min={100}
              max={5000}
              step={100}
              unit="kg"
              onChange={setMass}
            />
            <Slider
              label="তোলার উচ্চতা h"
              value={height}
              min={5}
              max={120}
              unit="m"
              onChange={setHeight}
            />
            <Slider
              label="সময় t"
              value={time}
              min={10}
              max={300}
              step={5}
              unit="s"
              onChange={setTime}
            />
            <Slider
              label="দক্ষতা η"
              value={eta}
              min={30}
              max={100}
              unit="%"
              onChange={setEta}
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Stat
              label="দরকারি কাজ W = mgh"
              value={`${fmt(potentialEnergyJ(mass, height), 0)} J`}
            />
            <Stat
              label="কার্যকর ক্ষমতা"
              value={`${fmt(pump.usefulPower, 0)} W`}
            />
            <Stat
              label="মোটরের আসল ক্ষমতা"
              value={`${fmt(pump.requiredPower, 0)} W ≈ ${fmt(pump.requiredHp)} HP`}
              accent
            />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy/75">
            দক্ষতা 100%-এর কম হলে মোটরকে <b>বেশি</b> ক্ষমতা খরচ করতে হয় — ভাগটা হয়
            η দিয়ে। এখানে h হলো পানির ভারকেন্দ্র যতটা ওঠে; কুয়ার ক্ষেত্রে সেটা
            গভীরতার অর্ধেক — CQ-এর সবচেয়ে বড় ফাঁদ!
          </p>
        </>
      ) : (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Slider
              label="বল F (যেমন বোঝার ওজন mg)"
              value={force}
              min={100}
              max={10000}
              step={50}
              unit="N"
              onChange={setForce}
            />
            <Slider
              label="ধ্রুব বেগ v"
              value={vel}
              min={0.1}
              max={3}
              step={0.1}
              unit="m/s"
              onChange={setVel}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Stat label="ক্ষমতা P = Fv" value={`${fmt(pFv, 0)} W`} accent />
            <Stat label="অশ্বক্ষমতায়" value={`${fmt(wattsToHp(pFv))} HP`} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy/75">
            ধ্রুব বেগে বোঝা উঠলে ত্বরণ নেই, তাই টান বল = ওজন (mg)। বইয়ের উদাহরণ:
            250 kg বোঝা 0.1 m/s বেগে উঠলে ক্রেনের ক্ষমতা 2450 × 0.1 = <b>245 W</b>{" "}
            — স্লাইডার ওই মানে বসিয়ে যাচাই করো।
          </p>
        </>
      )}
    </SimShell>
  );
}

/* ---------- CQ practice (linked numbers) ---------- */

export function CqPractice() {
  // CQ-1 (pump pattern) — numbers update live with sliders
  const [depth, setDepth] = useState(12);
  const [mins, setMins] = useState(24);
  const radius = 1;
  const waterMass = 1000 * Math.PI * radius * radius * depth;
  const comH = depth / 2;
  const W = potentialEnergyJ(waterMass, comH);
  const t1 = mins * 60;
  const P1 = W / t1;
  const P2 = P1 + 746; // +1 HP pump
  const t2min = W / P2 / 60;
  const saved = mins - t2min;

  // CQ-2 (incline verdict) — fixed stimulus, computed live from the shared
  // falling-body model in lib/physics.ts (single source of truth)
  const L = 10,
    ang = 30,
    mm = 0.5;
  const hTop = L * Math.sin((ang * Math.PI) / 180);
  const vBottom = fallingBodyState(mm, hTop, 0).speed;
  const midH = hTop / 2;
  const vMid = fallingBodyState(mm, hTop, midH).speed;
  const eTop = potentialEnergyJ(mm, hTop);
  const eMid = potentialEnergyJ(mm, midH) + kineticEnergyJ(mm, vMid);

  // CQ-3 (falling verdict)
  const Hdrop = 30;
  const vGround = fallingBodyState(1, Hdrop, 0).speed;
  const yStar = heightWhereKeIsMultipleOfPe(Hdrop, 2);

  const Ans = ({ children }: { children: ReactNode }) => (
    <div className="mt-2 border border-line border-l-4 border-l-mustard bg-cream-2 px-4 py-3 text-sm leading-relaxed">
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ১ · প্যাটার্ন: পাম্প ও কুয়া (ক্ষমতা + দক্ষতা পরিবার)
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি পানিপূর্ণ কুয়ার গভীরতা <b>{depth} m</b> ও ব্যাস 2 m।
          একটি পাম্প <b>{mins} মিনিটে</b> কুয়াটিকে পানিশূন্য করতে পারে। (পানির ঘনত্ব
          1000 kg/m³, g = 9.8 m/s²)
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Slider
            label="কুয়ার গভীরতা (নিজে বদলাও — উত্তরও বদলাবে)"
            value={depth}
            min={6}
            max={24}
            unit="m"
            onChange={setDepth}
          />
          <Slider
            label="পাম্পের সময়"
            value={mins}
            min={10}
            max={40}
            unit="min"
            onChange={setMins}
          />
        </div>
        <p className="mt-3 font-semibold">
          গ. পাম্পটির কৃতকাজ ও ক্ষমতা নির্ণয় করো।
        </p>
        <Ans>
          পানির ভর, m = ρπr²h = 1000 × π × (1 m)² × {depth} m ={" "}
          <b>{fmt(waterMass, 0)} kg</b>। পানির ভারকেন্দ্র ওঠে গভীরতার অর্ধেক, h′ ={" "}
          {fmt(comH)} m (এই অর্ধেকটাই ফাঁদ!)।
          <br />
          কৃতকাজ, W = mgh′ = {fmt(waterMass, 0)} × 9.8 × {fmt(comH)} ={" "}
          <b>{fmt(W, 0)} J</b>
          <br />
          ক্ষমতা, P = W/t = {fmt(W, 0)} / {t1} s ={" "}
          <b>
            {fmt(P1, 0)} W ≈ {fmt(wattsToHp(P1))} HP
          </b>
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. ওই পাম্পের সঙ্গে আরও একটি 1 HP ক্ষমতার পাম্প যুক্ত করলে কত সময় সাশ্রয় হবে?
          গাণিতিক বিশ্লেষণসহ মতামত দাও।
        </p>
        <Ans>
          দুটি পাম্প একসঙ্গে চললে ক্ষমতা <b>যোগ</b> হয়: P<sub>মোট</sub> ={" "}
          {fmt(P1, 0)} + 746 = {fmt(P2, 0)} W। কাজ একই থাকায় নতুন সময় t′ = W/P
          <sub>মোট</sub> = <b>{fmt(t2min)} মিনিট</b>।
          <br />∴ সময় সাশ্রয় হবে {mins} − {fmt(t2min)} ={" "}
          <b>{fmt(saved)} মিনিট</b>। মতামত: কাজের পরিমাণ বদলায়নি, শুধু ক্ষমতা
          বেড়েছে বলেই সময় কমেছে — ক্ষমতা বাড়ানো মানেই একই কাজ দ্রুত করা।
        </Ans>
      </div>

      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ২ · প্যাটার্ন: হেলানো তল + নিত্যতার রায় (সবচেয়ে ঘন ঘন আসা CQ)
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> 0.5 kg ভরের একটি ব্লক ঘর্ষণহীন একটি হেলানো তলের শীর্ষ থেকে
          ছেড়ে দেওয়া হলো। তলটি অনুভূমিকের সঙ্গে 30° কোণে আনত এবং এর দৈর্ঘ্য 10 m।
        </p>
        <p className="mt-3 font-semibold">
          গ. ব্লকটি তলের পাদদেশে কত বেগে পৌঁছাবে?
        </p>
        <Ans>
          শীর্ষের উচ্চতা, h = L·sin30° = 10 × 0.5 = <b>{fmt(hTop)} m</b>। শক্তির
          নিত্যতা থেকে: ½mv² = mgh → v = √(2gh) = √(2 × 9.8 × {fmt(hTop)}) ={" "}
          <b>{fmt(vBottom)} m/s</b>। লক্ষ্য করো — উত্তর তলের দৈর্ঘ্য বা কোণের ওপর
          আলাদা করে নির্ভর করে না, শুধু <b>উচ্চতার</b> ওপর!
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. তলের ঠিক মাঝবিন্দুতে ব্লকটির মোট যান্ত্রিক শক্তি শীর্ষের মোট শক্তির সমান
          হবে কি না — গাণিতিক বিশ্লেষণের মাধ্যমে মতামত দাও।
        </p>
        <Ans>
          শীর্ষে: E = mgh = <b>{fmt(eTop)} J</b> (KE = 0)। মাঝবিন্দুতে উচ্চতা{" "}
          {fmt(midH)} m, বেগ v = √(2g(h − h<sub>মাঝ</sub>)) = {fmt(vMid)} m/s;
          PE = {fmt(potentialEnergyJ(mm, midH))} J, KE ={" "}
          {fmt(kineticEnergyJ(mm, vMid))} J, মোট = <b>{fmt(eMid)} J</b>।
          <br />
          দুটি সমান — সুতরাং <b>হ্যাঁ, সমান হবে</b>। কারণ তল ঘর্ষণহীন, কোনো
          অসংরক্ষণশীল বল কাজ করেনি; PE কমে ঠিক সেই পরিমাণ KE বেড়েছে। ঘর্ষণ থাকলে
          এই রায়টাই উল্টে যেত।
        </Ans>
      </div>

      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ৩ · প্যাটার্ন: পড়ন্ত বস্তু (Energy Sim-এর সঙ্গে মিলিয়ে দেখো)
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি বস্তুকে 30 m উঁচু ছাদ থেকে বিনা বাধায় পড়তে দেওয়া হলো।
        </p>
        <p className="mt-3 font-semibold">গ. বস্তুটি কত বেগে ভূমিতে আঘাত করবে?</p>
        <Ans>
          ½mv² = mgH → v = √(2 × 9.8 × 30) = <b>{fmt(vGround)} m/s</b>। ভর কেটে
          গেছে — ভূমিতে বেগ ভরের ওপর নির্ভর করে না।
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. পতনের পথে কোন উচ্চতায় বস্তুটির গতিশক্তি বিভব শক্তির দ্বিগুণ হবে? মতামতসহ
          বিশ্লেষণ করো।
        </p>
        <Ans>
          ধরি y উচ্চতায় KE = 2·PE। নিত্যতা থেকে: mgH = PE + KE = PE + 2PE = 3·mgy
          → y = H/3 = <b>{fmt(yStar)} m</b>। ওপরের Energy Simulation-এ H = 30
          বসিয়ে y = {fmt(yStar)} করে নিজে যাচাই করে নাও — KE-এর বারটা PE-এর ঠিক
          দ্বিগুণ লম্বা হবে।
        </Ans>
      </div>
    </div>
  );
}

/* ---------- MCQ quick check ---------- */

const MCQS: { q: string; options: string[]; answer: number; why: string }[] = [
  {
    q: "বল ও সরণের মধ্যবর্তী কোণ কত হলে কৃতকাজ সর্বোচ্চ হয়?",
    options: ["0°", "45°", "90°", "180°"],
    answer: 0,
    why: "W = Fs·cosθ; cosθ সবচেয়ে বড় (1) হয় θ = 0°-তে।",
  },
  {
    q: "20 N বল প্রয়োগে বস্তুর সরণ বলের সঙ্গে 60° কোণে 2 m হলে কৃতকাজ কত?",
    options: ["10 J", "20 J", "30 J", "40 J"],
    answer: 1,
    why: "W = 20 × 2 × cos60° = 40 × 0.5 = 20 J।",
  },
  {
    q: "একটি বস্তুর বেগ দ্বিগুণ করলে গতিশক্তি হবে —",
    options: ["দ্বিগুণ", "তিন গুণ", "চার গুণ", "অর্ধেক"],
    answer: 2,
    why: "KE = ½mv² — বেগের বর্গের সমানুপাতিক, তাই 2² = 4 গুণ।",
  },
  {
    q: "দুটি বস্তুর ভরবেগ সমান। কোনটির গতিশক্তি বেশি?",
    options: ["ভারীটির", "হালকাটির", "দুটোরই সমান", "বলা যায় না"],
    answer: 1,
    why: "K = P²/2m — P সমান হলে K, ভরের ব্যস্তানুপাতিক; হালকার KE বেশি।",
  },
  {
    q: "স্প্রিংয়ের প্রসারণ দ্বিগুণ করলে সঞ্চিত বিভব শক্তি বাড়ে —",
    options: ["100%", "200%", "300%", "400%"],
    answer: 2,
    why: "U = ½kx²; x দ্বিগুণ → U চার গুণ, অর্থাৎ বৃদ্ধি 300%। (বোর্ডের প্রিয় ফাঁদ!)",
  },
  {
    q: "h উচ্চতা থেকে পড়ন্ত বস্তুর ক্ষেত্রে ভূমি থেকে কত উচ্চতায় KE = PE হবে?",
    options: ["h/4", "h/3", "h/2", "2h/3"],
    answer: 2,
    why: "mgh = 2·mgy → y = h/2। (KE = 2PE হলে y = h/3 — দুটো গুলিয়ো না!)",
  },
  {
    q: "কোনটি অসংরক্ষণশীল বল?",
    options: ["অভিকর্ষ বল", "স্প্রিং বল", "তড়িৎ বল", "ঘর্ষণ বল"],
    answer: 3,
    why: "ঘর্ষণের কাজ পথের দৈর্ঘ্যের ওপর নির্ভর করে এবং বদ্ধ পথে শূন্য হয় না।",
  },
  {
    q: "একটি মোটর 200 W ক্ষমতায় চলে এবং এর দক্ষতা 70%। প্রতি সেকেন্ডে কার্যকর কাজ কত?",
    options: ["70 J", "140 J", "200 J", "286 J"],
    answer: 1,
    why: "কার্যকর ক্ষমতা = η × মোট ক্ষমতা = 0.7 × 200 = 140 W = প্রতি সেকেন্ডে 140 J।",
  },
];

export function McqQuiz() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = MCQS.filter((mc, i) => picked[i] === mc.answer).length;
  const done = Object.keys(picked).length;

  return (
    <div className="space-y-4">
      {MCQS.map((mc, i) => {
        const p = picked[i];
        return (
          <div key={i} className="rounded-md border border-line bg-white p-5">
            <p className="font-semibold">
              {i + 1}. {mc.q}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {mc.options.map((op, j) => {
                const isPicked = p === j;
                const isRight = mc.answer === j;
                let cls = "border border-line bg-cream-2 hover:bg-mustard/30";
                if (p !== undefined && isRight)
                  cls = "border border-mustard bg-mustard/25 font-bold";
                else if (isPicked) cls = "border border-redpen bg-redpen/10";
                return (
                  <button
                    key={j}
                    disabled={p !== undefined}
                    onClick={() =>
                      setPicked((prev) =>
                        prev[i] === undefined ? { ...prev, [i]: j } : prev,
                      )
                    }
                    className={`rounded-md px-3 py-2 text-left text-sm font-medium transition ${cls} ${p !== undefined ? "cursor-default" : ""}`}
                  >
                    {["ক", "খ", "গ", "ঘ"][j]}. {op}
                  </button>
                );
              })}
            </div>
            {p !== undefined && (
              <p
                className={`mt-3 border-l-4 px-3 py-2 text-sm ${p === mc.answer ? "border-l-mustard bg-mustard/10" : "border-l-redpen bg-redpen/5"}`}
              >
                {p === mc.answer ? "✓ ঠিক হয়েছে! " : "✗ হয়নি। "}
                {mc.why}
              </p>
            )}
          </div>
        );
      })}
      <div className="rounded-md border border-ink bg-navy p-5 text-cream">
        <p className="text-lg font-bold">
          তোমার স্কোর: <span className="mono text-mustard">{score} / {MCQS.length}</span>
          {done === MCQS.length &&
            (score === MCQS.length
              ? " — সব ঠিক!"
              : " — যেগুলো ভুল হলো, সংশ্লিষ্ট নোটটা আবার পড়ে সিমুলেশনে যাচাই করো।")}
        </p>
      </div>
    </div>
  );
}
