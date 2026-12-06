"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  fmt,
  Slider,
  Stat,
  RefLink,
  SimShell,
  PresetRow,
  SubstLine,
  useSimLoopState,
} from "@/components/chapter5";
import { AssumpBox } from "@/components/simstudy";
import {
  velocityAt,
  displacementAt,
  heightAtX,
  projectileRange,
  projectileMaxHeight,
  projectileFlightTime,
  riverCrossing,
  shortestPathHeadingDeg,
} from "@/lib/physics";

/* ---------- v–t graph ↔ motion linker (নোট ৪-এর পাশে) ----------
   One motion, two pictures: the dot moves along its track with
   s = ut + ½at² while the v–t line draws itself above it, and the area
   shaded under the line is always exactly the displacement travelled.
   If a < 0 the body stops at v = 0 (braking) and stays stopped. */

export function GraphSim() {
  const [u, setU] = useState(4);
  const [a, setA] = useState(1.5);
  const [tMax, setTMax] = useState(8);
  const loop = useSimLoopState(6000);
  const { phase } = loop;

  const tStop = a < 0 && u > 0 ? u / -a : Infinity;
  const t = phase * tMax;
  const tEff = Math.min(t, tStop);
  const v = Math.max(velocityAt(u, a, tEff), 0);
  const s = displacementAt(u, a, tEff);
  const area = 0.5 * (u + v) * tEff; // trapezoid under the drawn line
  const sEnd = displacementAt(u, a, Math.min(tMax, tStop));

  // v–t graph geometry
  const W = 640,
    Hpx = 250,
    padL = 40,
    padB = 26,
    padT = 14;
  const plotW = W - padL - 14;
  const plotH = Hpx - padB - padT;
  const vTop = Math.max(velocityAt(u, a, Math.min(tMax, tStop)), u, 8) * 1.2;
  const gx = (tt: number) => padL + (tt / tMax) * plotW;
  const gy = (vv: number) => padT + plotH - (vv / vTop) * plotH;
  const tLine = Math.min(tMax, tStop);
  const vEnd = Math.max(velocityAt(u, a, tLine), 0);

  // motion track geometry
  const trackW = 640;
  const dotX = 40 + (sEnd > 0 ? (s / sEnd) * (trackW - 90) : 0);

  return (
    <SimShell
      id="c3-sim-graph"
      title="v–t লেখ ↔ গতি — ক্ষেত্রফলই সরণ"
      loop={loop}
      question="v–t লেখের নিচের ক্ষেত্রফল কেন ঠিক সরণের সমান হয়?"
    >
      <svg viewBox={`0 0 ${W} ${Hpx}`} className="w-full border border-line bg-cream-2">
        {/* axes */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#17233B" strokeWidth="1.5" />
        <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#17233B" strokeWidth="1.5" />
        <text x={padL - 6} y={padT + 4} textAnchor="end" fontSize="12" fill="#17233B" fontWeight="700">v</text>
        <text x={padL + plotW} y={padT + plotH + 20} textAnchor="end" fontSize="12" fill="#17233B" fontWeight="700">t</text>
        {/* full line (faint) + drawn-so-far line (red pen) */}
        <line x1={gx(0)} y1={gy(u)} x2={gx(tLine)} y2={gy(vEnd)} stroke="#17233B" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />
        {tEff > 0 && (
          <polygon
            points={`${gx(0)},${gy(0)} ${gx(0)},${gy(u)} ${gx(tEff)},${gy(v)} ${gx(tEff)},${gy(0)}`}
            fill="#E3A008"
            opacity="0.3"
          />
        )}
        <line x1={gx(0)} y1={gy(u)} x2={gx(Math.max(tEff, 0.001))} y2={gy(v)} stroke="#C93A2E" strokeWidth="2.5" />
        <circle cx={gx(tEff)} cy={gy(v)} r="5" fill="#C93A2E" />
        <text x={gx(tEff) + 8} y={gy(v) - 8} fontSize="12" fill="#C93A2E" fontWeight="700">
          v = {fmt(v, 1)} m/s
        </text>
      </svg>
      {/* motion track */}
      <svg viewBox={`0 0 ${trackW} 56`} className="mt-2 w-full border border-line bg-white">
        <line x1={40} y1={30} x2={trackW - 50} y2={30} stroke="#17233B" strokeWidth="1.5" />
        <circle cx={40} cy={30} r="3.5" fill="#17233B" />
        <circle cx={dotX} cy={30} r="8" fill="#E3A008" stroke="#17233B" strokeWidth="1.5" />
        <text x={40} y={14} fontSize="11" fill="#17233B">শুরু</text>
        <text x={dotX} y={14} textAnchor="middle" fontSize="11" fontWeight="700" fill="#17233B">
          s = {fmt(s, 1)} m
        </text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="সময় t" value={`${fmt(tEff, 1)} s`} />
        <Stat label="বেগ v = u + at" value={`${fmt(v, 1)} m/s`} />
        <Stat label="সরণ (সূত্রে)" value={`${fmt(s, 1)} m`} />
        <Stat label="লেখের ক্ষেত্রফল" value={`${fmt(area, 1)} m`} accent />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-navy/70">
        দুটো সংখ্যা সবসময় হুবহু মিলে যায় — কারণ v–t লেখের ক্ষেত্রফল মানেই
        সরণ। চালাও চেপে নিজে দেখো।
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Slider label="আদি বেগ u" value={u} min={0} max={20} step={0.5} unit="m/s" onChange={(val) => { setU(val); }} />
        <Slider label="ত্বরণ a" value={a} min={-2} max={3} step={0.25} unit="m/s²" onChange={setA} />
        <Slider label="সময়সীমা" value={tMax} min={4} max={12} unit="s" onChange={setTMax} />
      </div>
      <SubstLine
        formula="v = u + at · s = ut + ½at² · ক্ষেত্রফল = (u + v)/2 × t"
        lines={[
          `v = ${fmt(u, 1)} + ${fmt(a, 2)} × ${fmt(tEff, 1)} = ${fmt(v, 1)} m/s`,
          `s = ${fmt(u, 1)} × ${fmt(tEff, 1)} + ½ × ${fmt(a, 2)} × ${fmt(tEff, 1)}² = ${fmt(s, 1)} m`,
          `ক্ষেত্রফল = (${fmt(u, 1)} + ${fmt(v, 1)})/2 × ${fmt(tEff, 1)} = ${fmt(area, 1)} m — সূত্রের সরণের সঙ্গে হুবহু মিলে`,
        ]}
      />
      <PresetRow
        items={[
          {
            label: "স্থির থেকে শুরু (u = 0, a = 2)",
            apply: () => { setU(0); setA(2); setTMax(6); loop.seek(0); loop.pause(); },
          },
          {
            label: "ব্রেক করা (u = 12, a = −2)",
            apply: () => { setU(12); setA(-2); setTMax(8); loop.seek(0); loop.pause(); },
          },
          {
            label: "ধ্রুব বেগ (a = 0)",
            apply: () => { setU(8); setA(0); setTMax(8); loop.seek(0); loop.pause(); },
          },
        ]}
      />
      <AssumpBox
        items={[
          "ত্বরণ পুরো যাত্রাজুড়ে ধ্রুব ধরা হয়েছে — তাই v–t লেখ একটি সরলরেখা।",
          "ব্রেকের ক্ষেত্রে বেগ শূন্য হলে বস্তু থেমেই থাকে — উল্টো দিকে ফিরে যায় না।",
        ]}
      />
    </SimShell>
  );
}

/* ---------- River-boat sim (নোট ৯-এর পাশে) ----------
   The boat's own velocity (heading) and the current add up: the dashed
   line is the resultant path. Heading 0 = shortest TIME, heading
   asin(vr/vb) = shortest PATH (zero drift) — the classic CQ trade-off. */

export function RiverBoatSim() {
  const [vb, setVb] = useState(5);
  const [vr, setVr] = useState(3);
  const [heading, setHeading] = useState(0);
  const [width, setWidth] = useState(120);
  const loop = useSimLoopState(5000);
  const { phase } = loop;

  const res = useMemo(
    () => riverCrossing(width, vb, vr, heading),
    [width, vb, vr, heading],
  );

  // SVG geometry: near bank at bottom, far bank at top.
  const W = 640,
    Hpx = 300;
  const bankBot = 252,
    bankTop = 48;
  const startX = 120;
  const scale = 430 / Math.max(170, Math.abs(res.driftM) * 1.12, width * 1.1);
  const boatX = startX + phase * res.driftM * scale;
  const boatY = bankBot - phase * (bankBot - bankTop);
  const landX = startX + res.driftM * scale;
  const headRad = (heading * Math.PI) / 180;
  const arrowLen = 30;
  const ax = boatX - Math.sin(headRad) * arrowLen;
  const ay = boatY - Math.cos(headRad) * arrowLen;

  return (
    <SimShell
      id="c3-sim-river"
      title="নদী-নৌকা — সময় বনাম পথের লড়াই"
      loop={loop}
      question="সবচেয়ে কম সময়ে পার হওয়া আর একদম সোজা পথে পার হওয়া — দুটো একসঙ্গে কেন হয় না?"
    >
      <svg viewBox={`0 0 ${W} ${Hpx}`} className="w-full border border-line bg-cream-2">
        <rect x={0} y={bankTop} width={W} height={bankBot - bankTop} fill="#22304F" opacity="0.08" />
        <line x1={0} y1={bankTop} x2={W} y2={bankTop} stroke="#17233B" strokeWidth="2" />
        <line x1={0} y1={bankBot} x2={W} y2={bankBot} stroke="#17233B" strokeWidth="2" />
        <text x={10} y={bankTop - 10} fontSize="12" fill="#17233B" fontWeight="700">অপর পাড়</text>
        <text x={10} y={bankBot + 22} fontSize="12" fill="#17233B" fontWeight="700">এপার (শুরু)</text>
        <text x={W - 130} y={bankTop + 24} fontSize="12" fill="#22304F">
          স্রোত → {fmt(vr, 1)} m/s
        </text>
        {/* resultant path */}
        <line x1={startX} y1={bankBot} x2={landX} y2={bankTop} stroke="#C93A2E" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx={landX} cy={bankTop} r="4.5" fill="none" stroke="#C93A2E" strokeWidth="2" />
        <text x={landX + 8} y={bankTop + 4} fontSize="11" fill="#C93A2E" fontWeight="700">পৌঁছানোর বিন্দু</text>
        {/* straight-across reference */}
        <line x1={startX} y1={bankBot} x2={startX} y2={bankTop} stroke="#17233B" strokeWidth="1" strokeDasharray="2 5" opacity="0.4" />
        {/* boat + heading arrow */}
        <line x1={boatX} y1={boatY} x2={ax} y2={ay} stroke="#8A5E06" strokeWidth="2.5" />
        <circle cx={boatX} cy={boatY} r="8" fill="#E3A008" stroke="#17233B" strokeWidth="1.5" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="পার হওয়ার সময়" value={`${fmt(res.crossingTimeS, 1)} s`} />
        <Stat label="ভেসে যাওয়া (drift)" value={`${fmt(res.driftM, 1)} m`} accent />
        <Stat label="লব্ধি বেগ" value={`${fmt(res.resultantMs)} m/s`} />
        <Stat label="আড়াআড়ি উপাংশ" value={`${fmt(res.acrossMs)} m/s`} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Slider label="নৌকার বেগ (স্থির পানিতে) vb" value={vb} min={2} max={8} step={0.5} unit="m/s" onChange={setVb} />
        <Slider label="স্রোতের বেগ vr" value={vr} min={0} max={6} step={0.5} unit="m/s" onChange={setVr} />
        <Slider label="নৌকার মুখ — স্রোতের উজানে কোণ θ" value={heading} min={0} max={60} step={0.5} unit="°" onChange={setHeading} />
        <Slider label="নদীর প্রস্থ" value={width} min={60} max={160} step={20} unit="m" onChange={setWidth} />
      </div>
      <SubstLine
        formula="আড়াআড়ি উপাংশ = vb·cosθ · সময় = প্রস্থ / আড়াআড়ি উপাংশ · drift = (vr − vb·sinθ) × সময়"
        lines={[
          `আড়াআড়ি উপাংশ = ${fmt(vb, 1)} × cos${fmt(heading, 1)}° = ${fmt(res.acrossMs)} m/s`,
          `সময় = ${width} / ${fmt(res.acrossMs)} = ${fmt(res.crossingTimeS, 1)} s`,
          `drift = (${fmt(vr, 1)} − ${fmt(vb, 1)} × sin${fmt(heading, 1)}°) × ${fmt(res.crossingTimeS, 1)} = ${fmt(res.alongMs)} × ${fmt(res.crossingTimeS, 1)} = ${fmt(res.driftM, 1)} m`,
        ]}
      />
      <PresetRow
        items={[
          {
            label: "ন্যূনতম সময় (θ = 0°)",
            apply: () => { setVb(5); setVr(3); setWidth(120); setHeading(0); loop.seek(0); loop.pause(); },
          },
          {
            label: "সোজা পথ — drift শূন্য (θ ≈ 36.9°)",
            apply: () => {
              setVb(5); setVr(3); setWidth(120);
              setHeading(Math.round(shortestPathHeadingDeg(5, 3) * 2) / 2);
              loop.seek(0); loop.pause();
            },
          },
          {
            label: "CQ ২-এর মান (vb 5, vr 3, প্রস্থ 120)",
            apply: () => { setVb(5); setVr(3); setWidth(120); setHeading(0); loop.seek(0); loop.pause(); },
          },
        ]}
      />
      <p className="mt-2 text-sm leading-relaxed text-navy/70">
        খেয়াল করো: ন্যূনতম সময় চাইলে মুখ সোজা আড়াআড়ি — কিন্তু ভেসে যাবে
        অনেকটা। সোজা পথ চাইলে উজানে মুখ ঘোরাতে হয়, সময় বাড়ে। এই
        trade-off-টাই CQ-এর ঘ অংশ।
      </p>
      <AssumpBox
        items={[
          "স্রোতের বেগ পুরো নদীজুড়ে সমান ধরা হয়েছে।",
          "নৌকা সারাক্ষণ একই দিকে মুখ করে ধ্রুব বেগে চলে — ত্বরণ নেই।",
        ]}
      />
    </SimShell>
  );
}

/* ---------- CQ practice (নিজেদের লেখা, বোর্ড-আর্কিটাইপে) ---------- */

function Ans({ children }: { children: ReactNode }) {
  return (
    <div className="mt-2 border border-line border-l-4 border-l-mustard bg-cream-2 px-4 py-3 text-sm leading-relaxed">
      {children}
    </div>
  );
}

export function CqPractice3() {
  // CQ-1 (projectile verdict — wall) computed live from lib/physics
  const u1 = 18,
    th1 = 35,
    wallX = 30,
    wallH = 3.5;
  const yWall = heightAtX(u1, th1, wallX);
  const hMax1 = projectileMaxHeight(u1, th1);
  const tFlight1 = projectileFlightTime(u1, th1);
  const range1 = projectileRange(u1, th1);

  // CQ-2 (river-boat) computed live
  const rcMin = riverCrossing(120, 5, 3, 0);
  const headShort = shortestPathHeadingDeg(5, 3);
  const rcShort = riverCrossing(120, 5, 3, headShort);

  // CQ-3 (v–t graph) — segment areas
  const seg1 = 0.5 * 4 * 20; // 0–4 s triangle
  const seg2 = 6 * 20; // 4–10 s rectangle
  const seg3 = 0.5 * 4 * 20; // 10–14 s triangle
  const totalS = seg1 + seg2 + seg3;
  const avgV = totalS / 14;
  const otherS = 15 * 14;

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ১ · প্যাটার্ন: প্রাসের রায় — দেয়াল পার হবে কি না
        </p>
        <p className="mono mt-1 text-xs text-navy/60">
          এই প্রশ্নটি Kinetics-এর নিজের লেখা — বোর্ডে বারবার আসা "লক্ষ্য ভেদ /
          দেয়াল পার" আর্কিটাইপে সাজানো অনুশীলন।
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> মাঠে অনুশীলনের সময় রাহাত একটি বলকে <b>18 m/s</b> বেগে
          অনুভূমিকের সঙ্গে <b>35°</b> কোণে আঘাত করল। বলের গতিপথে <b>30 m</b>{" "}
          দূরে <b>3.5 m</b> উঁচু একটি দেয়াল আছে। (g = 9.8 m/s²)
        </p>
        <p className="mt-3 font-semibold">ক. প্রাস (Projectile) কাকে বলে?</p>
        <RefLink href="#c3-s6">নোট ৬-এর শুরুতে আছে: প্রাসের সংজ্ঞা</RefLink>
        <Ans>
          কোনো বস্তুকে বাতাসে ছুড়ে দিলে সেটি শুধু অভিকর্ষের অধীনে যে বাঁকা
          পথে (প্যারাবোলা) চলে, সেই গতিকে প্রাসের গতি আর বস্তুটিকে প্রাস
          বলে।
        </Ans>
        <p className="mt-3 font-semibold">
          খ. প্রাসের গতিপথ প্যারাবোলা আকৃতির হয় কেন? ব্যাখ্যা করো।
        </p>
        <RefLink href="#c3-lab-projectile">
          নোট ৬-এর Formula Lab-এ: গতিপথের সমীকরণ y = x·tanθ − gx²/(2u²cos²θ)
        </RefLink>
        <Ans>
          অনুভূমিক দিকে কোনো বল নেই, তাই অনুভূমিক বেগ ধ্রুব — x বাড়ে সমান
          হারে। কিন্তু উল্লম্ব বেগ প্রতি মুহূর্তে g হারে বদলায়। দুটো মিলিয়ে
          y-কে x-এর ফাংশনে লিখলে পাওয়া যায় y = x·tanθ − (g/(2u²cos²θ))·x² —
          x-এর একটি দ্বিঘাত (বর্গ) সমীকরণ, যার লেখই প্যারাবোলা।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. বলটির সর্বোচ্চ উচ্চতা ও মোট বিচরণকাল নির্ণয় করো।
        </p>
        <RefLink href="#c3-lab-projectile">
          নোট ৬-এর Formula Lab-এ: H = u²sin²θ/2g আর T = 2u·sinθ/g
        </RefLink>
        <Ans>
          H = u²sin²θ/(2g) = (18² × sin²35°)/(2 × 9.8) ={" "}
          <b>{fmt(hMax1)} m</b>
          <br />T = 2u·sinθ/g = (2 × 18 × sin35°)/9.8 ={" "}
          <b>{fmt(tFlight1)} s</b>
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. বলটি দেয়ালটি পার হতে পারবে কি না — গাণিতিক বিশ্লেষণসহ মতামত দাও।
        </p>
        <RefLink href="#c3-lab-verdict">
          নোট ৭-এর Formula Lab-এ: রায়ের রেসিপি — বাধার দূরত্বে বলের উচ্চতা
          বের করে তুলনা
        </RefLink>
        <Ans>
          দেয়ালের দূরত্বে (x = 30 m) বলের উচ্চতা: y = x·tanθ −
          gx²/(2u²cos²θ) = <b>{fmt(yWall)} m</b>। দেয়ালের উচ্চতা 3.5 m —
          বল তার অনেক নিচে ({fmt(yWall)} m) থাকতেই দেয়ালে আঘাত করবে।
          <br />
          সুতরাং মতামত: <b>বলটি দেয়াল পার হতে পারবে না।</b> যাচাই: বলের মোট
          পাল্লা R = {fmt(range1)} m — দেয়ালের (30 m) সামান্য পরেই বল মাটিতে
          পড়ত, তাই দেয়ালের কাছে বল প্রায় মাটির কাছাকাছি থাকাটাই স্বাভাবিক।
        </Ans>
      </div>

      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ২ · প্যাটার্ন: নদী-নৌকা — সময় বনাম পথ
        </p>
        <p className="mono mt-1 text-xs text-navy/60">
          এই প্রশ্নটি Kinetics-এর নিজের লেখা — বোর্ডে বারবার আসা নদী-নৌকা
          আর্কিটাইপে সাজানো অনুশীলন।
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি নদীর প্রস্থ <b>120 m</b>। স্রোতের বেগ{" "}
          <b>3 m/s</b>। একটি নৌকা স্থির পানিতে <b>5 m/s</b> বেগে চলতে পারে।
        </p>
        <p className="mt-3 font-semibold">ক. আপেক্ষিক বেগ কাকে বলে?</p>
        <RefLink href="#c3-s9">নোট ৯-এর শুরুতে আছে: আপেক্ষিক বেগের সংজ্ঞা</RefLink>
        <Ans>
          একটি বস্তুর সাপেক্ষে অন্য বস্তুর বেগকে প্রথমটির সাপেক্ষে দ্বিতীয়টির
          আপেক্ষিক বেগ বলে — অর্থাৎ প্রথম বস্তু থেকে দেখলে দ্বিতীয়টি যে বেগে
          চলছে বলে মনে হয়।
        </Ans>
        <p className="mt-3 font-semibold">
          খ. নৌকা সোজা আড়াআড়ি রওনা দিলেও স্রোতের দিকে ভেসে যায় কেন? ব্যাখ্যা
          করো।
        </p>
        <RefLink href="#c3-lab-river">
          নোট ৯-এর Formula Lab-এ: লব্ধি বেগের দুই উপাংশ
        </RefLink>
        <Ans>
          নৌকার নিজের বেগ আড়াআড়ি হলেও পানির স্রোত তাকে সবসময় নিচের দিকে
          ঠেলতে থাকে। নৌকার আসল (লব্ধি) বেগ এই দুই বেগের ভেক্টর যোগ — তাই
          গতিপথ তির্যক হয় এবং নৌকা স্রোতের দিকে {fmt(rcMin.driftM, 0)} m পর্যন্ত
          ভেসে গিয়ে অপর পাড়ে পৌঁছায়।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. ন্যূনতম সময়ে নদী পার হলে সময় ও ভেসে যাওয়ার দূরত্ব নির্ণয় করো।
        </p>
        <RefLink href="#c3-sim-river">
          নোট ৯-এর পাশের River Simulation-এ: "ন্যূনতম সময়" preset চাপলেই এই
          হিসাবটা
        </RefLink>
        <Ans>
          ন্যূনতম সময়ে মুখ সোজা আড়াআড়ি, তাই আড়াআড়ি উপাংশই পুরো নৌকার বেগ:
          t = প্রস্থ/vb = 120/5 = <b>{fmt(rcMin.crossingTimeS, 0)} s</b>।
          এই সময়ে স্রোত তাকে ভাসিয়ে নেয় drift = vr × t = 3 ×{" "}
          {fmt(rcMin.crossingTimeS, 0)} = <b>{fmt(rcMin.driftM, 0)} m</b>।
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. নৌকাটি কি সরাসরি বিপরীত পাড়ের বিন্দুতে পৌঁছাতে পারবে? গাণিতিক
          বিশ্লেষণসহ মতামত দাও।
        </p>
        <RefLink href="#c3-lab-river">
          নোট ৯-এর Formula Lab-এ: সোজা পথের শর্ত sinθ = vr/vb
        </RefLink>
        <Ans>
          সরাসরি পৌঁছাতে হলে drift শূন্য হতে হবে: নৌকার মুখ উজানে θ কোণে
          ঘোরালে স্রোতের বিপরীত উপাংশ vb·sinθ, স্রোতকে কাটাতে চাই vb·sinθ =
          vr → sinθ = 3/5 → θ = <b>{fmt(headShort)}°</b>। শর্ত পূরণ সম্ভব,
          কারণ vb (5) &gt; vr (3)।
          <br />
          কিন্তু তখন আড়াআড়ি উপাংশ কমে vb·cosθ = 4 m/s হয়, সময় লাগে t =
          120/4 = <b>{fmt(rcShort.crossingTimeS, 0)} s</b> — ন্যূনতম সময়ের
          চেয়ে {fmt(rcShort.crossingTimeS - rcMin.crossingTimeS, 0)} s বেশি।
          <br />
          মতামত: <b>পারবে, তবে সময়ের মূল্য দিয়ে।</b> গন্তব্য ঠিক রাখা জরুরি
          হলে এই বাড়তি সময়টাই সঠিক সিদ্ধান্ত।
        </Ans>
      </div>

      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ৩ · প্যাটার্ন: v–t লেখ পড়া — ক্ষেত্রফলই হিসাব
        </p>
        <p className="mono mt-1 text-xs text-navy/60">
          এই প্রশ্নটি Kinetics-এর নিজের লেখা — বোর্ডে বারবার আসা লেখচিত্র-পড়া
          আর্কিটাইপে সাজানো অনুশীলন।
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি গাড়ির বেগ-সময় (v–t) লেখ এমন: 0–4 s-এ বেগ 0
          থেকে বেড়ে <b>20 m/s</b> হয়, 4–10 s-এ বেগ ধ্রুব <b>20 m/s</b> থাকে,
          10–14 s-এ বেগ কমে <b>0</b> হয়।
        </p>
        <p className="mt-3 font-semibold">ক. ত্বরণ কাকে বলে?</p>
        <RefLink href="#c3-s2">নোট ২-তে আছে: ত্বরণের সংজ্ঞা</RefLink>
        <Ans>
          সময়ের সঙ্গে বস্তুর বেগের পরিবর্তনের হারকে ত্বরণ বলে। একক m/s² —
          বেগের পরিবর্তনকে সময় দিয়ে ভাগ করলেই পাওয়া যায়।
        </Ans>
        <p className="mt-3 font-semibold">
          খ. 4–10 s অংশে গাড়িটির ত্বরণ শূন্য কেন? ব্যাখ্যা করো।
        </p>
        <RefLink href="#c3-lab-graph">
          নোট ৪-এর Formula Lab-এ: v–t লেখের ঢালই ত্বরণ
        </RefLink>
        <Ans>
          ওই অংশে বেগ ধ্রুব (20 m/s) — বেগের কোনো পরিবর্তনই নেই। v–t লেখে ওই
          অংশটা অনুভূমিক রেখা, যার ঢাল শূন্য; ঢালই ত্বরণ বলে ত্বরণ = 0।
          (বেগ শূন্য নয় — ত্বরণ শূন্য; দুটো গুলিয়ো না।)
        </Ans>
        <p className="mt-3 font-semibold">গ. গাড়িটির মোট সরণ নির্ণয় করো।</p>
        <RefLink href="#c3-sim-graph">
          নোট ৪-এর পাশের Graph Simulation-এ: ক্ষেত্রফল আর সূত্রের সরণ পাশাপাশি
          মিলিয়ে দেখো
        </RefLink>
        <Ans>
          v–t লেখের ক্ষেত্রফলই সরণ। তিন খণ্ডে ভাগ করে: ত্রিভুজ (0–4 s) = ½ ×
          4 × 20 = {fmt(seg1, 0)} m; আয়ত (4–10 s) = 6 × 20 = {fmt(seg2, 0)} m;
          ত্রিভুজ (10–14 s) = ½ × 4 × 20 = {fmt(seg3, 0)} m।
          <br />
          মোট সরণ = {fmt(seg1, 0)} + {fmt(seg2, 0)} + {fmt(seg3, 0)} ={" "}
          <b>{fmt(totalS, 0)} m</b>।
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. অপর একটি গাড়ি একই 14 s ধরে ধ্রুব 15 m/s বেগে চলল। কোন গাড়ি বেশি
          দূরত্ব অতিক্রম করবে — গাণিতিক বিশ্লেষণসহ মতামত দাও।
        </p>
        <RefLink href="#c3-lab-graph">
          নোট ৪-এর Formula Lab-এ: গড় বেগ = মোট সরণ ÷ মোট সময়
        </RefLink>
        <Ans>
          ধ্রুব বেগের গাড়ির দূরত্ব = 15 × 14 = <b>{fmt(otherS, 0)} m</b>।
          প্রথম গাড়ির মোট সরণ {fmt(totalS, 0)} m, অর্থাৎ তার গড় বেগ ={" "}
          {fmt(totalS, 0)}/14 ≈ <b>{fmt(avgV)} m/s</b> — ধ্রুব 15 m/s-এর চেয়ে
          কম।
          <br />
          মতামত: <b>দ্বিতীয় গাড়িটাই বেশি দূরত্ব যাবে</b> ({fmt(otherS, 0)} m
          &gt; {fmt(totalS, 0)} m) — যদিও প্রথম গাড়ির সর্বোচ্চ বেগ (20 m/s)
          বেশি। সর্বোচ্চ বেগ বেশি মানেই দূরত্ব বেশি নয়; হিসাবটা হয় গড় বেগ
          দিয়ে।
        </Ans>
      </div>
    </div>
  );
}

/* ---------- Sanity check (Chapter 3 version) ---------- */

export function SanityCheck3() {
  const checks = [
    {
      name: "চিহ্ন (Sign)",
      text: "ত্বরণ ঋণাত্মক মানে বস্তু পিছিয়ে যাচ্ছে না — মানে বেগ কমছে (মন্দন)। সরণ ঋণাত্মক হতে পারে (শুরুর বিন্দুর পেছনে গেলে), কিন্তু দূরত্ব কখনো ঋণাত্মক হয় না। প্রাসের হিসাবে y ঋণাত্মক এলো মানে বলটা ওই x-এর আগেই মাটিতে পড়ে গেছে।",
    },
    {
      name: "একক (Unit)",
      text: "বেগ km/h-তে দেওয়া থাকলে আগে m/s বানাও — 3.6 দিয়ে ভাগ করো (72 km/h = 20 m/s)। মিনিটে দেওয়া সময় সেকেন্ডে, cm-এ দেওয়া দূরত্ব মিটারে নাও। এই অধ্যায়ের অর্ধেক ভুলই এখানে।",
    },
    {
      name: "সীমা (Limit)",
      text: "প্রাসের পাল্লা সর্বোচ্চ হয় 45°-তে — কোণ বাড়ালেই পাল্লা বাড়ে না। নদীর হিসাবে নৌকার বেগ স্রোতের চেয়ে কম বা সমান হলে সোজা পথ (drift শূন্য) অসম্ভব — তখন রায়টাই বদলে যাবে। বৃত্তীয় গতিতে বেগ দ্বিগুণ হলে কেন্দ্রমুখী ত্বরণ চার গুণ — দুই গুণ লিখলে ফাঁদে পড়লে।",
    },
    {
      name: "উদ্দীপক ও লেখ আবার পড়ো",
      text: "লেখের প্রশ্নে আগে অক্ষ দুটো দেখো — কোনটা s, কোনটা v; একক কী। উত্তর অস্বাভাবিক লাগলে নিজেকে দোষ দেওয়ার আগে উদ্দীপকের সংখ্যা আর লেখের স্কেলটা আরেকবার মিলিয়ে দেখো; প্রশ্নে ত্রুটি থাকতেই পারে, প্রথম দক্ষতা হলো সেটা লক্ষ্য করা।",
    },
  ];
  return (
    <div
      id="c3-sanity"
      className="scroll-mt-24 border border-ink bg-navy p-5 text-cream sm:p-6"
    >
      <p className="text-sm font-semibold text-mustard">
        উত্তর যাচাই · SANITY CHECK
      </p>
      <h3 className="mt-1 text-xl font-bold">
        উত্তর বের হলেই শেষ নয় — ৩০ সেকেন্ডে যাচাই করে নাও
      </h3>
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

/* ---------- MCQ quick check (Chapter 3) ---------- */

const MCQS3: {
  q: string;
  options: string[];
  answer: number;
  why: string;
  ref: { href: string; label: string };
}[] = [
  {
    q: "s–t লেখের ঢাল (slope) কী নির্দেশ করে?",
    options: ["ত্বরণ", "বেগ", "সরণ", "বল"],
    answer: 1,
    why: "ঢাল = Δs/Δt — সেটাই বেগের সংজ্ঞা।",
    ref: { href: "#c3-lab-graph", label: "নোট ৪-এর Formula Lab: ঢাল ও ক্ষেত্রফল" },
  },
  {
    q: "v–t লেখের ক্ষেত্রফল দিয়ে পাওয়া যায় —",
    options: ["ত্বরণ", "বেগ", "সরণ", "ভরবেগ"],
    answer: 2,
    why: "ক্ষেত্রফল = v × t-এর যোগফল = মোট সরণ। Graph Simulation-এ দুটো সংখ্যা মিলিয়ে দেখো।",
    ref: { href: "#c3-sim-graph", label: "নোট ৪-এর পাশের Graph Simulation" },
  },
  {
    q: "স্থির অবস্থা থেকে 2 m/s² ত্বরণে 3 s চললে সরণ কত?",
    options: ["6 m", "9 m", "12 m", "18 m"],
    answer: 1,
    why: "s = ut + ½at² = 0 + ½ × 2 × 3² = 9 m।",
    ref: { href: "#c3-lab-motion", label: "নোট ৩-এর Formula Lab: গতির সমীকরণ" },
  },
  {
    q: "20 m উঁচু ভবন থেকে বস্তু ফেললে মাটিতে পড়তে সময় লাগবে প্রায় —",
    options: ["1.43 s", "2.02 s", "2.86 s", "4.04 s"],
    answer: 1,
    why: "t = √(2h/g) = √(40/9.8) ≈ 2.02 s।",
    ref: { href: "#c3-lab-fall", label: "নোট ৫-এর Formula Lab: মুক্তপতন" },
  },
  {
    q: "প্রাসের পাল্লা (Range) সর্বোচ্চ হয় কোন কোণে?",
    options: ["30°", "60°", "45°", "90°"],
    answer: 2,
    why: "R = u²sin2θ/g; sin2θ সর্বোচ্চ (1) হয় 2θ = 90°, অর্থাৎ θ = 45°-তে।",
    ref: { href: "#c3-lab-projectile", label: "নোট ৬-এর Formula Lab: R, H, T" },
  },
  {
    q: "প্রাস তার সর্বোচ্চ বিন্দুতে পৌঁছালে তার বেগ কত?",
    options: ["শূন্য", "u·sinθ", "u·cosθ", "u"],
    answer: 2,
    why: "শীর্ষে উল্লম্ব উপাংশ শূন্য হয়ে যায়, থাকে শুধু অনুভূমিক উপাংশ u·cosθ। বেগ শূন্য নয় — এটাই প্রিয় ফাঁদ।",
    ref: { href: "#c3-s6", label: "নোট ৬-তে: শীর্ষবিন্দুতে বেগ" },
  },
  {
    q: "নদী ন্যূনতম সময়ে পার হতে নৌকার মুখ কোন দিকে রাখতে হবে?",
    options: [
      "স্রোতের দিকে কোণ করে",
      "স্রোতের বিপরীতে (উজানে) কোণ করে",
      "সোজা আড়াআড়ি (অপর পাড়ের দিকে)",
      "স্রোতের সঙ্গে একই দিকে",
    ],
    answer: 2,
    why: "সময় = প্রস্থ ÷ আড়াআড়ি উপাংশ; উপাংশ সর্বোচ্চ হয় মুখ সোজা আড়াআড়ি থাকলে (cosθ = 1)।",
    ref: { href: "#c3-lab-river", label: "নোট ৯-এর Formula Lab: দুই কৌশল" },
  },
  {
    q: "বৃত্তীয় গতিতে বেগ দ্বিগুণ করলে কেন্দ্রমুখী ত্বরণ হবে —",
    options: ["দ্বিগুণ", "চার গুণ", "অর্ধেক", "একই"],
    answer: 1,
    why: "a = v²/r — বেগের বর্গের সমানুপাতিক, তাই 2² = 4 গুণ।",
    ref: { href: "#c3-lab-circular", label: "নোট ৮-এর Formula Lab: a = v²/r" },
  },
];

export function McqQuiz3() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = MCQS3.filter((mc, i) => picked[i] === mc.answer).length;
  const done = Object.keys(picked).length;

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
      {MCQS3.map((mc, i) => {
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
          তোমার স্কোর:{" "}
          <span className="mono text-mustard">
            {score} / {MCQS3.length}
          </span>
          {done === MCQS3.length &&
            (score === MCQS3.length
              ? " — সব ঠিক!"
              : " — যেগুলো ভুল হলো, সংশ্লিষ্ট নোটটা আবার পড়ে সিমুলেশনে যাচাই করো।")}
        </p>
      </div>
    </div>
  );
}
