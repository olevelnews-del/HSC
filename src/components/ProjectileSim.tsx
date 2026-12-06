"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  projectileRange,
  projectileMaxHeight,
  projectileFlightTime,
  heightAtX,
  footballCQ,
} from "@/lib/physics";
import { SubstLine } from "@/components/chapter5";

const POST_X = 30;
const POST_H = 2.44;

/* Playback for the flying ball: চালাও / থামাও / আবার শুরু.
   Same model as the chapter sims — one rAF loop that only accumulates
   time. `phase` (0..1 of one flight) advances while playing and wraps to
   0 on landing, so the ball flies again and again until paused. Pause
   stops the accumulation (ball frozen mid-air); Play resumes from the
   same phase; Restart zeroes it and plays. No advance while the tab is
   hidden or the sim is off-screen; under prefers-reduced-motion Play
   shows the landed frame statically instead of animating. No autoplay. */
function useFlightLoop(durationMs: number) {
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
      setPhaseBoth(1);
      return;
    }
    setPlaying(true);
  }, [setPhaseBoth]);

  const pause = useCallback(() => setPlaying(false), []);

  const restart = useCallback(() => {
    setPhaseBoth(0);
    if (!isReduced()) setPlaying(true);
  }, [setPhaseBoth]);

  return { playing, phase, play, pause, restart, rootRef };
}

export default function ProjectileSim({
  showCQ = false,
  defaultAngle = 45,
  defaultSpeed = 20,
}: {
  showCQ?: boolean;
  defaultAngle?: number;
  defaultSpeed?: number;
}) {
  const [angle, setAngle] = useState(defaultAngle);
  const [speed, setSpeed] = useState(defaultSpeed);

  const R = projectileRange(speed, angle);
  const H = projectileMaxHeight(speed, angle);
  const T = projectileFlightTime(speed, angle);
  const cq = useMemo(() => footballCQ(speed, angle), [speed, angle]);

  // The flying ball: one pass lasts (a clamped version of) the real flight
  // time, and the ball's clock is phase × T, so it follows the true
  // trajectory — fastest at launch/landing, hanging at the top.
  const loop = useFlightLoop(Math.min(6000, Math.max(1500, T * 1000)));
  const radA = (angle * Math.PI) / 180;
  const tAnim = loop.phase * T;
  const ballX = speed * Math.cos(radA) * tAnim;
  const ballY = Math.max(heightAtX(speed, angle, ballX), 0);

  // SVG plot geometry
  const W = 640;
  const Hpx = 300;
  const padL = 34;
  const padB = 28;
  const padT = 14;
  const plotW = W - padL - 12;
  const plotH = Hpx - padB - padT;
  const xMax = Math.max(42, R * 1.08, POST_X + 6);
  const yMax = Math.max(12, H * 1.25, POST_H * 2);
  const sx = (x: number) => padL + (x / xMax) * plotW;
  const sy = (y: number) => padT + plotH - (y / yMax) * plotH;

  const path = useMemo(() => {
    const pts: string[] = [];
    const n = 70;
    for (let i = 0; i <= n; i++) {
      const x = (R * i) / n;
      const y = Math.max(heightAtX(speed, angle, x), 0);
      pts.push(`${i === 0 ? "M" : "L"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    }
    return pts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [angle, speed, R, xMax, yMax]);

  const ballAtPost =
    R >= POST_X ? { x: POST_X, y: Math.max(cq.heightAtPost, 0) } : null;

  const fmt = (n: number) => n.toFixed(2);

  return (
    <div
      ref={loop.rootRef}
      className="rounded-3xl bg-white p-4 border border-line sm:p-6"
    >
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 className="text-xl font-bold">প্রাসের গতি (Projectile Motion)</h3>
        <span className="text-sm text-navy/60">
          Physics 1st Paper · গতিবিদ্যা (Dynamics)
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${Hpx}`}
        className="mt-3 w-full rounded-md border border-line bg-cream-2"
        role="img"
        aria-label="Projectile trajectory"
      >
        {/* ground */}
        <line
          x1={padL}
          y1={sy(0)}
          x2={W - 12}
          y2={sy(0)}
          stroke="#17233B"
          strokeWidth="2"
        />
        {/* trajectory */}
        <path
          d={path}
          fill="none"
          stroke="#E3A008"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* launch point */}
        <circle cx={sx(0)} cy={sy(0)} r="5" fill="#17233B" />
        {/* the flying ball (red pen), driven by the playback loop */}
        <circle
          cx={sx(ballX)}
          cy={sy(ballY)}
          r="6"
          fill="#C93A2E"
          stroke="#17233B"
          strokeWidth="1"
        />
        {/* max height marker */}
        <circle cx={sx(R / 2)} cy={sy(H)} r="4" fill="#17233B" opacity="0.55" />
        <text
          x={sx(R / 2)}
          y={sy(H) - 8}
          textAnchor="middle"
          fontSize="12"
          fill="#17233B"
        >
          H = {fmt(H)} m
        </text>
        {/* landing point */}
        <circle cx={sx(R)} cy={sy(0)} r="5" fill="#E3A008" />
        <text
          x={sx(R)}
          y={sy(0) + 20}
          textAnchor="middle"
          fontSize="12"
          fill="#17233B"
        >
          R = {fmt(R)} m
        </text>
        {/* goal post (CQ) */}
        {showCQ && (
          <g>
            <line
              x1={sx(POST_X)}
              y1={sy(0)}
              x2={sx(POST_X)}
              y2={sy(POST_H)}
              stroke="#17233B"
              strokeWidth="3"
            />
            <line
              x1={sx(POST_X)}
              y1={sy(POST_H)}
              x2={sx(POST_X) + 16}
              y2={sy(POST_H)}
              stroke="#17233B"
              strokeWidth="3"
            />
            <text
              x={sx(POST_X)}
              y={sy(0) + 20}
              textAnchor="middle"
              fontSize="12"
              fill="#17233B"
            >
              গোলপোস্ট 30 m
            </text>
            {ballAtPost && (
              <circle
                cx={sx(ballAtPost.x)}
                cy={sy(ballAtPost.y)}
                r="6"
                fill="#C93A2E"
              />
            )}
          </g>
        )}
      </svg>

      {/* Playback controls — the ball flies in a loop until paused */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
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
            ? "বল উড়ছে — মাটিতে পড়লেই আবার উড়বে"
            : loop.phase > 0
              ? "থেমে আছে — চালাও চাপলে ঠিক এখান থেকেই আবার উড়বে"
              : "চালাও চাপলে বলটা বারবার উড়তে থাকবে"}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">
            নিক্ষেপ কোণ (Angle): <span className="mono">{angle}°</span>
          </span>
          <input
            type="range"
            min={10}
            max={80}
            step={1}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">
            প্রাথমিক বেগ (Initial speed): <span className="mono">{speed} m/s</span>
          </span>
          <input
            type="range"
            min={5}
            max={40}
            step={1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {[30, 45, 60].map((a) => (
          <button
            key={a}
            onClick={() => setAngle(a)}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold ${
              angle === a
                ? "bg-navy text-cream"
                : "border border-line bg-cream-2 text-navy hover:bg-mustard"
            }`}
          >
            {a}°
          </button>
        ))}
      </div>

      {/* Live results — one ruled strip, numbers in mono */}
      <div className="mt-4 grid grid-cols-3 divide-x divide-line border border-line bg-cream">
        <div className="p-3">
          <p className="text-xs text-navy/60">পাল্লা (Range)</p>
          <p className="mono text-lg font-semibold">{fmt(R)} m</p>
        </div>
        <div className="p-3">
          <p className="text-xs text-navy/60">সর্বোচ্চ উচ্চতা (Max height)</p>
          <p className="mono text-lg font-semibold">{fmt(H)} m</p>
        </div>
        <div className="p-3">
          <p className="text-xs text-navy/60">বিচরণকাল (Flight time)</p>
          <p className="mono text-lg font-semibold">{fmt(T)} s</p>
        </div>
      </div>

      {showCQ && (
        <>
          <p className="annot mt-4 text-lg">
            কোন কোণে পাল্লা সবচেয়ে বেশি হয় — আর কেন ঠিক 45°-তেই?
          </p>
          <SubstLine
            formula="R = u²·sin2θ / g · H = (u·sinθ)² / 2g · T = 2u·sinθ / g"
            lines={[
              `R = ${speed}² × sin${2 * angle}° / 9.8 = ${fmt(R)} m`,
              `H = (${speed} × sin${angle}°)² / (2 × 9.8) = ${fmt(H)} m`,
              `T = 2 × ${speed} × sin${angle}° / 9.8 = ${fmt(T)} s`,
            ]}
          />
          <p className="mt-2 text-sm leading-relaxed text-navy/70">
            এই সিমে ধরে নেওয়া হয়েছে — বাতাসের বাধা নেই; g = 9.8 m/s²; বল
            ছোঁড়া আর মাটিতে পড়া একই উচ্চতায়; গোলপোস্টের বারের উচ্চতা
            2.44 m।
          </p>
        </>
      )}

      {showCQ && (
        <div className="mt-6 border border-line border-l-4 border-l-redpen bg-cream p-4 sm:p-5">
          <p className="text-sm font-bold text-redpen">
            সংযুক্ত CQ অনুশীলন — স্লাইডার বদলালেই প্রশ্ন ও সমাধান বদলে যাবে
          </p>
          <h4 className="mt-2 font-bold">উদ্দীপক</h4>
          <p className="mt-1 leading-relaxed">
            রাফি একটি ফুটবলকে ভূমির সঙ্গে <b>{angle}°</b> কোণে <b>{speed} m/s</b>{" "}
            বেগে কিক করে। বলটির গতিপথের দিকে 30 m দূরে একটি গোলপোস্ট আছে, যার
            ক্রসবারের উচ্চতা 2.44 m।
          </p>
          <p className="mt-3 leading-relaxed">
            <b>গ.</b> বলটির সর্বোচ্চ উচ্চতা ও মোট বিচরণকাল নির্ণয় করো। <b>ঘ.</b>{" "}
            বলটি গোলপোস্ট অতিক্রম করার সময় গোল হবে কি না — গাণিতিকভাবে মতামত দাও।
          </p>

          <h4 className="mt-4 font-bold">সমাধান (লাইভ)</h4>
          <div className="mt-1 space-y-2 leading-relaxed">
            <p>
              <b>গ.</b> H = (u sin θ)² / 2g = ({speed} × sin {angle}°)² / (2 ×
              9.8) = <b>{fmt(cq.maxHeight)} m</b>; T = 2u sin θ / g ={" "}
              <b>{fmt(cq.flightTime)} s</b>।
            </p>
            {cq.heightAtPost >= 0 ? (
              <p>
                <b>ঘ.</b> গোলপোস্ট পর্যন্ত পৌঁছাতে সময় t = 30 / (u cos θ) ={" "}
                <b>{fmt(cq.timeAtPost)} s</b>। ওই সময়ে বলের উচ্চতা y = u sin θ × t
                − ½gt² = <b>{fmt(cq.heightAtPost)} m</b>।
              </p>
            ) : (
              <p>
                <b>ঘ.</b> বলটির পাল্লা মাত্র <b>{fmt(cq.range)} m</b> — গোলপোস্ট
                (30 m) পর্যন্ত পৌঁছানোর আগেই বল মাটিতে পড়ে যায়, তাই পোস্টের
                কাছে বলের উচ্চতার হিসাবই আসে না।
              </p>
            )}
            <p
              className={`border-l-4 bg-white px-3 py-2 font-semibold ${
                cq.isGoal ? "border-l-mustard" : "border-l-redpen"
              }`}
            >
              {cq.isGoal
                ? `রায়: বলের উচ্চতা ${fmt(cq.heightAtPost)} m, যা ক্রসবার 2.44 m-এর নিচে — গোল হবে।`
                : cq.heightAtPost < 0
                  ? "রায়: বলটি গোলপোস্টে পৌঁছানোর আগেই মাটিতে পড়ে যাবে — গোল হবে না।"
                  : `রায়: বলের উচ্চতা ${fmt(cq.heightAtPost)} m, যা ক্রসবার 2.44 m-এর উপরে — বল পোস্টের উপর দিয়ে যাবে, গোল হবে না।`}
            </p>
            <p className="text-sm text-navy/70">
              নিজে চেষ্টা করো: কোণ বা বেগ বদলে দেখো কখন রায় বদলে যায়। এভাবেই
              উদ্দীপক → সূত্র → রায় — CQ-এর পুরো ধাপটা চোখের সামনে পরিষ্কার হয়।
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
