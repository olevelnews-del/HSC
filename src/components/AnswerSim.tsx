"use client";

/**
 * Question-side ANSWER-SIM (founder's spec): a compact sim that runs
 * beside a question with the question's own numbers, shows the ANSWER
 * as a direct readout, lets the student change the numbers (the answer
 * updates), and carries NO formula prose — only a "নোটে দেখো" button to
 * the exact note part. Physics comes from src/lib/answersim-core.ts,
 * which is verified headlessly against the bank's printed answers.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  SIM_KINDS,
  fmtVal,
  type AnswerSimSpec,
  type SceneKind,
} from "../lib/answersim-core";
import { heightAtTime } from "../lib/physics";

/* Animation loop with the same rules as the chapter sims: pauses when
 * off-screen or the tab is hidden, respects prefers-reduced-motion. */
function usePhase(running: boolean, durationMs = 2600) {
  const [phase, setPhase] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ phase: 0, last: 0 });
  useEffect(() => {
    if (!running) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase(0.45);
      return;
    }
    let raf = 0;
    let visible = true;
    const el = ref.current;
    const io = el
      ? new IntersectionObserver((es) => (visible = es[0]?.isIntersecting ?? true))
      : null;
    if (el && io) io.observe(el);
    const tick = (now: number) => {
      const st = stateRef.current;
      if (visible && !document.hidden) {
        if (st.last) {
          st.phase = (st.phase + (now - st.last) / durationMs) % 1;
          setPhase(st.phase);
        }
        st.last = now;
      } else {
        st.last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [running, durationMs]);
  const restart = () => {
    stateRef.current = { phase: 0, last: 0 };
    setPhase(0);
  };
  return { phase, ref, restart };
}

const INK = "#17233B";
const RED = "#C93A2E";
const MUSTARD = "#E3A008";

function Scene({
  kind,
  phase,
  v,
}: {
  kind: SceneKind;
  phase: number;
  v: Record<string, number>;
}) {
  const W = 320;
  const H = 104;
  const ease = phase * phase;
  let body: ReactNode = null;
  if (kind === "pull") {
    const x = 36 + ease * 190;
    body = (
      <>
        <line x1={8} y1={84} x2={312} y2={84} stroke={INK} strokeWidth={1.5} />
        <rect x={x} y={58} width={30} height={26} fill={MUSTARD} stroke={INK} />
        <line x1={x + 34} y1={71} x2={x + 62} y2={71} stroke={RED} strokeWidth={2} />
        <path d={`M ${x + 62} 71 l -7 -4 M ${x + 62} 71 l -7 4`} stroke={RED} strokeWidth={2} fill="none" />
      </>
    );
  } else if (kind === "fall") {
    const y = 14 + ease * 66;
    body = (
      <>
        <line x1={60} y1={8} x2={60} y2={92} stroke={INK} strokeWidth={1.5} />
        <line x1={44} y1={92} x2={290} y2={92} stroke={INK} strokeWidth={1.5} />
        <line x1={60} y1={12} x2={150} y2={12} stroke={INK} strokeDasharray="3 3" />
        <circle cx={105} cy={y} r={8} fill={MUSTARD} stroke={INK} />
      </>
    );
  } else if (kind === "proj") {
    const u = v.u ?? 20;
    const th = ((v.th ?? 0) * Math.PI) / 180;
    const H0 = v.H ?? 0;
    const tFall =
      (u * Math.sin(th) + Math.sqrt((u * Math.sin(th)) ** 2 + 2 * 9.8 * H0)) / 9.8;
    const pts: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = (tFall * i) / 24;
      const x = u * Math.cos(th) * t;
      const y = Math.max(H0 + heightAtTime(u, (v.th ?? 0), t), 0);
      pts.push(`${30 + x * 2.4},${92 - y * 1.5}`);
    }
    const ti = Math.min(Math.floor(phase * 24), 24);
    const [bx, by] = (pts[ti] ?? "30,92").split(",").map(Number);
    body = (
      <>
        <line x1={8} y1={92} x2={312} y2={92} stroke={INK} strokeWidth={1.5} />
        {H0 > 0 && (
          <rect x={18} y={92 - H0 * 1.5} width={12} height={H0 * 1.5} fill="none" stroke={INK} />
        )}
        <polyline points={pts.join(" ")} fill="none" stroke={INK} strokeDasharray="4 3" />
        <circle cx={bx} cy={by} r={6} fill={MUSTARD} stroke={INK} />
      </>
    );
  } else if (kind === "spring") {
    const stretch = 0.5 + 0.5 * Math.sin(phase * Math.PI * 2);
    const coils = 7;
    const x0 = 30;
    const x1 = x0 + 60 + stretch * 90;
    let d = `M ${x0} 52`;
    for (let i = 0; i < coils; i++) {
      const cx = x0 + ((x1 - x0) * (i + 0.5)) / coils;
      d += ` L ${cx} ${i % 2 ? 66 : 38}`;
    }
    d += ` L ${x1} 52`;
    body = (
      <>
        <line x1={8} y1={92} x2={312} y2={92} stroke={INK} strokeWidth={1.5} />
        <rect x={14} y={26} width={10} height={52} fill={INK} />
        <path d={d} fill="none" stroke={INK} strokeWidth={1.8} />
        <rect x={x1} y={38} width={26} height={28} fill={MUSTARD} stroke={INK} />
      </>
    );
  } else if (kind === "pump") {
    const lvl = 78 - phase * 52;
    body = (
      <>
        <path d="M 60 92 L 60 30 L 74 30 L 74 92" fill="none" stroke={INK} strokeWidth={1.5} />
        <rect x={61.5} y={lvl} width={11} height={92 - lvl} fill="#7FB3D5" opacity={0.75} />
        <path d="M 74 40 L 210 40 L 210 66" fill="none" stroke={INK} strokeWidth={1.5} />
        <path d="M 196 66 L 224 66 L 218 84 L 202 84 Z" fill="none" stroke={INK} strokeWidth={1.5} />
        <rect x={204} y={70 + phase * 8} width={12} height={8} fill={MUSTARD} stroke={INK} />
        <line x1={8} y1={92} x2={312} y2={92} stroke={INK} strokeWidth={1.5} />
      </>
    );
  } else if (kind === "incline") {
    const th = Math.min(Math.max(v.th ?? 30, 8), 60);
    const slopeY = 92 - Math.tan((th * Math.PI) / 180) * 190;
    const bx = 66 + ease * 168;
    const by = 92 - Math.tan((th * Math.PI) / 180) * (bx - 40) - 13;
    body = (
      <>
        <path d={`M 40 92 L 230 92 L 230 ${Math.max(slopeY, 20)} Z`} fill="none" stroke={INK} strokeWidth={1.5} />
        <g transform={`rotate(${-th} ${bx} ${by})`}>
          <rect x={bx - 11} y={by - 11} width={22} height={16} fill={MUSTARD} stroke={INK} />
        </g>
        <line x1={8} y1={92} x2={312} y2={92} stroke={INK} strokeWidth={1.5} />
      </>
    );
  } else if (kind === "bullet") {
    const bx = 30 + (1 - (1 - phase) ** 2) * 150;
    body = (
      <>
        <line x1={8} y1={92} x2={312} y2={92} stroke={INK} strokeWidth={1.5} />
        <rect x={190} y={30} width={16} height={52} fill="#B08968" stroke={INK} />
        <rect x={212} y={30} width={16} height={52} fill="#B08968" stroke={INK} />
        <rect x={234} y={30} width={16} height={52} fill="#B08968" stroke={INK} />
        <path d={`M ${bx} 50 l 16 6 l -16 6 Z`} fill={RED} stroke={INK} />
      </>
    );
  } else if (kind === "lift") {
    const y = 62 - Math.sin(phase * Math.PI) * 38;
    body = (
      <>
        <line x1={120} y1={8} x2={120} y2={92} stroke={INK} strokeWidth={1.5} />
        <line x1={180} y1={8} x2={180} y2={92} stroke={INK} strokeWidth={1.5} />
        <line x1={150} y1={10} x2={150} y2={y} stroke={INK} strokeDasharray="3 3" />
        <rect x={128} y={y} width={44} height={26} fill={MUSTARD} stroke={INK} />
        <line x1={8} y1={92} x2={312} y2={92} stroke={INK} strokeWidth={1.5} />
      </>
    );
  } else if (kind === "swing") {
    const maxA = ((v.th ?? 35) * Math.PI) / 180;
    const a = maxA * Math.sin(phase * Math.PI * 2);
    const L = 62;
    const bx = 160 + L * Math.sin(a);
    const by = 12 + L * Math.cos(a);
    body = (
      <>
        <line x1={110} y1={12} x2={210} y2={12} stroke={INK} strokeWidth={2} />
        <path d={`M 52 92 A 68 68 0 0 1 268 92`} fill="none" stroke={INK} strokeDasharray="3 4" />
        <line x1={160} y1={12} x2={bx} y2={by} stroke={INK} strokeWidth={1.5} />
        <circle cx={bx} cy={by} r={9} fill={MUSTARD} stroke={INK} />
      </>
    );
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="সিমুলেশন দৃশ্য">
      {body}
    </svg>
  );
}

export default function AnswerSim({
  spec,
  noteHref,
  noteLabel,
}: {
  spec: AnswerSimSpec;
  noteHref: string;
  noteLabel: string;
}) {
  const kind = SIM_KINDS[spec.kind];
  const [values, setValues] = useState<Record<string, number>>({ ...spec.v });
  const [playing, setPlaying] = useState(!!kind?.scene);
  const { phase, ref, restart } = usePhase(playing && !!kind?.scene);
  if (!kind) return null;
  const readouts = kind.compute(values);
  const set = (key: string, val: number) =>
    setValues((prev) => ({ ...prev, [key]: val }));

  return (
    <div
      ref={ref}
      className="mt-3 rounded border border-ink/20 bg-white/70 p-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold">
          <span style={{ color: RED }}>✎</span> নিজে মান বদলে দেখো — {kind.title}
        </p>
        {kind.scene && (
          <div className="flex gap-1.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="rounded border border-ink/30 px-2 py-1"
            >
              চালাও
            </button>
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className="rounded border border-ink/30 px-2 py-1"
            >
              থামাও
            </button>
            <button
              type="button"
              onClick={() => {
                restart();
                setPlaying(true);
              }}
              className="rounded border border-ink/30 px-2 py-1"
            >
              আবার শুরু
            </button>
          </div>
        )}
      </div>

      {kind.scene && <Scene kind={kind.scene} phase={phase} v={values} />}

      <div className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
        {kind.params.map((p) => {
          const val = values[p.key] ?? 0;
          const asInput = p.input || spec.inputKeys?.includes(p.key);
          return (
            <label key={p.key} className="block text-xs">
              <span className="flex items-baseline justify-between gap-2">
                <span>
                  {p.label}
                  {p.unit ? <span className="text-ink/60"> ({p.unit})</span> : null}
                </span>
                {asInput ? (
                  <input
                    type="number"
                    value={Number.isFinite(val) ? val : ""}
                    step={p.step}
                    onChange={(e) => set(p.key, parseFloat(e.target.value) || 0)}
                    className="w-28 rounded border border-ink/30 bg-white px-1.5 py-0.5 text-right font-bold"
                  />
                ) : (
                  <span className="font-bold">
                    {fmtVal(val)} {p.unit}
                  </span>
                )}
              </span>
              {!asInput && (
                <input
                  type="range"
                  min={p.min}
                  max={p.max}
                  step={p.step}
                  value={Math.min(Math.max(val, p.min), p.max)}
                  onChange={(e) => set(p.key, parseFloat(e.target.value))}
                  className="mt-1 w-full accent-[#C93A2E]"
                />
              )}
            </label>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {readouts.map((r) => {
          const isAnswer = spec.accent.includes(r.key);
          return (
            <div
              key={r.key}
              className={
                isAnswer
                  ? "rounded border-2 px-2.5 py-1.5"
                  : "rounded border border-ink/15 px-2.5 py-1.5"
              }
              style={isAnswer ? { borderColor: RED } : undefined}
            >
              <span className="block text-[11px] leading-tight text-ink/70">
                {r.label}
                {isAnswer ? " — উত্তর" : ""}
              </span>
              <span
                className="text-base font-bold leading-tight"
                style={isAnswer ? { color: RED } : undefined}
              >
                {typeof r.value === "number" ? fmtVal(r.value) : r.value}
                {r.unit ? <span className="text-xs font-normal"> {r.unit}</span> : null}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3">
        <Link
          href={noteHref}
          className="inline-block rounded px-3 py-1.5 text-sm font-bold text-white"
          style={{ background: RED }}
        >
          নোটে দেখো → {noteLabel}
        </Link>
      </div>
    </div>
  );
}
