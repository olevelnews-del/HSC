"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import AnswerSim from "@/components/AnswerSim";
import {
  PredictBox,
  StepsBox,
  AssumpBox,
  SimDataTable,
  ShareSetupButton,
  useSimShare,
  urlNum,
} from "@/components/simstudy";
import { chapterMcqSims } from "@/lib/answersims";
import {
  workWithFriction,
  kineticEnergyJ,
  potentialEnergyJ,
  springForceN,
  springPotentialEnergyJ,
  fallingBodyState,
  fallingBodyStateV0,
  heightWhereKeIsMultipleOfPe,
  powerFromForceVelocityW,
  wattsToHp,
  pumpPowerW,
  speedAfterWork,
  springLaunchSpeedMs,
  springPeriodS,
  shmState,
  massFromPowerKg,
  outputPowerW,
  bulletPlanks,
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

/**
 * The founder's sim standard: every simulation shows (a) the formula it
 * runs on and (b) a LIVE SUBSTITUTION — the same formula with the current
 * slider values plugged in, ending in the computed result. The lines are
 * rebuilt from the sim's own state on every render, so they change as the
 * student drags the sliders. `warning` renders in red-pen style when the
 * current values are physically implausible for the scene.
 */
export function SubstLine({
  formula,
  lines,
  warning,
}: {
  formula: string;
  lines: string[];
  warning?: string;
}) {
  return (
    <div className="mt-4 border border-line bg-cream-2 px-4 py-3">
      <p className="leading-relaxed">
        <span className="annot mr-1">সূত্র →</span>
        <span className="font-mono font-bold">{formula}</span>
      </p>
      <p className="mt-2 text-xs font-bold text-navy/60">
        মান বসিয়ে দেখো — স্লাইডার বদলালেই এই হিসাবটাও বদলে যায়:
      </p>
      <div className="mt-1 space-y-1">
        {lines.map((l) => (
          <p key={l} className="font-mono text-sm leading-relaxed">
            {l}
          </p>
        ))}
      </div>
      {warning && (
        <p className="mt-3 border-l-4 border-redpen bg-redpen/5 px-3 py-2 text-sm leading-relaxed">
          <span className="font-bold text-redpen">✗ সাবধান: </span>
          {warning}
        </p>
      )}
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

/**
 * Micro-topic block inside a note (Stage 6): every distinct small topic
 * gets its own headed block — even if it is only 2–3 lines — so the note
 * reads like the student's own book, topic by topic. `id` gives the block
 * its own anchor; old in-note anchors keep working because they stay on
 * the elements inside the blocks. `seeAlso` links to the nearest relevant
 * simulation/CQ on the page when the block has no sim of its own.
 */
export function MicroTopic({
  id,
  title,
  children,
  seeAlso,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  seeAlso?: { href: string; label: string };
}) {
  return (
    <div id={id} className={id ? "scroll-mt-24" : undefined}>
      <h4 className="font-bold">
        <span aria-hidden className="mr-1.5 text-mustard-deep">
          —
        </span>
        {title}
      </h4>
      <div className="mt-1.5 space-y-2.5">{children}</div>
      {seeAlso && (
        <p className="mt-2">
          <Link
            href={seeAlso.href}
            className="annot text-base underline-offset-4 hover:underline"
          >
            → {seeAlso.label}
          </Link>
        </p>
      )}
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

export function Tip({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <p
      id={id}
      className={`border-l-2 border-redpen px-3 py-1 text-base ${id ? "scroll-mt-24" : ""}`}
    >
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
  id,
  formula,
  rows,
  children,
}: {
  id?: string;
  formula: string;
  rows: { sym: string; meaning: string; effect: string }[];
  children?: ReactNode;
}) {
  return (
    <div
      id={id}
      className={`rounded-md border border-ink bg-navy p-5 text-cream sm:p-6 ${id ? "scroll-mt-24" : ""}`}
    >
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

/* ---------- shared simulation playback: চালাও / থামাও / আবার শুরু ----------
   One rAF loop per sim: each sim owns a useSimLoopState and hands it to its
   SimShell, which renders the three buttons. The loop only ACCUMULATES
   time: `phase` (0..1, position inside one pass) advances while playing
   and wraps back to 0 at the end, so a playing sim repeats forever. Pause
   simply stops the accumulation — the scene is a pure function of
   (sliders, phase), so it freezes exactly where it was and Play resumes
   from that same phase. Restart zeroes the phase and plays. The loop does
   not advance while the tab is hidden or the sim is off-screen, and under
   prefers-reduced-motion it never runs (Play then just shows the
   completed frame statically; sliders still scrub the scene). Nothing
   autoplays: every sim opens on its starting frame. */

type SimLoop = {
  playing: boolean;
  phase: number;
  play: () => void;
  pause: () => void;
  restart: () => void;
  seek: (p: number) => void;
  rootRef: { current: HTMLDivElement | null };
};

export function useSimLoopState(durationMs: number): SimLoop {
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);
  const phaseRef = useRef(0);
  const visibleRef = useRef(true);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const setPhaseBoth = useCallback((p: number) => {
    phaseRef.current = p;
    setPhase(p);
  }, []);

  const isReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Track on-screen visibility so an off-screen sim does not advance.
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
      const dt = Math.min(now - last, 50); // clamp: no leap after a hidden tab
      last = now;
      if (!document.hidden && visibleRef.current && dt > 0) {
        let p = phaseRef.current + dt / durationMs;
        if (p >= 1) p %= 1; // loop: a finished pass starts over by itself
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
      setPhaseBoth(1); // static completed frame instead of motion
      return;
    }
    setPlaying(true);
  }, [setPhaseBoth]);

  const pause = useCallback(() => setPlaying(false), []);

  const restart = useCallback(() => {
    setPhaseBoth(0);
    if (!isReduced()) setPlaying(true);
  }, [setPhaseBoth]);

  const seek = useCallback(
    (p: number) => setPhaseBoth(Math.min(1, Math.max(0, p))),
    [setPhaseBoth],
  );

  return { playing, phase, play, pause, restart, seek, rootRef };
}

export function SimShell({
  id,
  title,
  loop,
  children,
  question,
  share,
}: {
  id: string;
  title: string;
  loop: SimLoop;
  children: ReactNode;
  /** Question-framed intro line (Physics Classroom pattern): the sim
   *  section opens with the student's own question, in the red pen. */
  question?: string;
  /** Show the "copy this setup's link" button (state lives in the URL). */
  share?: boolean;
}) {
  return (
    <div
      id={id}
      ref={loop.rootRef}
      className="scroll-mt-24 rounded-md border border-line bg-white p-5 sm:p-6"
    >
      <p className="text-sm font-semibold text-mustard-deep">
        সিমুলেশন · নিজে বদলে দেখো
      </p>
      <h4 className="mt-1 text-lg font-bold">{title}</h4>
      {question && <p className="annot mt-1.5 text-lg">{question}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={loop.play}
          disabled={loop.playing}
          className="rounded-md bg-navy px-4 py-1.5 text-sm font-bold text-cream hover:bg-navy-2 disabled:cursor-default disabled:opacity-40"
        >
          চালাও
        </button>
        <button
          type="button"
          onClick={loop.pause}
          disabled={!loop.playing}
          className="rounded-md border border-line bg-cream-2 px-4 py-1.5 text-sm font-bold hover:bg-mustard/40 disabled:cursor-default disabled:opacity-40"
        >
          থামাও
        </button>
        <button
          type="button"
          onClick={loop.restart}
          className="rounded-md border border-line bg-cream-2 px-4 py-1.5 text-sm font-bold hover:bg-mustard/40"
        >
          আবার শুরু
        </button>
        <span className="text-xs font-semibold text-navy/50" aria-live="polite">
          {loop.playing
            ? "চলছে — শেষ হলে নিজে নিজে আবার শুরু হবে"
            : loop.phase > 0
              ? "থেমে আছে — চালাও চাপলে ঠিক এখান থেকেই আবার চলবে"
              : "চালাও চাপলে অ্যানিমেশনটা লুপ আকারে চলতে থাকবে"}
        </span>
        {share && <ShareSetupButton />}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/* ---------- question presets + notes→questions jump strip ---------- */

/**
 * Preset buttons loaded with real question setups (bank items / book
 * examples). Pressing one sets the sliders to that question's values and
 * parks the animation at its starting frame — the student then presses
 * চালাও to watch the question's own scene.
 */
export function PresetRow({
  items,
}: {
  items: { label: string; apply: () => void }[];
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="annot text-base">প্রশ্নের মান বসাও →</span>
      {items.map((p) => (
        <button
          key={p.label}
          type="button"
          onClick={p.apply}
          className="rounded-md border border-line bg-cream-2 px-3 py-1 text-xs font-bold hover:bg-mustard/40"
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

/**
 * "এবার প্রশ্নে যাও" strip under each note: the reverse direction of the
 * questions' সম্পর্কিত অংশ links. Names the patterns this note feeds,
 * with real counts from the question bank.
 */
export function QuestionJump({
  lead,
  links,
}: {
  lead: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border border-line bg-cream-2 px-5 py-3.5">
      <p className="annot text-lg">এবার প্রশ্নে যাও →</p>
      <p className="max-w-xl text-sm leading-relaxed text-navy/75">{lead}</p>
      <div className="flex flex-wrap gap-2">
        {links.map((l) => (
          <Link
            key={l.href + l.label}
            href={l.href}
            className="rounded-md border border-line bg-white px-3 py-1 text-sm font-semibold hover:bg-mustard/40"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Worked example strip beside a sim: a real bank / book question, its
 * short solution, and (via `live`) a value read straight from the sim's
 * current state so the student can match the example against the scene.
 */
export function ExampleBox({
  source,
  problem,
  steps,
  live,
}: {
  source: string;
  problem: string;
  steps: string[];
  live?: ReactNode;
}) {
  return (
    <div className="mt-4 border border-line bg-paper-deep px-4 py-3">
      <p className="annot text-base">{source}</p>
      <p className="mt-1 font-semibold leading-relaxed">{problem}</p>
      <div className="mt-2 space-y-1 text-sm leading-relaxed text-navy/80">
        {steps.map((step) => (
          <p key={step}>{step}</p>
        ))}
      </div>
      {live && (
        <div className="mt-2 border-t border-line pt-2 text-sm leading-relaxed">
          {live}
        </div>
      )}
    </div>
  );
}

/* ---------- 1) Work by an angled force (with friction toggle) ---------- */

export function WorkSim() {
  const [mode, setMode] = useState<"pull" | "bullet">("pull");
  const [bm, setBm] = useState(10);
  const [bv, setBv] = useState(400);
  const [bE, setBE] = useState(400);
  const [F, setF] = useState(40);
  const [theta, setTheta] = useState(30);
  const [s, setS] = useState(5);
  const [frictionOn, setFrictionOn] = useState(true);
  const [fk, setFk] = useState(8);
  const [m, setM] = useState(2);
  const [u, setU] = useState(5);
  const loop = useSimLoopState(3000);
  const { phase } = loop;

  // Shareable setup: ?wk.F=40&wk.theta=30… restores these exact sliders.
  useSimShare(
    "wk",
    { mode, F, theta, s, fric: frictionOn ? 1 : 0, fk, m, u, bm, bv, bE },
    (raw) => {
      if (raw.mode === "pull" || raw.mode === "bullet") setMode(raw.mode);
      setF(urlNum(raw, "F", 40, 5, 100));
      setTheta(urlNum(raw, "theta", 30, 0, 180));
      setS(urlNum(raw, "s", 5, 1, 12));
      if (raw.fric !== undefined) setFrictionOn(raw.fric !== "0");
      setFk(urlNum(raw, "fk", 8, 0, 30));
      setM(urlNum(raw, "m", 2, 0.5, 20));
      setU(urlNum(raw, "u", 5, 0, 20));
      setBm(urlNum(raw, "bm", 10, 5, 50));
      setBv(urlNum(raw, "bv", 400, 100, 1200));
      setBE(urlNum(raw, "bE", 400, 100, 800));
      loop.seek(0);
    },
  );

  const res = useMemo(
    () => workWithFriction(F, theta, s, frictionOn ? fk : 0),
    [F, theta, s, frictionOn, fk],
  );
  const wouldStop = u * u + (2 * res.netWork) / m < 0;
  const vFinal = wouldStop ? 0 : speedAfterWork(m, u, res.netWork);
  const rad = (theta * Math.PI) / 180;
  // Constant net force → the block accelerates, so travel grows with t².
  const blockX = 60 + Math.min(s, 12) * 16 * phase * phase;
  const arrowLen = 30 + F * 0.9;

  // Bullet mode: every plank absorbs the same energy, so the bullet
  // penetrates KE / E_plank planks (decimal). The scene draws at most 8
  // planks; past that the bullet stops at the 8th plank's far edge and
  // the exact count lives in the readouts.
  const bMassKg = bm / 1000;
  const bKe = kineticEnergyJ(bMassKg, bv);
  const bPlanks = bulletPlanks(bMassKg, bv, bE);
  const bFrac = bPlanks - Math.floor(bPlanks);
  const bIsExact = Math.abs(bFrac) < 1e-9 || Math.abs(bFrac - 1) < 1e-9;
  const bDrawn = Math.max(1, Math.min(8, Math.ceil(bPlanks - 1e-9)));
  const bStopX = 150 + Math.min(bPlanks, 8) * 16;
  const bulletX = 30 + (bStopX - 30) * (1 - (1 - phase) * (1 - phase));

  return (
    <SimShell
      id="sim-work"
      title="কোণে টানা ব্লক — কাজ কত হবে?"
      loop={loop}
      share
      question="বল একই, সরণও একই — তবু কোণ বদলালেই কাজ কেন বদলে যায়?"
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("pull")}
          className={`rounded-md px-4 py-1.5 text-sm font-bold ${mode === "pull" ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
        >
          কোণে টানা ব্লক
        </button>
        <button
          type="button"
          onClick={() => setMode("bullet")}
          className={`rounded-md px-4 py-1.5 text-sm font-bold ${mode === "bullet" ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
        >
          গুলি ও তক্তা
        </button>
      </div>
      {mode === "bullet" ? (
        <>
          <svg viewBox="0 0 340 130" className="w-full rounded-md border border-line bg-cream-2">
            <line
              x1="10"
              y1="105"
              x2="330"
              y2="105"
              stroke="#17233B"
              strokeWidth="2"
            />
            {Array.from({ length: bDrawn }).map((_, i) => (
              <rect
                key={i}
                x={150 + i * 16}
                y="25"
                width="14"
                height="80"
                fill="#EFE8D8"
                stroke="#17233B"
                strokeWidth="1.5"
              />
            ))}
            <rect
              x={bulletX}
              y="61"
              width="14"
              height="6"
              fill="#C93A2E"
              stroke="#17233B"
              strokeWidth="1"
            />
            <path
              d={`M${bulletX + 14},61 L${bulletX + 20},64 L${bulletX + 14},67 Z`}
              fill="#C93A2E"
              stroke="#17233B"
              strokeWidth="1"
            />
            <text x="150" y="122" fontSize="11" fill="#17233B">
              প্রতিটি তক্তা 5 cm পুরু
            </text>
          </svg>
          <PresetRow
            items={[
              {
                label: "ব্যাংক F-108-এর মান: 10 g, 400 m/s, তক্তাপ্রতি 400 J",
                apply: () => {
                  setBm(10);
                  setBv(400);
                  setBE(400);
                  loop.seek(0);
                },
              },
              {
                label: "বেগ তিনগুণ: 1200 m/s",
                apply: () => {
                  setBv(1200);
                  loop.seek(0);
                },
              },
            ]}
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Slider
              label="গুলির ভর m"
              value={bm}
              min={5}
              max={50}
              step={1}
              unit="g"
              onChange={setBm}
            />
            <Slider
              label="বেগ v"
              value={bv}
              min={100}
              max={1200}
              step={50}
              unit="m/s"
              onChange={setBv}
            />
            <Slider
              label="প্রতি তক্তা শোষণ করে E"
              value={bE}
              min={100}
              max={800}
              step={50}
              unit="J"
              onChange={setBE}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Stat label="গতিশক্তি KE = ½mv²" value={`${fmt(bKe, 0)} J`} />
            <Stat label="ভেদ করা তক্তা" value={`${fmt(bPlanks)} টি`} accent />
            <Stat
              label="শেষ তক্তায় প্রবেশ"
              value={
                bIsExact ? "ঠিক ওই তক্তা পর্যন্ত" : `${fmt(bFrac * 5)} cm`
              }
            />
          </div>
          <SubstLine
            formula="KE = ½mv² · ভেদ করা তক্তা = KE ÷ E (প্রতিটি তক্তা)"
            lines={[
              `KE = ½ × ${fmt(bMassKg, 3)} × ${bv}² = ${fmt(bKe, 0)} J`,
              `তক্তা = ${fmt(bKe, 0)} ÷ ${bE} = ${fmt(bPlanks)} টি`,
            ]}
          />
          <ExampleBox
            source="উদাহরণ — ব্যাংকের প্রশ্ন F-108"
            problem="একটি রাইফেলের গুলি নির্দিষ্ট পুরুত্বের দুটি তক্তা ভেদ করতে পারে। গুলির বেগ তিনগুণ করা হলে অনুরূপ কয়টি তক্তা ভেদ করতে পারবে?"
            steps={[
              "ভেদক্ষমতা গতিশক্তির সমানুপাতিক, আর KE ∝ v²।",
              "বেগ তিনগুণ → KE নয়গুণ → তক্তা = 2 × 9 = 18টি।",
            ]}
            live={
              <>
                এখন রিডআউটে ভেদ করা তক্তা ={" "}
                <span className="font-mono font-bold">{fmt(bPlanks)} টি</span>{" "}
                — &quot;বেগ তিনগুণ&quot; প্রিসেট বসালেই{" "}
                <span className="font-mono">18</span>টি মিলবে।
              </>
            }
          />
          <StepsBox
            steps={[
              "শুধু বেগ v দ্বিগুণ করো — ভেদ করা তক্তা কত গুণ হলো দেখো (v²-এর খেলা)।",
              "বেগ আগের মানে ফিরিয়ে শুধু ভর m দ্বিগুণ করো — এবার তক্তা কত গুণ?",
              "প্রতি তক্তার শোষণ E দ্বিগুণ করো — তক্তার সংখ্যা অর্ধেক হয় কিনা যাচাই করো।",
            ]}
          />
          <AssumpBox
            items={[
              "প্রতিটি তক্তা ঠিক সমান পরিমাণ শক্তি শোষণ করে।",
              "গুলি সোজা পথেই চলে — তক্তার ভেতরে দিক বদলায় না, ঘোরে না।",
              "বাতাসের বাধা হিসাবের বাইরে; গুলির সব গতিশক্তিই তক্তা ভেদে খরচ হয়।",
            ]}
          />
        </>
      ) : (
        <>
      <PredictBox
        question="ঘর্ষণ বন্ধ রেখে কোণ θ 30° থেকে বাড়িয়ে 60° করলে বলের কাজ কী হবে?"
        options={["বাড়বে", "কমবে", "একই থাকবে"]}
        answer={1}
        compare={
          <>
            θ বাড়ালে cosθ কমে, তাই W = F·s·cosθ-ও কমে। θ = 90° বসিয়ে দেখো —
            কাজ ঠিক <span className="font-mono font-bold">0 J</span>।
          </>
        }
      />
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
      <PresetRow
        items={[
          {
            label: "বইয়ের উদাহরণ ৫.৬: 40 N, 30°, 5 m, ঘর্ষণ 8 N",
            apply: () => {
              setF(40);
              setTheta(30);
              setS(5);
              setFrictionOn(true);
              setFk(8);
              setM(2);
              setU(0);
              loop.seek(0);
            },
          },
          {
            label: "বোর্ড ধাঁচের MCQ: 20 N, 60°, 2 m",
            apply: () => {
              setF(20);
              setTheta(60);
              setS(2);
              setFrictionOn(false);
              setM(2);
              setU(0);
              loop.seek(0);
            },
          },
        ]}
      />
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
        <Slider
          label="ভর m"
          value={m}
          min={0.5}
          max={20}
          step={0.5}
          unit="kg"
          onChange={setM}
        />
        <Slider
          label="আদি বেগ u"
          value={u}
          min={0}
          max={20}
          step={0.5}
          unit="m/s"
          onChange={setU}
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
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="প্রযুক্ত বলের কাজ" value={`${fmt(res.appliedWork)} J`} />
        <Stat label="ঘর্ষণের কাজ" value={`${fmt(res.frictionWork)} J`} />
        <Stat label="নিট কাজ = ΔKE" value={`${fmt(res.netWork)} J`} accent />
        <Stat label="শেষ বেগ v" value={`${fmt(vFinal)} m/s`} />
      </div>
      <SubstLine
        formula="W = F·s·cosθ · W(net) = সব বলের কাজের যোগ = ΔK · v = √(u² + 2·W(net)/m)"
        lines={[
          `W(বল) = F·s·cosθ = ${F} × ${s} × cos${theta}° = ${fmt(res.appliedWork)} J`,
          frictionOn
            ? `W(ঘর্ষণ) = −f·s = −${fk} × ${s} = ${fmt(res.frictionWork)} J`
            : `W(ঘর্ষণ) = 0 J (ঘর্ষণ বন্ধ আছে)`,
          `W(net) = ${fmt(res.appliedWork)} + (${fmt(res.frictionWork)}) = ${fmt(res.netWork)} J`,
          `v = √(${fmt(u)}² + 2 × ${fmt(res.netWork)} / ${m}) = ${fmt(vFinal)} m/s`,
        ]}
        warning={
          wouldStop
            ? `এই মানগুলোতে নিট কাজ এতটাই ঋণাত্মক যে ব্লকটা ${s} m পৌঁছানোর আগেই থেমে যাবে — তাই শেষ বেগ 0 ধরা হয়েছে। ঘর্ষণ কমিয়ে বা বল বাড়িয়ে আবার দেখো।`
            : undefined
        }
      />
      <StepsBox
        steps={[
          "ঘর্ষণ বন্ধ রেখে শুধু θ বদলাও — 0°, 60°, 90°-তে বলের কাজ টেবিলে রাখো।",
          "θ = 30°-তে ফিরিয়ে শুধু F দ্বিগুণ করো — নিট কাজও দ্বিগুণ হয় কিনা দেখো।",
          "ঘর্ষণ চালু করে f ধীরে ধীরে বাড়াও — নিট কাজ কমতে কমতে কোন মানে থামার সতর্কবার্তা আসে খেয়াল করো।",
        ]}
      />
      <SimDataTable
        storageKey="kinetics-ch5-table-work"
        columns={["বল F (N)", "কোণ θ (°)", "সরণ s (m)", "ঘর্ষণ f (N)", "নিট কাজ (J)"]}
        current={[
          `${F}`,
          `${theta}`,
          `${s}`,
          `${frictionOn ? fk : 0}`,
          fmt(res.netWork),
        ]}
      />
      <ExampleBox
        source="উদাহরণ — বইয়ের প্রশ্ন (উদাহরণ ৫.৬)"
        problem="40 N বল 30° কোণে টেনে একটি ব্লককে 5 m সরানো হলো। ঘর্ষণ বল 8 N। নিট কাজ কত?"
        steps={[
          "বলের কাজ = F·s·cosθ = 40 × 5 × cos30° = 173.21 J",
          "ঘর্ষণের কাজ = −f·s = −8 × 5 = −40 J",
          "নিট কাজ = 173.21 − 40 = 133.21 J",
        ]}
        live={
          <>
            রিডআউটে এখন নিট কাজ ={" "}
            <span className="font-mono font-bold">{fmt(res.netWork)} J</span>{" "}
            — প্রিসেট বসালেই <span className="font-mono">133.21 J</span>{" "}
            মিলবে।
          </>
        }
      />
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        θ = 90° করে দেখো — কাজ <b>শূন্য</b>! θ 90° পেরোলেই কাজ ঋণাত্মক। আর ঘর্ষণের
        কাজ সবসময় ঋণাত্মক, কারণ ঘর্ষণ সবসময় গতির বিপরীতে। নিট কাজই বস্তুর গতিশক্তির
        পরিবর্তন (কাজ-শক্তি উপপাদ্য)।
      </p>
      <AssumpBox
        items={[
          "তলটি অনুভূমিক, আর ঘর্ষণ বল ধ্রুব — বেগের ওপর নির্ভর করে না।",
          "বলটি সারাক্ষণ একই মানে ও একই কোণে টানে।",
          "ব্লকটিকে কণা ধরা হয়েছে — ঘোরে না, উল্টেও যায় না।",
        ]}
      />
        </>
      )}
    </SimShell>
  );
}

/* ---------- 2) Spring energy ---------- */

export function SpringSim() {
  const [k, setK] = useState(200);
  const [xCm, setXCm] = useState(10);
  const [m, setM] = useState(1);
  const loop = useSimLoopState(3600);

  // Shareable setup: ?sp.k=200&sp.x=10&sp.m=1 restores these exact sliders.
  useSimShare("sp", { k, x: xCm, m }, (raw) => {
    setK(urlNum(raw, "k", 200, 20, 1000));
    setXCm(urlNum(raw, "x", 10, 0, 30));
    setM(urlNum(raw, "m", 1, 0.1, 5));
    loop.seek(0);
  });
  // One pass = stretch from natural length to the slider's extension and
  // back; force/energy readouts follow the extension actually on screen.
  const extCm = xCm * Math.sin(Math.PI * loop.phase);
  const x = extCm / 100;
  const force = springForceN(k, x);
  const energy = springPotentialEnergyJ(k, x);
  const coils = 9;
  const springW = 90 + extCm * 4.2;

  return (
    <SimShell
      id="sim-spring"
      title="স্প্রিং টানলে কত শক্তি জমে?"
      loop={loop}
      share
      question="স্প্রিং দ্বিগুণ টানলে জমা শক্তিও কি ঠিক দ্বিগুণ হয়?"
    >
      <PredictBox
        question="প্রসারণ x দ্বিগুণ করলে সঞ্চিত শক্তি U কত গুণ হবে?"
        options={["দ্বিগুণ", "তিন গুণ", "চার গুণ"]}
        answer={2}
        compare={
          <>
            U = ½kx² — x-এর বর্গের সঙ্গে বাড়ে। x দ্বিগুণ করে U-এর রিডআউটটা
            আগের মানের সঙ্গে মেলাও: ঠিক{" "}
            <span className="font-mono font-bold">4 গুণ</span>।
          </>
        }
      />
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
          x = {fmt(extCm, 1)} cm প্রসারণ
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
      <PresetRow
        items={[
          {
            label: "বোর্ড MCQ: 5 N টানে 10 cm (k বের করো)",
            apply: () => {
              setK(50);
              setXCm(10);
              setM(1);
              loop.seek(0);
            },
          },
          {
            label: "বইয়ের উদাহরণ ৫.৯: k = 300 N/m, x = 12 cm",
            apply: () => {
              setK(300);
              setXCm(12);
              setM(1);
              loop.seek(0);
            },
          },
        ]}
      />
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
          label="সর্বোচ্চ প্রসারণ x"
          value={xCm}
          min={0}
          max={30}
          unit="cm"
          onChange={setXCm}
        />
        <Slider
          label="ব্লকের ভর m"
          value={m}
          min={0.1}
          max={5}
          step={0.1}
          unit="kg"
          onChange={setM}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="টান বল F = kx" value={`${fmt(force)} N`} />
        <Stat label="সঞ্চিত শক্তি U = ½kx²" value={`${fmt(energy)} J`} accent />
        <Stat
          label="ছেড়ে দিলে সাম্যাবস্থানে বেগ v = x√(k/m) (সর্বোচ্চ প্রসারণ x-এ)"
          value={`${fmt(springLaunchSpeedMs(k, xCm / 100, m))} m/s`}
        />
        <Stat
          label="দোলনকাল T = 2π√(m/k)"
          value={`${fmt(springPeriodS(m, k))} s`}
        />
      </div>
      <SubstLine
        formula="F = kx · U = ½kx² · v = x√(k/m) · T = 2π√(m/k)"
        lines={[
          `এখন পর্দায় প্রসারণ x = ${fmt(x, 3)} m (সর্বোচ্চ ${fmt(xCm / 100, 2)} m)`,
          `F = kx = ${k} × ${fmt(x, 3)} = ${fmt(force)} N`,
          `U = ½kx² = ½ × ${k} × ${fmt(x, 3)}² = ${fmt(energy)} J`,
        ]}
      />
      <StepsBox
        steps={[
          "k স্থির রেখে শুধু x দ্বিগুণ করো — U কত গুণ হলো টেবিলে রাখো।",
          "x আগের মানে ফিরিয়ে শুধু k দ্বিগুণ করো — এবার U-এর বদল আগের ধাপের সঙ্গে তুলনা করো।",
          "k আর x স্থির রেখে শুধু m বদলাও — U বদলায় না, কিন্তু দোলনকাল T বদলায়; দুটোই রিডআউটে দেখো।",
        ]}
      />
      <SimDataTable
        storageKey="kinetics-ch5-table-spring"
        columns={["k (N/m)", "প্রসারণ x (cm)", "সর্বোচ্চ বল F = kx (N)", "শক্তি U = ½kx² (J)"]}
        current={[
          `${k}`,
          `${xCm}`,
          fmt(springForceN(k, xCm / 100)),
          fmt(springPotentialEnergyJ(k, xCm / 100)),
        ]}
      />
      <ExampleBox
        source="উদাহরণ — বোর্ড প্রশ্ন (চট্টগ্রাম বোর্ড ২০১৯)"
        problem="কোনো স্প্রিংকে 5 N বল দ্বারা টেনে 10 cm প্রসারিত করা হলে, স্প্রিং ধ্রুবক কত? ওই প্রসারণে সঞ্চিত শক্তিই বা কত?"
        steps={[
          "k = F/x = 5 / 0.10 = 50 N/m",
          "U = ½kx² = ½ × 50 × 0.10² = 0.25 J",
        ]}
        live={
          <>
            এখন রিডআউটে F ={" "}
            <span className="font-mono font-bold">{fmt(force)} N</span>, U ={" "}
            <span className="font-mono font-bold">{fmt(energy)} J</span> —
            প্রিসেট (<span className="font-mono">k = 50, x = 10 cm</span>)
            বসিয়ে সর্বোচ্চ প্রসারণে মিলিয়ে দেখো।
          </>
        }
      />
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        x দ্বিগুণ করে দেখো — বল দ্বিগুণ হলেও শক্তি হয় <b>চার গুণ</b> (x²-এর জন্য)।
        বোর্ডে এই স্কেলিংটাই বারবার আসে: সরণ দ্বিগুণ → কাজের বৃদ্ধি 300%। আর
        CQ-তে &quot;সাম্যাবস্থানে বেগ কত&quot; মানেই এই হিসাব: টানা স্প্রিং ছেড়ে
        দিলে ½kx² পুরোটাই ½mv² হয়ে যায়, তাই v = x√(k/m)।
      </p>
      <AssumpBox
        items={[
          "স্প্রিংটি আদর্শ — নিজের ভর নেই, আর স্থিতিস্থাপক সীমার ভেতরেই টানা হয় (হুকের সূত্র সবসময় খাটে)।",
          "তল ঘর্ষণহীন — তাই ছেড়ে দিলে শক্তির কোনো অংশ তাপ হয়ে হারায় না।",
        ]}
      />
    </SimShell>
  );
}

/* ---------- 2b) SHM energy: KE <-> PE exchange in one oscillation ---------- */

export function ShmSim() {
  const [k, setK] = useState(20);
  const [m, setM] = useState(0.5);
  const [aCm, setACm] = useState(10);
  const loop = useSimLoopState(2600);

  // Shareable setup: ?shm.k=20&shm.m=0.5&shm.A=10 restores these sliders.
  useSimShare("shm", { k, m, A: aCm }, (raw) => {
    setK(urlNum(raw, "k", 20, 5, 100));
    setM(urlNum(raw, "m", 0.5, 0.1, 2));
    setACm(urlNum(raw, "A", 10, 2, 20));
    loop.seek(0);
  });
  // One loop = one full oscillation; the mass starts at the +A extreme.
  const A = aCm / 100;
  const x = A * Math.cos(2 * Math.PI * loop.phase);
  const st = shmState(k, m, A, x);
  const cx = 200;
  const pxPerCm = 4;
  const blockCx = cx + x * 100 * pxPerCm;
  const coils = 9;
  const springW = Math.max(blockCx - 18 - 22, 12);

  return (
    <SimShell
      id="sim-shm"
      title="দোলনে শক্তি রূপ বদলায় — যোগফল বদলায় না"
      loop={loop}
      share
      question="দোলনের মাঝপথে শক্তিটা কোথায় থাকে — গতিতে, নাকি স্প্রিংয়ে?"
    >
      <PredictBox
        question="ব্লকটা সাম্যাবস্থান (x = 0) পার হওয়ার মুহূর্তে কোন শক্তি সবচেয়ে বেশি?"
        options={["বিভব শক্তি U", "গতিশক্তি K", "দুটোই সমান"]}
        answer={1}
        compare={
          <>
            x = 0-তে স্প্রিং একটুও টানা নেই, তাই U = 0 — পুরো শক্তিই গতিশক্তি।
            বার দুটো সেদিকে খেয়াল রেখে আবার চালাও।
          </>
        }
      />
      <svg viewBox="0 0 340 120" className="w-full rounded-md border border-line bg-cream-2">
        <rect x="8" y="25" width="8" height="60" fill="#17233B" />
        <line x1="16" y1="92" x2="330" y2="92" stroke="#17233B" strokeWidth="1.5" />
        <line
          x1={cx - A * 100 * pxPerCm}
          y1="18"
          x2={cx - A * 100 * pxPerCm}
          y2="92"
          stroke="#C93A2E"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <line
          x1={cx + A * 100 * pxPerCm}
          y1="18"
          x2={cx + A * 100 * pxPerCm}
          y2="92"
          stroke="#C93A2E"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <line
          x1={cx}
          y1="18"
          x2={cx}
          y2="92"
          stroke="#17233B"
          strokeWidth="1"
          strokeDasharray="2 3"
          opacity="0.5"
        />
        {Array.from({ length: coils }).map((_, i) => {
          const x1 = 22 + (springW / coils) * i;
          const x2 = 22 + (springW / coils) * (i + 1);
          const yTop = i % 2 === 0 ? 42 : 68;
          const yBot = i % 2 === 0 ? 68 : 42;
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
          x={blockCx - 18}
          y="40"
          width="36"
          height="30"
          rx="3"
          fill="#E3A008"
          stroke="#17233B"
          strokeWidth="1.5"
        />
        <text x={cx} y="110" fontSize="11" fill="#17233B" textAnchor="middle">
          মাঝের ছেঁড়া রেখা = সাম্যাবস্থান (x = 0) · পাশের দুই লাল রেখা = প্রান্ত (±A)
        </text>
        <text x="20" y="110" fontSize="11" fill="#17233B">
          x = {fmt(x * 100, 1)} cm
        </text>
      </svg>
      <div className="mt-3 space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-28 shrink-0 text-xs font-bold text-navy/60">
            বিভব শক্তি U
          </span>
          <div className="h-3.5 flex-1 border border-line bg-white">
            <div
              className="h-full bg-mustard"
              style={{ width: `${st.total > 0 ? (st.pe / st.total) * 100 : 0}%` }}
            />
          </div>
          <span className="w-16 shrink-0 text-right font-mono text-sm font-bold">
            {fmt(st.pe, 3)} J
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-28 shrink-0 text-xs font-bold text-navy/60">
            গতিশক্তি K
          </span>
          <div className="h-3.5 flex-1 border border-line bg-white">
            <div
              className="h-full bg-navy"
              style={{ width: `${st.total > 0 ? (st.ke / st.total) * 100 : 0}%` }}
            />
          </div>
          <span className="w-16 shrink-0 text-right font-mono text-sm font-bold">
            {fmt(st.ke, 3)} J
          </span>
        </div>
        <p className="text-xs font-semibold text-navy/60">
          দুই বারের যোগফল সবসময় E = {fmt(st.total, 3)} J — একটা বাড়লে অন্যটা
          ঠিক ততটাই কমে।
        </p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Slider
          label="স্প্রিং ধ্রুবক k"
          value={k}
          min={10}
          max={100}
          step={5}
          unit="N/m"
          onChange={setK}
        />
        <Slider
          label="বস্তুর ভর m"
          value={m}
          min={0.2}
          max={2}
          step={0.1}
          unit="kg"
          onChange={setM}
        />
        <Slider
          label="বিস্তার A"
          value={aCm}
          min={4}
          max={16}
          step={1}
          unit="cm"
          onChange={setACm}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="মোট শক্তি E = ½kA² (ধ্রুব)" value={`${fmt(st.total, 3)} J`} accent />
        <Stat label="এখন বেগ v = ω√(A²−x²)" value={`${fmt(st.speed)} m/s`} />
        <Stat
          label="কৌণিক কম্পাঙ্ক ω = √(k/m)"
          value={`${fmt(st.omega)} rad/s`}
        />
        <Stat label="দোলনকাল T = 2π√(m/k)" value={`${fmt(springPeriodS(m, k))} s`} />
      </div>
      <SubstLine
        formula="E = ½kA² · U = ½kx² · K = E − U · v = ω√(A²−x²)"
        lines={[
          `ω = √(k/m) = √(${k} / ${m}) = ${fmt(st.omega)} rad/s`,
          `E = ½kA² = ½ × ${k} × ${fmt(A)}² = ${fmt(st.total, 3)} J — পুরো দোলনে এই মানটাই থাকে`,
          `এখন x = ${fmt(x, 3)} m → U = ½ × ${k} × (${fmt(x, 3)})² = ${fmt(st.pe, 3)} J`,
          `K = E − U = ${fmt(st.total, 3)} − ${fmt(st.pe, 3)} = ${fmt(st.ke, 3)} J`,
          `v = ω√(A²−x²) = ${fmt(st.omega)} × √(${fmt(A)}² − (${fmt(x, 3)})²) = ${fmt(st.speed)} m/s`,
        ]}
      />
      <StepsBox
        steps={[
          "চালাও চেপে একটা পূর্ণ দোলন দেখো — কোন অবস্থানে কোন বারটা ভরা থাকে, খেয়াল করো।",
          "শুধু বিস্তার A দ্বিগুণ করো — মোট শক্তি E কত গুণ হলো রিডআউটে দেখো (A²-এর খেলা)।",
          "A আগের মানে ফিরিয়ে শুধু m দ্বিগুণ করো — E একই থাকে, শুধু দোলন ধীর হয়; ω-এর রিডআউটে মেলাও।",
        ]}
      />
      <AssumpBox
        items={[
          "ঘর্ষণ আর বাতাসের বাধা নেই — তাই দোলন থামে না, মোট শক্তি কমেও না।",
          "স্প্রিং আদর্শ ও ভরহীন; গতি ঠিক সরল ছন্দিত: x = A·cos(ωt)।",
        ]}
      />
      <ExampleBox
        source="উদাহরণ — এই সিমের default মান (নোট ৫-এর হিসাব)"
        problem="0.5 kg ভরের বস্তু k = 20 N/m স্প্রিংয়ে 10 cm বিস্তার নিয়ে দুলছে। মোট শক্তি কত? সাম্যাবস্থান থেকে 6 cm দূরে বেগ কত?"
        steps={[
          "E = ½kA² = ½ × 20 × 0.10² = 0.10 J",
          "ω = √(k/m) = √(20 / 0.5) = 6.32 rad/s",
          "v = ω√(A²−x²) = 6.32 × √(0.10² − 0.06²) = 6.32 × 0.08 = 0.51 m/s",
          "ওই বিন্দুতে U = ½ × 20 × 0.06² = 0.036 J, K = 0.10 − 0.036 = 0.064 J",
        ]}
        live={
          <>
            সিমটা চালিয়ে ঠিক <span className="font-mono font-bold">x = 6 cm</span>{" "}
            মুহূর্তে থামাও — রিডআউটে U ={" "}
            <span className="font-mono font-bold">{fmt(st.pe, 3)} J</span>, K ={" "}
            <span className="font-mono font-bold">{fmt(st.ke, 3)} J</span> দেখা
            উচিত (default মানে)।
          </>
        }
      />
    </SimShell>
  );
}

/* ---------- 3) KE <-> PE conversion (falling body) ---------- */

export function EnergySim() {
  const [m, setM] = useState(2);
  const [H, setH] = useState(30);
  const [v0, setV0] = useState(0);
  const [n, setN] = useState(2);
  // One pass lasts the real fall time (with v0, from fallingBodyStateV0 at
  // y = 0); the height follows the real motion: distance fallen
  // d(t) = v0·t + ½gt² with t = phase × fallTime_total, so yy = H − d.
  // When v0 = 0 this reduces to y = H(1 − phase²) as before.
  const fallTimeTotal = fallingBodyStateV0(m, H, 0, v0).fallTime;
  const fallMs = Math.min(4000, Math.max(1200, fallTimeTotal * 1000));
  const loop = useSimLoopState(fallMs);

  // Shareable setup: ?en.m=2&en.H=30&en.v0=0&en.n=2 restores these sliders.
  useSimShare("en", { m, H, v0, n }, (raw) => {
    setM(urlNum(raw, "m", 2, 0.5, 10));
    setH(urlNum(raw, "H", 30, 5, 50));
    setV0(urlNum(raw, "v0", 0, 0, 20));
    setN(urlNum(raw, "n", 2, 1, 5));
    loop.seek(0);
  });
  const tNow = loop.phase * fallTimeTotal;
  const fallenNow = v0 * tNow + 0.5 * 9.8 * tNow * tNow;
  const yy = Math.max(0, H - fallenNow);
  const st =
    v0 > 0 ? fallingBodyStateV0(m, H, yy, v0) : fallingBodyState(m, H, yy);
  const timeToYy = fallingBodyStateV0(m, H, yy, v0).fallTime;
  const groundSpeed = fallingBodyStateV0(m, H, 0, v0).speed;
  const total = Math.max(st.total, 0.0001);
  const kePct = (st.ke / total) * 100;
  const pePct = (st.pe / total) * 100;
  const ballCy = 18 + ((H - yy) / Math.max(H, 1)) * 150;
  const yStar = heightWhereKeIsMultipleOfPe(H, n);
  const yStarCy = 18 + ((H - yStar) / Math.max(H, 1)) * 150;

  return (
    <SimShell
      id="sim-energy"
      title="পড়ন্ত বস্তু — শক্তি রূপ বদলায়, হারায় না"
      loop={loop}
      share
      question="পড়ন্ত বস্তুর বিভব শক্তি কমে যায় — সেই শক্তি যায় কোথায়?"
    >
      <PredictBox
        question="আদি বেগ শূন্য রেখে বস্তুটা ঠিক অর্ধেক উচ্চতায় (y = H/2) এলে গতিশক্তি আর বিভব শক্তির সম্পর্ক কী হবে?"
        options={["KE বেশি হবে", "PE বেশি হবে", "দুটোই সমান হবে"]}
        answer={2}
        compare={
          <>
            অর্ধেক পথে বিভব শক্তির ঠিক অর্ধেক গতিশক্তি হয়েছে — দুটোই মোটের
            অর্ধেক। থামাও চেপে y = H/2-তে বার দুটো মিলিয়ে দেখো।
          </>
        }
      />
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
          {v0 === 0 && (
            <>
              <line
                x1="8"
                y1={yStarCy}
                x2="102"
                y2={yStarCy}
                stroke="#C93A2E"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
              <text x="48" y={yStarCy - 3} fontSize="9" fill="#C93A2E">
                KE = {n}×PE
              </text>
            </>
          )}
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
      <PresetRow
        items={[
          {
            label: "CQ ৩-এর মান: 30 m ছাদ থেকে পতন",
            apply: () => {
              setH(30);
              setV0(0);
              setN(2);
              loop.seek(0);
            },
          },
          {
            label: "বোর্ড MCQ (আমের প্রশ্ন): H = 15 m — y = 5 m-এ KE = 2×PE",
            apply: () => {
              setH(15);
              setV0(0);
              setN(2);
              loop.seek(Math.sqrt(1 - 5 / 15));
            },
          },
          {
            label: "উদাহরণের মান: 2 kg, 30 m ছাদ, y = 10 m",
            apply: () => {
              setM(2);
              setH(30);
              setV0(0);
              setN(2);
              loop.seek(Math.sqrt(1 - 10 / 30));
            },
          },
        ]}
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {[1, 2, 3].map((nn) => (
          <button
            key={nn}
            type="button"
            onClick={() => setN(nn)}
            className={`rounded-md px-4 py-1.5 text-sm font-bold ${n === nn ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
          >
            KE = {nn === 1 ? "PE" : `${nn}×PE`}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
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
          onChange={setH}
        />
        <Slider
          label="আদি বেগ v₀"
          value={v0}
          min={0}
          max={15}
          step={0.5}
          unit="m/s"
          onChange={setV0}
        />
        <Slider
          label="বর্তমান উচ্চতা y"
          value={yy}
          min={0}
          max={H}
          unit="m"
          onChange={(v) =>
            loop.seek(
              fallTimeTotal > 0
                ? fallingBodyStateV0(m, H, v, v0).fallTime / fallTimeTotal
                : 0,
            )
          }
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Stat
          label={
            v0 > 0
              ? "এই মুহূর্তে বেগ v = √(v₀² + 2g(H−y))"
              : "এই মুহূর্তে বেগ v = √(2g(H−y))"
          }
          value={`${fmt(st.speed)} m/s`}
        />
        <Stat
          label="এই উচ্চতায় পৌঁছাতে সময়"
          value={`${fmt(timeToYy)} s`}
        />
        {v0 === 0 ? (
          <Stat
            label={`যেখানে KE = ${n} × PE`}
            value={`y = H/${n + 1} = ${fmt(yStar)} m`}
            accent
          />
        ) : (
          <Stat label="ভূমিতে বেগ" value={`${fmt(groundSpeed)} m/s`} accent />
        )}
      </div>
      <SubstLine
        formula={
          v0 > 0
            ? "E = ½mv₀² + mgH · PE = mgy · KE = E − PE"
            : "E = mgH · PE = mgy · KE = E − PE · v = √(2g(H−y))"
        }
        lines={[
          v0 > 0
            ? `E = ½ × ${m} × ${fmt(v0)}² + ${m} × 9.8 × ${H} = ${fmt(st.total)} J`
            : `E = mgH = ${m} × 9.8 × ${H} = ${fmt(st.total)} J`,
          `PE = mgy = ${m} × 9.8 × ${fmt(yy, 1)} = ${fmt(st.pe)} J`,
          `KE = E − PE = ${fmt(st.total)} − ${fmt(st.pe)} = ${fmt(st.ke)} J`,
        ]}
        warning={
          yy > H
            ? `উচ্চতা y (${fmt(yy, 1)} m) ফেলার উচ্চতা H (${H} m)-এর বেশি হতে পারে না।`
            : undefined
        }
      />
      <StepsBox
        steps={[
          "শুধু ভর m দ্বিগুণ করো — PE আর KE দুটোই দ্বিগুণ হয়, কিন্তু যেকোনো উচ্চতায় বেগ v একই থাকে; রিডআউটে মেলাও।",
          "m আগের মানে ফিরিয়ে শুধু H বদলাও — মাটিতে পৌঁছানোর বেগ √(2gH) হারে বদলায় কিনা দেখো।",
          "v₀ = 10 m/s দাও — মোট শক্তির বারটা এবার আগের চেয়ে লম্বা; অতিরিক্ত অংশটা কোথা থেকে এলো নিজে বলো।",
        ]}
      />
      <SimDataTable
        storageKey="kinetics-ch5-table-energy"
        columns={["ভর m (kg)", "উচ্চতা H (m)", "এখন উচ্চতা y (m)", "PE (J)", "KE (J)"]}
        current={[`${m}`, `${H}`, fmt(yy, 1), fmt(st.pe), fmt(st.ke)]}
      />
      <ExampleBox
        source="উদাহরণ — ছাদের প্রশ্ন (CQ ধাঁচ)"
        problem="2 kg ভরের একটি বস্তু 30 m উঁচু ছাদ থেকে ছেড়ে দেওয়া হলো। ভূমি থেকে 10 m উচ্চতায় বস্তুটির বিভব শক্তি ও গতিশক্তি কত?"
        steps={[
          "মোট শক্তি E = mgH = 2 × 9.8 × 30 = 588 J",
          "PE = mgy = 2 × 9.8 × 10 = 196 J",
          "KE = E − PE = 588 − 196 = 392 J",
        ]}
        live={
          <>
            এখন রিডআউটে PE ={" "}
            <span className="font-mono font-bold">{fmt(st.pe)} J</span>, KE ={" "}
            <span className="font-mono font-bold">{fmt(st.ke)} J</span> —
            &quot;উদাহরণের মান&quot; প্রিসেট বসালেই{" "}
            <span className="font-mono">196 J</span> ও{" "}
            <span className="font-mono">392 J</span> মিলবে।
          </>
        }
      />
      <p className="mt-3 text-sm leading-relaxed text-navy/75">
        y বদলালেও <b>মোট শক্তির বার একই থাকে</b> — এটাই শক্তির নিত্যতা। CQ-এর ঘ
        অংশে ঠিক এই হিসাবটাই দুই বিন্দুতে করে দেখাতে হয়। নিজে যাচাই করো: v₀ = 0
        রেখে y = {fmt(yStar)} m-এ রাখলে KE ঠিক PE-এর {fmt(n, 0)} গুণ হয় কিনা।
        আদি বেগ v₀ দিলে বস্তুটা আগেই গতিশক্তি নিয়ে নামে, তাই KE = n×PE-এর
        চিহ্নটা তখন আর খাটে না — তখন ভূমিতে বেগটাই দেখো।
      </p>
      <AssumpBox
        items={[
          "বাতাসের বাধা নেই — তাই পতনের সময় কোনো শক্তি তাপ হয়ে হারায় না, PE-এর পুরোটাই KE হয়।",
          "g = 9.8 m/s² ধ্রুব ধরা হয়েছে, উচ্চতার সঙ্গে বদলায় না।",
          "ভূমিকেই বিভব শক্তির শূন্য স্তর ধরা হয়েছে — PE সবসময় ভূমি থেকে মাপা।",
        ]}
      />
    </SimShell>
  );
}

/* ---------- 4) Power (two modes: W/t and F·v, with efficiency) ---------- */

export function PowerSim() {
  const [mode, setMode] = useState<"wt" | "fv">("wt");
  const [pumpSub, setPumpSub] = useState<"forward" | "reverse">("forward");
  const [mass, setMass] = useState(1000);
  const [height, setHeight] = useState(100);
  const [time, setTime] = useState(60);
  const [eta, setEta] = useState(80);
  const [revP, setRevP] = useState(2722);
  const [revEta, setRevEta] = useState(60);
  const [revTime, setRevTime] = useState(60);
  const [revHeight, setRevHeight] = useState(10);
  const [force, setForce] = useState(2450);
  const [vel, setVel] = useState(0.5);
  // One pass (5 s of screen time) = the whole job in pump mode; in crane
  // mode it stands for 5 s of steady lifting at the slider's velocity.
  const loop = useSimLoopState(5000);
  const q = loop.phase;

  // Shareable setup: ?pw.mode=wt&pw.m=1000… restores these exact sliders.
  useSimShare(
    "pw",
    { mode, sub: pumpSub, m: mass, h: height, t: time, eta, revP, revEta, revTime, revHeight, F: force, v: vel },
    (raw) => {
      if (raw.mode === "wt" || raw.mode === "fv") setMode(raw.mode);
      if (raw.sub === "forward" || raw.sub === "reverse") setPumpSub(raw.sub);
      setMass(urlNum(raw, "m", 1000, 100, 5000));
      setHeight(urlNum(raw, "h", 100, 5, 120));
      setTime(urlNum(raw, "t", 60, 10, 300));
      setEta(urlNum(raw, "eta", 80, 30, 100));
      setRevP(urlNum(raw, "revP", 2722, 100, 30000));
      setRevEta(urlNum(raw, "revEta", 60, 30, 100));
      setRevTime(urlNum(raw, "revTime", 60, 10, 300));
      setRevHeight(urlNum(raw, "revHeight", 10, 5, 120));
      setForce(urlNum(raw, "F", 2450, 100, 10000));
      setVel(urlNum(raw, "v", 0.5, 0.1, 3));
      loop.seek(0);
    },
  );

  const pump = pumpPowerW(mass, height, time, eta);
  const pFv = powerFromForceVelocityW(force, vel);
  const revMass = massFromPowerKg(revP, revEta, revTime, revHeight);
  const revWork = outputPowerW(revP, revEta) * revTime;
  const isReverse = mode === "wt" && pumpSub === "reverse";
  const animHeight = isReverse ? revHeight : height;
  const animTime = isReverse ? revTime : time;
  const animMass = isReverse ? revMass : mass;

  return (
    <SimShell
      id="sim-power"
      title="ক্ষমতা — একই কাজ, কম সময়ে মানে বেশি ক্ষমতা"
      loop={loop}
      share
      question="একই কাজ একজন ১ ঘণ্টায়, আরেকজন ১০ মিনিটে করলে তফাতটা ঠিক কোথায়?"
    >
      <PredictBox
        question="একই পরিমাণ পানি একই উচ্চতায়, কিন্তু অর্ধেক সময়ে তুললে দরকারি ক্ষমতা কী হবে?"
        options={["অর্ধেক হবে", "একই থাকবে", "দ্বিগুণ হবে"]}
        answer={2}
        compare={
          <>
            কাজ একই, সময় অর্ধেক — P = W/t, তাই ক্ষমতা দ্বিগুণ। পাম্প মোডে
            সময়টা অর্ধেক করে রিডআউটে মিলিয়ে দেখো।
          </>
        }
      />
      <PresetRow
        items={[
          {
            label: "ব্যাংকের প্রশ্ন: 1200 kg পানি, 100 m, প্রতি মিনিটে",
            apply: () => {
              setMode("wt");
              setPumpSub("forward");
              setMass(1200);
              setHeight(100);
              setTime(60);
              setEta(100);
              loop.seek(0);
            },
          },
          {
            label: "ব্যাংকের প্রশ্ন: 1000 kg, গড় উচ্চতা 10 m, η = 60%",
            apply: () => {
              setMode("wt");
              setPumpSub("forward");
              setMass(1000);
              setHeight(10);
              setTime(60);
              setEta(60);
              loop.seek(0);
            },
          },
          {
            label: "ব্যাংক F-118 উল্টো করে: 2722 W মোটর, η = 60%",
            apply: () => {
              setMode("wt");
              setPumpSub("reverse");
              setRevP(2722);
              setRevEta(60);
              setRevTime(60);
              setRevHeight(10);
              loop.seek(0);
            },
          },
          {
            label: "বইয়ের উদাহরণ ৫.২৫ (ক্রেন): 2450 N × 0.1 m/s",
            apply: () => {
              setMode("fv");
              setForce(2450);
              setVel(0.1);
              loop.seek(0);
            },
          },
        ]}
      />
      <div className="mt-4 flex gap-2">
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
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPumpSub("forward")}
              className={`rounded-md px-4 py-1.5 text-sm font-bold ${pumpSub === "forward" ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
            >
              ক্ষমতা বের করো
            </button>
            <button
              type="button"
              onClick={() => setPumpSub("reverse")}
              className={`rounded-md px-4 py-1.5 text-sm font-bold ${pumpSub === "reverse" ? "bg-navy text-cream" : "border border-line bg-cream-2"}`}
            >
              উল্টো হিসাব: ভর বের করো
            </button>
          </div>
          <svg viewBox="0 0 340 120" className="mt-4 w-full rounded-md border border-line bg-cream-2">
            <line x1="8" y1="106" x2="332" y2="106" stroke="#17233B" strokeWidth="2" />
            {/* well with water */}
            <rect x="18" y="66" width="56" height="40" fill="#FFFCF6" stroke="#17233B" strokeWidth="1.5" />
            <rect x="20" y="80" width="52" height="24" fill="#22304F" />
            {/* pipe up and across to the tank */}
            <path d="M46 80 V16 H244" fill="none" stroke="#17233B" strokeWidth="2" />
            {/* water parcel travelling up the pipe */}
            <rect x="41" y={74 - q * 56} width="10" height="10" fill="#E3A008" stroke="#17233B" strokeWidth="1" />
            {/* overhead tank filling with pumped water */}
            <rect x="244" y="12" width="82" height="46" fill="#FFFCF6" stroke="#17233B" strokeWidth="1.5" />
            <rect x="246" y={56 - q * 42} width="78" height={q * 42} fill="#22304F" />
            <text x="285" y="76" fontSize="11" fill="#17233B" textAnchor="middle">
              ট্যাংক
            </text>
            <text x="46" y="118" fontSize="11" fill="#17233B" textAnchor="middle">
              কুয়া
            </text>
          </svg>
          <p className="mt-2 font-mono text-sm">
            সময় {fmt(animTime * q, 0)} s · পানি উঠেছে {fmt(animHeight * q, 0)} m ·
            কাজ হয়েছে {fmt(potentialEnergyJ(animMass, animHeight) * q, 0)} J
          </p>
          {pumpSub === "forward" ? (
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
              <SubstLine
                formula="W = mgh · P(কার্যকর) = W ÷ t · P(মোটর) = P(কার্যকর) ÷ η"
                lines={[
                  `W = mgh = ${mass} × 9.8 × ${height} = ${fmt(potentialEnergyJ(mass, height), 0)} J`,
                  `P(কার্যকর) = ${fmt(potentialEnergyJ(mass, height), 0)} ÷ ${time} = ${fmt(pump.usefulPower, 0)} W`,
                  `P(মোটর) = ${fmt(pump.usefulPower, 0)} ÷ ${fmt(eta / 100)} = ${fmt(pump.requiredPower, 0)} W ≈ ${fmt(pump.requiredHp)} HP`,
                ]}
                warning={
                  eta > 100
                    ? `দক্ষতা η কখনো 100%-এর বেশি হতে পারে না — পাওয়া শক্তি দেওয়া শক্তির বেশি হওয়া অসম্ভব।`
                    : undefined
                }
              />
              <ExampleBox
                source="উদাহরণ — ব্যাংকের প্রশ্ন A-02"
                problem="একটি মোটর দ্বারা 100 m গভীর কুয়া থেকে প্রতি মিনিটে 1200 kg পানি উঠানো হয়। মোটরের ক্ষমতা নির্ণয় করো।"
                steps={[
                  "কাজ W = mgh = 1200 × 9.8 × 100 = 11,76,000 J",
                  "ক্ষমতা P = W/t = 11,76,000 / 60 = 19,600 W ≈ 26.27 HP",
                ]}
                live={
                  <>
                    রিডআউটে এখন মোটরের ক্ষমতা ={" "}
                    <span className="font-mono font-bold">
                      {fmt(pump.requiredPower, 0)} W ≈ {fmt(pump.requiredHp)}{" "}
                      HP
                    </span>{" "}
                    — প্রথম প্রিসেট বসালেই{" "}
                    <span className="font-mono">19,600 W</span> মিলবে।
                  </>
                }
              />
              <p className="mt-3 text-sm leading-relaxed text-navy/75">
                দক্ষতা 100%-এর কম হলে মোটরকে <b>বেশি</b> ক্ষমতা খরচ করতে হয় —
                ভাগটা হয় η দিয়ে। এখানে h হলো পানির ভারকেন্দ্র যতটা ওঠে; কুয়ার
                ক্ষেত্রে সেটা গভীরতার অর্ধেক — CQ-এর সবচেয়ে বড় ফাঁদ!
              </p>
            </>
          ) : (
            <>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Slider
                  label="মোটরের ক্ষমতা P"
                  value={revP}
                  min={100}
                  max={30000}
                  step={100}
                  unit="W"
                  onChange={setRevP}
                />
                <Slider
                  label="দক্ষতা η"
                  value={revEta}
                  min={30}
                  max={100}
                  unit="%"
                  onChange={setRevEta}
                />
                <Slider
                  label="সময় t"
                  value={revTime}
                  min={10}
                  max={300}
                  step={5}
                  unit="s"
                  onChange={setRevTime}
                />
                <Slider
                  label="তোলার উচ্চতা h"
                  value={revHeight}
                  min={5}
                  max={120}
                  unit="m"
                  onChange={setRevHeight}
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Stat
                  label="ওঠানো যাবে m = ηPt/(gh)"
                  value={`${fmt(revMass, 0)} kg (≈ ${fmt(revMass, 0)} লিটার পানি)`}
                  accent
                />
                <Stat
                  label="কার্যকর কাজ"
                  value={`${fmt(revWork, 0)} J`}
                />
              </div>
              <SubstLine
                formula="কার্যকর কাজ = η·P·t · m = ηPt ÷ (gh)"
                lines={[
                  `কার্যকর কাজ = ${fmt(revEta / 100)} × ${revP} × ${revTime} = ${fmt(revWork, 0)} J`,
                  `m = ${fmt(revWork, 0)} ÷ (9.8 × ${revHeight}) = ${fmt(revMass, 0)} kg`,
                ]}
                warning={
                  revEta > 100
                    ? `দক্ষতা η কখনো 100%-এর বেশি হতে পারে না — পাওয়া শক্তি দেওয়া শক্তির বেশি হওয়া অসম্ভব।`
                    : undefined
                }
              />
              <p className="mt-3 text-sm leading-relaxed text-navy/75">
                উল্টো প্রশ্নে ক্ষমতা দেওয়া থাকে, ভর বের করতে হয়: মোটরের কাজের
                মাত্র η অংশই পানি তোলায় লাগে, তাই m = ηPt/(gh)। পানির ক্ষেত্রে
                ভর যত kg, আয়তন তত লিটার (প্রায়)।
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <svg viewBox="0 0 340 120" className="mt-4 w-full rounded-md border border-line bg-cream-2">
            <line x1="8" y1="106" x2="332" y2="106" stroke="#17233B" strokeWidth="2" />
            {/* tower + jib */}
            <rect x="14" y="12" width="8" height="94" fill="#17233B" />
            <rect x="14" y="12" width="196" height="6" fill="#17233B" />
            {/* cable shortening as the load rises at constant v */}
            <line x1="182" y1="18" x2="182" y2={82 - q * 54} stroke="#17233B" strokeWidth="1.5" />
            <rect
              x="164"
              y={82 - q * 54}
              width="36"
              height="24"
              rx="3"
              fill="#E3A008"
              stroke="#17233B"
              strokeWidth="1.5"
            />
            <text x="182" y="118" fontSize="11" fill="#17233B" textAnchor="middle">
              বোঝা উঠছে ধ্রুব বেগে
            </text>
          </svg>
          <p className="mt-2 font-mono text-sm">
            সময় {fmt(5 * q, 1)} s · বোঝা উঠেছে {fmt(vel * 5 * q)} m · ক্ষমতা
            সারাক্ষণই {fmt(pFv, 0)} W
          </p>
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
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Stat label="ক্ষমতা P = Fv" value={`${fmt(pFv, 0)} W`} accent />
            <Stat label="অশ্বক্ষমতায়" value={`${fmt(wattsToHp(pFv))} HP`} />
            <Stat
              label="১ মিনিটে কাজ = P × 60"
              value={`${fmt(pFv * 60, 0)} J`}
            />
          </div>
          <SubstLine
            formula="P = F·v (ধ্রুব বেগে)"
            lines={[
              `P = F·v = ${force} × ${fmt(vel, 1)} = ${fmt(pFv, 0)} W`,
              `১ মিনিটে কাজ = P × t = ${fmt(pFv, 0)} × 60 = ${fmt(pFv * 60, 0)} J`,
            ]}
          />
          <p className="mt-3 text-sm leading-relaxed text-navy/75">
            ধ্রুব বেগে বোঝা উঠলে ত্বরণ নেই, তাই টান বল = ওজন (mg)। বইয়ের উদাহরণ:
            250 kg বোঝা 0.1 m/s বেগে উঠলে ক্রেনের ক্ষমতা 2450 × 0.1 = <b>245 W</b>{" "}
            — স্লাইডার ওই মানে বসিয়ে যাচাই করো।
          </p>
        </>
      )}
      <StepsBox
        steps={[
          "পাম্প মোডে ভর আর উচ্চতা স্থির রেখে শুধু সময় অর্ধেক করো — ক্ষমতা দ্বিগুণ হয় কিনা রিডআউটে দেখো।",
          "সময় আগের মানে ফিরিয়ে শুধু দক্ষতা η কমাও — কাজ একই থাকে, কিন্তু মোটরের আসল ক্ষমতা বাড়ে; দুটো রিডআউট আলাদা করে দেখো।",
          "ক্রেন মোডে (P = F·v) যাও — বল স্থির রেখে বেগ দ্বিগুণ করলে ক্ষমতাও ঠিক দ্বিগুণ হয় কিনা যাচাই করো।",
        ]}
      />
      <AssumpBox
        items={[
          "পাম্প সারাক্ষণ একই হারে পানি তোলে — শুরু-শেষের ত্বরণ হিসাবের বাইরে।",
          "পানির ঘনত্ব 1000 kg/m³ ধরা হয়েছে (আয়তন দিলে ভর = আয়তন × 1000)।",
          "দক্ষতা η পুরো কাজজুড়ে ধ্রুব — বাস্তবে তা লোডের সঙ্গে কিছুটা বদলায়।",
          "ক্রেন মোডে বোঝা ধ্রুব বেগে ওঠে, তাই টান বল ঠিক ওজনের (mg) সমান।",
        ]}
      />
    </SimShell>
  );
}

/**
 * Red-pen margin link under a question part: the teacher's pointer to the
 * exact note part (definition line, Formula Lab, example or simulation)
 * the question comes from. One link per part — the primary source only.
 */
export function RefLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <p className="mt-1.5">
      <Link
        href={href}
        className="annot text-base underline-offset-4 hover:underline"
      >
        → {children}
      </Link>
    </p>
  );
}

/* ---------- CQ practice (linked numbers) ---------- */

export function CqPractice() {
  // CQ-1 (pump pattern) — numbers update live with sliders; the well
  // scene drains as the loop plays
  const [depth, setDepth] = useState(12);
  const [mins, setMins] = useState(24);
  const cq1Loop = useSimLoopState(5200);
  const radius = 1;
  const waterMass = 1000 * Math.PI * radius * radius * depth;
  const comH = depth / 2;
  const W = potentialEnergyJ(waterMass, comH);
  const t1 = mins * 60;
  const P1 = W / t1;
  const P2 = P1 + 746; // +1 HP pump
  const t2min = W / P2 / 60;
  const saved = mins - t2min;

  // CQ-2 (incline verdict) — the stimulus numbers are sliders now; every
  // answer below is computed live from the shared falling-body model in
  // lib/physics.ts (single source of truth)
  const [L, setL] = useState(10);
  const [ang, setAng] = useState(30);
  const [mm, setMm] = useState(0.5);
  const cq2Loop = useSimLoopState(3400);
  const hTop = L * Math.sin((ang * Math.PI) / 180);
  const vBottom = fallingBodyState(mm, hTop, 0).speed;
  const midH = hTop / 2;
  const vMid = fallingBodyState(mm, hTop, midH).speed;
  const eTop = potentialEnergyJ(mm, hTop);
  const eMid = potentialEnergyJ(mm, midH) + kineticEnergyJ(mm, vMid);

  // CQ-3 (falling verdict) — drop height is a slider too
  const [Hdrop, setHdrop] = useState(30);
  const cq3Loop = useSimLoopState(3000);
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
        <p className="mono mt-1 text-xs text-navy/60">
          এই ধাঁচের প্রশ্ন বোর্ডে এসেছে — দিনাজপুর বোর্ড ২০১৯ (কুয়া + দুই
          পাম্প), রাজশাহী বোর্ড ২০১৯ (দুই পাম্প), ঢাকা বোর্ড ২০২০ (কুয়া-পাম্প
          তুলনা)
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
        <div ref={cq1Loop.rootRef} className="mt-3 border border-line bg-cream-2 p-3">
          <svg viewBox="0 0 320 110" className="w-full" role="img" aria-label="কুয়া থেকে পানি তোলার দৃশ্য">
            {(() => {
              const fullH = Math.min(64, 14 + depth * 2.2);
              const waterH = fullH * (1 - cq1Loop.phase * 0.92);
              return (
                <>
                  <line x1={70} y1={18} x2={70} y2={96} stroke="#17233B" strokeWidth={2} />
                  <line x1={118} y1={18} x2={118} y2={96} stroke="#17233B" strokeWidth={2} />
                  <rect x={72} y={96 - waterH} width={44} height={waterH} fill="#7FB3D5" opacity={0.8} />
                  <path d="M 118 26 L 226 26 L 226 48" fill="none" stroke="#17233B" strokeWidth={2} />
                  <rect x={52} y={10} width={30} height={14} fill="#E3A008" stroke="#17233B" />
                  <path d="M 212 48 L 240 48 L 234 68 L 218 68 Z" fill="none" stroke="#17233B" strokeWidth={1.5} />
                  <rect x={219} y={52 + cq1Loop.phase * 8} width={14} height={9} fill="#E3A008" stroke="#17233B" />
                  <line x1={8} y1={96} x2={312} y2={96} stroke="#17233B" strokeWidth={1.5} />
                  <text x={128} y={60} fontSize={11} fill="#17233B">
                    গভীরতা {depth} m — ভারকেন্দ্র ওঠে {fmt(comH)} m
                  </text>
                </>
              );
            })()}
          </svg>
          <div className="mt-1 flex gap-1.5 text-xs font-bold">
            <button type="button" onClick={cq1Loop.play} className="rounded border border-ink/30 px-2 py-1">চালাও</button>
            <button type="button" onClick={cq1Loop.pause} className="rounded border border-ink/30 px-2 py-1">থামাও</button>
            <button type="button" onClick={cq1Loop.restart} className="rounded border border-ink/30 px-2 py-1">আবার শুরু</button>
          </div>
        </div>
        <p className="mt-3 font-semibold">
          খ. কুয়ার পানি তোলার হিসাবে গভীরতার অর্ধেক নেওয়া হয় কেন? ব্যাখ্যা
          করো।
        </p>
        <RefLink href="#s7-pump">
          নোট ৭-এর এই অংশে আছে: পাম্পের তিন ধাপ — ভারকেন্দ্র ওঠে গভীরতার
          অর্ধেক
        </RefLink>
        <Ans>
          পানির প্রতিটি স্তরকে সমান উচ্চতায় উঠতে হয় না — ওপরের স্তরের পানি
          সামান্য ওঠে, একদম তলার পানি ওঠে পুরো গভীরতা। সব স্তরের{" "}
          <b>গড়</b> উত্থানটাই হলো পানির ভারকেন্দ্রের উত্থান, আর সেটা ঠিক
          গভীরতার <b>অর্ধেক</b>। কাজ যেহেতু ভারকেন্দ্রের উত্থান দিয়েই হিসাব
          হয়, তাই W = mg × (গভীরতা/২) — পুরো গভীরতা বসালে উত্তর দ্বিগুণ হয়ে
          যাবে।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. পাম্পটির কৃতকাজ ও ক্ষমতা নির্ণয় করো।
        </p>
        <RefLink href="#lab-power">
          নোট ৭-এর Formula Lab-এ: P = W/t — পাশের Power Simulation-এর পাম্প
          মোডেও এই হিসাবটাই
        </RefLink>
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
        <RefLink href="#sim-power">
          নোট ৭-এর পাশের Power Simulation-এ: ক্ষমতা বাড়ালে একই কাজে সময়
          কমে — নিজে বদলে দেখো
        </RefLink>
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
        <p className="mono mt-1 text-xs text-navy/60">
          এই ধাঁচের প্রশ্ন বোর্ডে এসেছে — কুমিল্লা বোর্ড ২০১৫ ও চট্টগ্রাম বোর্ড
          ২০২১ (দুই বিন্দুতে মোট শক্তির রায়), কুমিল্লা বোর্ড ২০১৯ (হেলানো তল)
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> {fmt(mm)} kg ভরের একটি ব্লক ঘর্ষণহীন একটি হেলানো তলের শীর্ষ থেকে
          ছেড়ে দেওয়া হলো। তলটি অনুভূমিকের সঙ্গে {ang}° কোণে আনত এবং এর দৈর্ঘ্য {L} m।
          <span className="text-navy/60"> (সংখ্যাগুলো বদলালে নিচের গ ও ঘ-এর উত্তরও বদলে যাবে।)</span>
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Slider label="তলের দৈর্ঘ্য L" value={L} min={4} max={20} unit="m" onChange={setL} />
          <Slider label="কোণ" value={ang} min={15} max={60} unit="°" onChange={setAng} />
          <Slider label="ব্লকের ভর" value={mm} min={0.1} max={2} step={0.1} unit="kg" onChange={setMm} />
        </div>
        <div ref={cq2Loop.rootRef} className="mt-3 border border-line bg-cream-2 p-3">
          <svg viewBox="0 0 320 110" className="w-full" role="img" aria-label="হেলানো তলে ব্লক নামার দৃশ্য">
            {(() => {
              const t = Math.tan((ang * Math.PI) / 180);
              const topY = Math.max(96 - t * 190, 16);
              const bx = 58 + cq2Loop.phase * cq2Loop.phase * 168;
              const by = 96 - t * (bx - 42) - 12;
              return (
                <>
                  <path d={`M 42 96 L 232 96 L 232 ${topY} Z`} fill="none" stroke="#17233B" strokeWidth={1.5} />
                  <g transform={`rotate(${-ang} ${bx} ${by})`}>
                    <rect x={bx - 11} y={by - 10} width={22} height={15} fill="#E3A008" stroke="#17233B" />
                  </g>
                  <line x1={8} y1={96} x2={312} y2={96} stroke="#17233B" strokeWidth={1.5} />
                  <text x={240} y={40} fontSize={11} fill="#17233B">
                    h = {fmt(hTop)} m → v = {fmt(vBottom)} m/s
                  </text>
                </>
              );
            })()}
          </svg>
          <div className="mt-1 flex gap-1.5 text-xs font-bold">
            <button type="button" onClick={cq2Loop.play} className="rounded border border-ink/30 px-2 py-1">চালাও</button>
            <button type="button" onClick={cq2Loop.pause} className="rounded border border-ink/30 px-2 py-1">থামাও</button>
            <button type="button" onClick={cq2Loop.restart} className="rounded border border-ink/30 px-2 py-1">আবার শুরু</button>
          </div>
        </div>
        <p className="mt-3 font-semibold">
          খ. ব্লকটির পাদদেশের বেগ তলের দৈর্ঘ্যের ওপর নির্ভর করে না কেন?
          ব্যাখ্যা করো।
        </p>
        <RefLink href="#s6-tip">
          নোট ৬-এর ✎ টিপসে: পাদদেশের বেগ v = √(2gh) — লাগে শুধু উচ্চতা
        </RefLink>
        <Ans>
          পাদদেশের বেগ আসে শক্তির নিত্যতা থেকে: ½mv² = mgh, অর্থাৎ v =
          √(2gh) — এখানে আছে শুধু <b>উল্লম্ব উচ্চতা</b> h। তল লম্বা হলে কোণ
          ছোট হয়, কিন্তু h একই থাকলে নামতে নামতে পাওয়া গতিশক্তিও একই।
          দৈর্ঘ্য শুধু <i>কতক্ষণে</i> পৌঁছাবে (সময়) সেটা বদলায়, শেষ বেগ
          বদলায় না।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. ব্লকটি তলের পাদদেশে কত বেগে পৌঁছাবে?
        </p>
        <RefLink href="#lab-incline">
          নোট ৬-এর Formula Lab-এ: h = s·sinα দিয়ে শীর্ষের উচ্চতা বের করা
        </RefLink>
        <Ans>
          শীর্ষের উচ্চতা, h = L·sin{ang}° = {L} × {fmt(Math.sin((ang * Math.PI) / 180))} = <b>{fmt(hTop)} m</b>। শক্তির
          নিত্যতা থেকে: ½mv² = mgh → v = √(2gh) = √(2 × 9.8 × {fmt(hTop)}) ={" "}
          <b>{fmt(vBottom)} m/s</b>। লক্ষ্য করো — উত্তর তলের দৈর্ঘ্য বা কোণের ওপর
          আলাদা করে নির্ভর করে না, শুধু <b>উচ্চতার</b> ওপর!
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. তলের ঠিক মাঝবিন্দুতে ব্লকটির মোট যান্ত্রিক শক্তি শীর্ষের মোট শক্তির সমান
          হবে কি না — গাণিতিক বিশ্লেষণের মাধ্যমে মতামত দাও।
        </p>
        <RefLink href="#s5">
          নোট ৫-এ: ঘ অংশের রেসিপি — দুই বিন্দুতে মোট শক্তি E মিলিয়ে দেখা
        </RefLink>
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
        <p className="mono mt-1 text-xs text-navy/60">
          এই ধাঁচের প্রশ্ন বোর্ডে এসেছে — সিলেট বোর্ড ২০১৯ (ভবন থেকে পড়ন্ত
          বস্তু), ঢাকা·দিনাজপুর·সিলেট·যশোর বোর্ড ২০১৮ (ছাদ থেকে ফেলা বল)
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি বস্তুকে {Hdrop} m উঁচু ছাদ থেকে বিনা বাধায় পড়তে দেওয়া হলো।
          <span className="text-navy/60"> (উচ্চতা বদলালে নিচের গ ও ঘ-এর উত্তরও বদলে যাবে।)</span>
        </p>
        <div className="mt-3">
          <Slider label="ছাদের উচ্চতা H" value={Hdrop} min={10} max={60} unit="m" onChange={setHdrop} />
        </div>
        <div ref={cq3Loop.rootRef} className="mt-3 border border-line bg-cream-2 p-3">
          <svg viewBox="0 0 320 110" className="w-full" role="img" aria-label="ছাদ থেকে পড়ন্ত বস্তুর দৃশ্য">
            {(() => {
              const y = 16 + cq3Loop.phase * cq3Loop.phase * 68;
              const yStarPx = 96 - (yStar / Math.max(Hdrop, 1)) * 80;
              return (
                <>
                  <line x1={52} y1={12} x2={52} y2={96} stroke="#17233B" strokeWidth={2} />
                  <line x1={52} y1={14} x2={150} y2={14} stroke="#17233B" strokeDasharray="3 3" />
                  <line x1={150} y1={yStarPx} x2={250} y2={yStarPx} stroke="#C93A2E" strokeDasharray="4 3" />
                  <text x={254} y={yStarPx + 4} fontSize={11} fill="#C93A2E">
                    y = {fmt(yStar)} m (KE = 2×PE)
                  </text>
                  <circle cx={110} cy={y} r={8} fill="#E3A008" stroke="#17233B" />
                  <line x1={8} y1={96} x2={312} y2={96} stroke="#17233B" strokeWidth={1.5} />
                </>
              );
            })()}
          </svg>
          <div className="mt-1 flex gap-1.5 text-xs font-bold">
            <button type="button" onClick={cq3Loop.play} className="rounded border border-ink/30 px-2 py-1">চালাও</button>
            <button type="button" onClick={cq3Loop.pause} className="rounded border border-ink/30 px-2 py-1">থামাও</button>
            <button type="button" onClick={cq3Loop.restart} className="rounded border border-ink/30 px-2 py-1">আবার শুরু</button>
          </div>
        </div>
        <p className="mt-3 font-semibold">
          খ. বস্তুটির ভূমিতে আঘাতের বেগ তার ভরের ওপর নির্ভর করে না কেন?
          ব্যাখ্যা করো।
        </p>
        <RefLink href="#lab-pe">
          নোট ৫-এর Formula Lab-এ: "পড়ার বেগে m কেটে যায়"
        </RefLink>
        <Ans>
          শক্তির নিত্যতা থেকে ½mv² = mgH — সমীকরণের <b>দুই পাশেই</b> m আছে,
          তাই m কেটে গিয়ে থাকে v = √(2gH)। ভারী বস্তুর বিভব শক্তিও বেশি,
          গতিশক্তির চাহিদাও ঠিক একই অনুপাতে বেশি — দুটো মিলে বেগে ভরের কোনো
          ভূমিকা থাকে না। (এটা বাধাহীন পতনের ক্ষেত্রে; বায়ুর বাধা থাকলে
          হালকা বস্তুতে তার প্রভাব বেশি পড়ে।)
        </Ans>
        <p className="mt-3 font-semibold">গ. বস্তুটি কত বেগে ভূমিতে আঘাত করবে?</p>
        <RefLink href="#sim-energy">
          নোট ৫-এর পাশের Energy Simulation-এ: y = 0 রাখলেই v = √(2gH) —
          নিজে দেখো
        </RefLink>
        <Ans>
          ½mv² = mgH → v = √(2 × 9.8 × {Hdrop}) = <b>{fmt(vGround)} m/s</b>। ভর কেটে
          গেছে — ভূমিতে বেগ ভরের ওপর নির্ভর করে না।
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. পতনের পথে কোন উচ্চতায় বস্তুটির গতিশক্তি বিভব শক্তির দ্বিগুণ হবে? মতামতসহ
          বিশ্লেষণ করো।
        </p>
        <RefLink href="#s5-pattern">
          নোট ৫-এর ✎ টিপসে: KE = n×PE হয় y = h/(n+1)-তে — এই প্যাটার্নটাই
        </RefLink>
        <Ans>
          ধরি y উচ্চতায় KE = 2·PE। নিত্যতা থেকে: mgH = PE + KE = PE + 2PE = 3·mgy
          → y = H/3 = <b>{fmt(yStar)} m</b>। ওপরের Energy Simulation-এ H = {Hdrop}
          বসিয়ে y = {fmt(yStar)} করে নিজে যাচাই করে নাও — KE-এর বারটা PE-এর ঠিক
          দ্বিগুণ লম্বা হবে।
        </Ans>
      </div>
    </div>
  );
}

/* ---------- Exam-hall CQ time plan ---------- */

export function CqTimePlan() {
  const rows = [
    {
      part: "শুরুতে",
      what: "উদ্দীপক পড়া ও ডিকোড — কী দেওয়া আছে, কী বের করতে হবে, ছবি/একক খেয়াল করা",
      mins: "৩ মিনিট",
    },
    {
      part: "ক · জ্ঞানমূলক (১ নম্বর)",
      what: "সংজ্ঞাটা সরাসরি লিখে ফেলো — এখানে সময় বাঁচাও",
      mins: "২ মিনিট",
    },
    {
      part: "খ · অনুধাবন (২ নম্বর)",
      what: "কারণটা দুই-তিন লাইনে: কোন সূত্র/নীতি থেকে, কেন এমন হয়",
      mins: "৫ মিনিট",
    },
    {
      part: "গ · প্রয়োগ (৩ নম্বর)",
      what: "একটাই সূত্র — সংখ্যা বসানো, একক মেলানো, ধাপে ধাপে হিসাব",
      mins: "৮ মিনিট",
    },
    {
      part: "ঘ · উচ্চতর দক্ষতা (৪ নম্বর)",
      what: "গ-এর সূত্রটাই দুই অবস্থায় ব্যবহার করে তুলনা ও রায়",
      mins: "১০ মিনিট",
    },
    {
      part: "শেষে",
      what: "উত্তর যাচাই (Sanity Check) — চিহ্ন, একক, সীমা মিলিয়ে দেখা",
      mins: "২ মিনিট",
    },
  ];
  return (
    <div id="cq-time-plan" className="scroll-mt-24 border border-line bg-white p-5 sm:p-6">
      <p className="text-sm font-semibold text-mustard-deep">
        পরীক্ষার হলের পরিকল্পনা
      </p>
      <h3 className="mt-1 text-xl font-bold">
        একটা CQ = প্রায় ৩০ মিনিট — সময়টা ভাগ করে নাও
      </h3>
      <p className="mt-2 max-w-3xl leading-relaxed text-navy/80">
        CQ খাতায় মোট সময় <b>২ ঘণ্টা ৩০ মিনিট</b>, ৮টি প্রশ্ন থেকে উত্তর দিতে
        হয় <b>৫টি</b> — গড়ে প্রতি CQ-তে পড়ে প্রায় <b>৩০ মিনিট</b>। জানা
        প্রশ্নও সময়ের অভাবে অর্ধেক থেকে যায় — এই ভাগটা অনুশীলনের সময় থেকে
        মেনে চললে হলেও ছন্দটা থেকে যাবে।
      </p>
      <div className="mt-4 border-t border-line">
        {rows.map((r) => (
          <div
            key={r.part}
            className="grid gap-1 border-b border-line py-3 sm:grid-cols-12 sm:items-baseline"
          >
            <p className="font-semibold sm:col-span-4">{r.part}</p>
            <p className="leading-relaxed text-navy/75 sm:col-span-6">
              {r.what}
            </p>
            <p className="mono font-bold text-mustard-deep sm:col-span-2 sm:text-right">
              {r.mins}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/70">
        একটা CQ-তে ৩০ মিনিট পেরিয়ে গেলে খাতায় চিহ্ন দিয়ে পরের প্রশ্নে যাও —
        সময় পেলে ফিরে আসা যাবে।{" "}
        <b>
          মনে রাখো: এই ভাগটা কোনো অফিসিয়াল নিয়ম নয় — অনুশীলনের জন্য সাজানো
          একটি পরিকল্পনা।
        </b>
      </p>
    </div>
  );
}

/* ---------- Sanity check (answer verification) ---------- */

export function SanityCheck() {
  const checks = [
    {
      name: "চিহ্ন (Sign)",
      text: "গতিশক্তি আর বিভব শক্তি কখনো ঋণাত্মক হতে পারে না। পড়ন্ত বস্তুর উচ্চতা ঋণাত্মক এলো মানে বলটা ওই বিন্দুর আগেই মাটিতে পড়ে গেছে — অথবা হিসাবটা সীমা ছাড়িয়ে গেছে। কাজ ঋণাত্মক হতেই পারে, কিন্তু কেন হলো সেটা বলতে পারতে হবে (ঘর্ষণ? অভিকর্ষ?)।",
    },
    {
      name: "একক (Unit)",
      text: "কাজ ও শক্তির একক Joule, ক্ষমতার Watt। উত্তর HP-তে চাইলে 746 দিয়ে ভাগ করেছ তো? cm-এ দেওয়া প্রসারণ m-এ, মিনিটে দেওয়া সময় সেকেন্ডে বদলেছ তো? এই অধ্যায়ের অর্ধেক ভুলই একক রূপান্তরে।",
    },
    {
      name: "সীমা (Limit)",
      text: "দক্ষতা η কখনো 100%-এর বেশি হতে পারে না। ঘর্ষণ না থাকলে মোট শক্তি E বাড়তেও পারে না, কমতেও না; ঘর্ষণ থাকলে E শুধু কমবে। KE কখনো মোট শক্তির চেয়ে বড় হতে পারে না। সীমা ভাঙলেই বুঝবে কোথাও গণ্ডগোল।",
    },
    {
      name: "উদ্দীপক আবার পড়ো",
      text: "উত্তরটা অস্বাভাবিক লাগলে নিজেকে দোষ দেওয়ার আগে উদ্দীপকের সংখ্যা, একক আর চিহ্নটা আরেকবার মিলিয়ে দেখো। প্রশ্নে ভুল বা অসম্পূর্ণ তথ্য থাকতেই পারে — প্রথম দক্ষতা হলো সেটা লক্ষ্য করা। হলে আটকে না থেকে যাচাইয়ের পর্যবেক্ষণটা লিখে এগিয়ে যাও।",
    },
  ];
  return (
    <div
      id="sanity-check"
      className="scroll-mt-24 border border-ink bg-navy p-5 text-cream sm:p-6"
    >
      <p className="text-sm font-semibold text-mustard">
        উত্তর যাচাই · SANITY CHECK
      </p>
      <h3 className="mt-1 text-xl font-bold">
        উত্তর বের হলেই শেষ নয় — ৩০ সেকেন্ডে যাচাই করে নাও
      </h3>
      <p className="mt-2 max-w-3xl leading-relaxed text-cream/85">
        প্রতিটা হিসাবের পর এই তিনটা প্রশ্ন নিজেকে করো। অসম্ভব উত্তর চিনতে
        পারাটাই সেই দক্ষতা, যা প্রশ্ন কঠিন — এমনকি ত্রুটিপূর্ণ — হলেও তোমাকে
        বাঁচাবে।
      </p>
      <div className="mt-4 border-t border-cream/15">
        {checks.map((c, i) => (
          <div key={c.name} className="border-b border-cream/15 py-3">
            <p className="font-semibold">
              <span className="mono mr-2 text-mustard">
                {["১", "২", "৩", "৪"][i]}
              </span>
              {c.name}
            </p>
            <p className="mt-1 leading-relaxed text-cream/80">{c.text}</p>
          </div>
        ))}
      </div>
      <p className="annot mt-4 text-lg">
        অসম্ভব উত্তর মানেই তুমি দুর্বল নও — আগে তথ্যটা যাচাই করো →
      </p>
    </div>
  );
}

/* ---------- MCQ quick check ---------- */

const MCQS: {
  q: string;
  options: string[];
  answer: number;
  why: string;
  /** The exact note part this question tests — shown only after answering. */
  ref: { href: string; label: string };
}[] = [
  {
    q: "বল ও সরণের মধ্যবর্তী কোণ কত হলে কৃতকাজ সর্বোচ্চ হয়?",
    options: ["0°", "45°", "90°", "180°"],
    answer: 0,
    why: "W = Fs·cosθ; cosθ সবচেয়ে বড় (1) হয় θ = 0°-তে।",
    ref: { href: "#lab-work", label: "নোট ১-এর Formula Lab: W = F·s·cosθ" },
  },
  {
    q: "20 N বল প্রয়োগে বস্তুর সরণ বলের সঙ্গে 60° কোণে 2 m হলে কৃতকাজ কত?",
    options: ["10 J", "20 J", "30 J", "40 J"],
    answer: 1,
    why: "W = 20 × 2 × cos60° = 40 × 0.5 = 20 J।",
    ref: {
      href: "#sim-work",
      label: "নোট ১-এর পাশের Work Simulation-এ F, θ, s বসিয়ে দেখো",
    },
  },
  {
    q: "একটি বস্তুর বেগ দ্বিগুণ করলে গতিশক্তি হবে —",
    options: ["দ্বিগুণ", "তিন গুণ", "চার গুণ", "অর্ধেক"],
    answer: 2,
    why: "KE = ½mv² — বেগের বর্গের সমানুপাতিক, তাই 2² = 4 গুণ।",
    ref: { href: "#lab-ke", label: "নোট ৩-এর Formula Lab: K = ½mv²-এর v² অংশ" },
  },
  {
    q: "দুটি বস্তুর ভরবেগ সমান। কোনটির গতিশক্তি বেশি?",
    options: ["ভারীটির", "হালকাটির", "দুটোরই সমান", "বলা যায় না"],
    answer: 1,
    why: "K = P²/2m — P সমান হলে K, ভরের ব্যস্তানুপাতিক; হালকার KE বেশি।",
    ref: {
      href: "#s3-momentum",
      label: "নোট ৩-এর এই অংশে: K = P²/2m — হালকাটার KE বেশি",
    },
  },
  {
    q: "স্প্রিংয়ের প্রসারণ দ্বিগুণ করলে সঞ্চিত বিভব শক্তি বাড়ে —",
    options: ["100%", "200%", "300%", "400%"],
    answer: 2,
    why: "U = ½kx²; x দ্বিগুণ → U চার গুণ, অর্থাৎ বৃদ্ধি 300%। (বোর্ডের প্রিয় ফাঁদ!)",
    ref: { href: "#lab-spring", label: "নোট ৪-এর Formula Lab: U = ½kx²-এর x² অংশ" },
  },
  {
    q: "h উচ্চতা থেকে পড়ন্ত বস্তুর ক্ষেত্রে ভূমি থেকে কত উচ্চতায় KE = PE হবে?",
    options: ["h/4", "h/3", "h/2", "2h/3"],
    answer: 2,
    why: "mgh = 2·mgy → y = h/2। (KE = 2PE হলে y = h/3 — দুটো গুলিয়ো না!)",
    ref: { href: "#s5-pattern", label: "নোট ৫-এর ✎ টিপসে: KE = PE হয় y = h/2-তে" },
  },
  {
    q: "কোনটি অসংরক্ষণশীল বল?",
    options: ["অভিকর্ষ বল", "স্প্রিং বল", "তড়িৎ বল", "ঘর্ষণ বল"],
    answer: 3,
    why: "ঘর্ষণের কাজ পথের দৈর্ঘ্যের ওপর নির্ভর করে এবং বদ্ধ পথে শূন্য হয় না।",
    ref: {
      href: "#s8",
      label: "নোট ৮-এর প্রথম অংশে: বদ্ধ পথে কাজের পরীক্ষা",
    },
  },
  {
    q: "একটি মোটর 200 W ক্ষমতায় চলে এবং এর দক্ষতা 70%। প্রতি সেকেন্ডে কার্যকর কাজ কত?",
    options: ["70 J", "140 J", "200 J", "286 J"],
    answer: 1,
    why: "কার্যকর ক্ষমতা = η × মোট ক্ষমতা = 0.7 × 200 = 140 W = প্রতি সেকেন্ডে 140 J।",
    ref: { href: "#lab-power", label: "নোট ৭-এর Formula Lab: η = কার্যকর ÷ মোট" },
  },
];

export function McqQuiz() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = MCQS.filter((mc, i) => picked[i] === mc.answer).length;
  const done = Object.keys(picked).length;

  // Optional practice stopwatch (counts up). Board framing: 25 MCQ = 25 min.
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 border border-line bg-white px-4 py-3">
        <p className="text-sm leading-relaxed text-navy/80">
          <b>সময়ের অনুশীলন (ঐচ্ছিক):</b> বোর্ডে ২৫টি MCQ-এর জন্য সময় ২৫
          মিনিট — গড়ে প্রতি প্রশ্নে ১ মিনিট। চাইলে টাইমার চালিয়ে সেই গতিতে
          নিজেকে যাচাই করো।
        </p>
        <div className="ml-auto flex items-center gap-2">
          <span className="mono border border-line bg-cream-2 px-3 py-1.5 text-lg font-bold">
            {mm}:{ss}
          </span>
          <button
            onClick={() => setRunning((r) => !r)}
            className={`rounded-md px-4 py-1.5 text-sm font-bold ${
              running
                ? "border border-line bg-cream-2"
                : "bg-navy text-cream hover:bg-navy-2"
            }`}
          >
            {running ? "থামাও" : seconds > 0 ? "আবার চালাও" : "টাইমার শুরু করো"}
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setSeconds(0);
            }}
            className="rounded-md border border-line bg-cream-2 px-3 py-1.5 text-sm font-semibold"
          >
            রিসেট
          </button>
        </div>
      </div>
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
            {chapterMcqSims[i] && (
              <AnswerSim
                spec={chapterMcqSims[i]}
                noteHref={mc.ref.href}
                noteLabel={mc.ref.label}
              />
            )}
            {p !== undefined && (
              <p
                className={`mt-3 border-l-4 px-3 py-2 text-sm ${p === mc.answer ? "border-l-mustard bg-mustard/10" : "border-l-redpen bg-redpen/5"}`}
              >
                {p === mc.answer ? "✓ ঠিক হয়েছে! " : "✗ হয়নি। "}
                {mc.why}{" "}
                <Link
                  href={mc.ref.href}
                  className="annot text-sm underline-offset-4 hover:underline"
                >
                  আবার দেখে নাও → {mc.ref.label}
                </Link>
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

/* ---------- Misconceptions (ভুল ধারণা) — the student's own wrong belief,
 * stated in their voice, then the one-line correction and the sim action
 * that disproves it (SciSim / Physics Classroom pattern). Every claim is
 * checked against the same Python models the sims run on. ---------- */

const misconceptions5: { belief: string; correction: ReactNode }[] = [
  {
    belief: "ভারী বস্তু হালকা বস্তুর চেয়ে দ্রুত পড়ে — ভর বেশি মানেই বেগ বেশি।",
    correction: (
      <>
        পড়ন্ত বস্তুর বেগ v = √(2g(H−y)) — সূত্রে ভরই নেই।{" "}
        <a href="#sim-energy" className="font-semibold text-mustard-deep underline underline-offset-4">
          শক্তির সিমে
        </a>{" "}
        m বদলে দেখো: PE আর KE দুটোই বদলায়, কিন্তু যেকোনো উচ্চতায় বেগ একদম
        একই থাকে।
      </>
    ),
  },
  {
    belief: "বল দিলেই কাজ হয় — বল যত বড়, কাজও তত বড়।",
    correction: (
      <>
        কাজ হয় শুধু বলের দিকের উপাংশ দিয়ে: W = F·s·cosθ। θ = 90° হলে বল যত
        বড়ই হোক কাজ শূন্য।{" "}
        <a href="#sim-work" className="font-semibold text-mustard-deep underline underline-offset-4">
          কাজের সিমে
        </a>{" "}
        θ ঠিক 90° বসিয়ে দেখো।
      </>
    ),
  },
  {
    belief: "ঘর্ষণ মাঝে মাঝে ঠেলাও দেয় — ঘর্ষণের কাজ ধনাত্মকও হতে পারে।",
    correction: (
      <>
        ঘর্ষণ সবসময় গতির (বা আপেক্ষিক সরণের) বিপরীতে কাজ করে, তাই এর কাজ
        সবসময় ঋণাত্মক — শক্তি তাপ হয়ে বেরিয়ে যায়।{" "}
        <a href="#sim-work" className="font-semibold text-mustard-deep underline underline-offset-4">
          কাজের সিমে
        </a>{" "}
        ঘর্ষণ চালু করে f যত বাড়াবে, নিট কাজ তত কমতে দেখবে — কখনো বাড়বে না।
      </>
    ),
  },
  {
    belief: "স্প্রিং দ্বিগুণ টানলে শক্তিও দ্বিগুণ জমে।",
    correction: (
      <>
        U = ½kx² — প্রসারণের বর্গের সঙ্গে বাড়ে। x দ্বিগুণ মানে শক্তি চার
        গুণ।{" "}
        <a href="#sim-spring" className="font-semibold text-mustard-deep underline underline-offset-4">
          স্প্রিং সিমে
        </a>{" "}
        x = 10 cm থেকে 20 cm করে U-এর রিডআউটটা নিজে মেলাও।
      </>
    ),
  },
  {
    belief: "যার ক্ষমতা বেশি, সে মোট কাজও বেশি করে।",
    correction: (
      <>
        ক্ষমতা কাজের হার (P = W/t) — মোট কাজ নয়। ছোট ক্ষমতার পাম্প অনেকক্ষণ
        চললে বড় ক্ষমতার পাম্পের চেয়ে বেশি কাজ করতেই পারে।{" "}
        <a href="#sim-power" className="font-semibold text-mustard-deep underline underline-offset-4">
          ক্ষমতার সিমে
        </a>{" "}
        সময় বাড়িয়ে-কমিয়ে ক্ষমতা আর মোট কাজের রিডআউট দুটো আলাদা করে দেখো।
      </>
    ),
  },
  {
    belief: "বস্তু পড়তে পড়তে শক্তি খরচ হয়ে যায় — নিচে নামলে মোট শক্তি কমে।",
    correction: (
      <>
        শক্তি খরচ হয় না, রূপ বদলায়: PE কমে ঠিক ততটাই KE বাড়ে, যোগফল সবসময়
        mgH।{" "}
        <a href="#sim-energy" className="font-semibold text-mustard-deep underline underline-offset-4">
          শক্তির সিমে
        </a>{" "}
        মোট শক্তির বারটা পুরো পতনজুড়ে একই থাকে কিনা চোখ রাখো।
      </>
    ),
  },
  {
    belief: "দোলনের মাঝখানে (সাম্যাবস্থানে) মোট শক্তি সবচেয়ে বেশি, কারণ বেগ তখন সর্বোচ্চ।",
    correction: (
      <>
        বেগ সর্বোচ্চ ঠিকই, কিন্তু মোট শক্তি সব অবস্থানেই E = ½kA² — ধ্রুব।
        মাঝখানে শুধু পুরোটাই গতিশক্তি রূপে থাকে।{" "}
        <a href="#sim-shm" className="font-semibold text-mustard-deep underline underline-offset-4">
          দোলনের সিমে
        </a>{" "}
        বার দুটোর যোগফল পুরো দোলনে বদলায় কিনা দেখো।
      </>
    ),
  },
];

export function Misconceptions5() {
  return (
    <div className="border-t-2 border-ink">
      {misconceptions5.map((mc, i) => (
        <div key={mc.belief} className="border-b border-line py-5">
          <p className="flex items-baseline gap-3 text-lg font-medium leading-relaxed">
            <span className="mono shrink-0 text-redpen">০{i + 1}</span>
            <span>“{mc.belief}”</span>
          </p>
          <p className="mt-2 max-w-3xl pl-9 leading-relaxed text-navy/80">
            <span className="annot mr-2 text-base">আসলে →</span>
            {mc.correction}
          </p>
        </div>
      ))}
    </div>
  );
}
