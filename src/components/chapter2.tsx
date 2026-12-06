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
  vecComponents,
  vecResultant,
  vecResultantBounds,
  riverResultant,
  shortestPathHeadingDeg,
  rainRelative,
} from "@/lib/physics";

/* ---------- Worked-example strip shared by the three sims ---------- */

function WorkedExample({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 border border-line border-l-4 border-l-mustard bg-cream-2 px-4 py-3 text-sm leading-relaxed">
      <span className="font-bold text-mustard-deep">কাজের উদাহরণ · </span>
      {children}
    </div>
  );
}

/* ---------- Resultant sim (নোট ৩-এর পাশে) ----------
   Two vectors tail-to-tail at angle θ; the parallelogram and the
   triangle (tip-to-tail) view are the same addition. A dot walks the
   triangle path A → B → back along R while playing, so the eye sees
   R = A + B as a journey, not just a formula. */

export function ResultantSim() {
  const [a, setA] = useState(10);
  const [b, setB] = useState(7);
  const [theta, setTheta] = useState(50);
  const loop = useSimLoopState(6000);
  const { phase } = loop;

  const res = vecResultant(a, b, theta);
  const aComp = { x: a, y: 0 };
  const bComp = vecComponents(b, theta);
  const [rMin, rMax] = vecResultantBounds(a, b);

  // geometry: origin bottom-left, A along +x
  const scale = 15;
  const ox = 70,
    oy = 255;
  const px = (x: number) => ox + x * scale;
  const py = (y: number) => oy - y * scale;
  const tipAx = aComp.x,
    tipAy = 0;
  const tipBx = bComp.x,
    tipBy = bComp.y;
  const sumX = tipAx + tipBx,
    sumY = tipAy + tipBy;

  // dot position along the triangle path A -> B -> R (phase thirds)
  let dotX = 0,
    dotY = 0;
  if (phase < 1 / 3) {
    const f = phase * 3;
    dotX = tipAx * f;
    dotY = tipAy * f;
  } else if (phase < 2 / 3) {
    const f = (phase - 1 / 3) * 3;
    dotX = tipAx + tipBx * f;
    dotY = tipAy + tipBy * f;
  } else {
    const f = (phase - 2 / 3) * 3;
    dotX = sumX * (1 - f);
    dotY = sumY * (1 - f);
  }

  return (
    <SimShell
      id="c2-sim-resultant"
      title="লব্ধি — দুই ভেক্টরের যোগ চোখে দেখো"
      loop={loop}
      question="দুটি ভেক্টরের মাঝের কোণ বদলালে লব্ধি কেন বদলে যায়?"
    >
      <svg viewBox="0 0 640 300" className="w-full border border-line bg-cream-2">
        {/* axes */}
        <line x1={ox} y1={oy} x2={620} y2={oy} stroke="#17233B" strokeWidth="1" opacity="0.35" />
        <line x1={ox} y1={oy} x2={ox} y2={15} stroke="#17233B" strokeWidth="1" opacity="0.35" />
        {/* parallelogram: A (bottom), B shifted to A's tip, B (left), R (diagonal) */}
        <polygon
          points={`${px(0)},${py(0)} ${px(tipAx)},${py(tipAy)} ${px(sumX)},${py(sumY)} ${px(tipBx)},${py(tipBy)}`}
          fill="#E3A008"
          opacity="0.14"
        />
        {/* vector A */}
        <line x1={px(0)} y1={py(0)} x2={px(tipAx)} y2={py(tipAy)} stroke="#17233B" strokeWidth="3" />
        <text x={px(tipAx / 2)} y={py(0) + 20} textAnchor="middle" fontSize="13" fontWeight="700" fill="#17233B">
          A = {fmt(a, 0)}
        </text>
        {/* vector B (from origin) */}
        <line x1={px(0)} y1={py(0)} x2={px(tipBx)} y2={py(tipBy)} stroke="#22304F" strokeWidth="3" />
        <text x={px(tipBx) - 8} y={py(tipBy) - 6} textAnchor="end" fontSize="13" fontWeight="700" fill="#22304F">
          B = {fmt(b, 0)}
        </text>
        {/* B shifted to A's tip (triangle law) */}
        <line x1={px(tipAx)} y1={py(tipAy)} x2={px(sumX)} y2={py(sumY)} stroke="#22304F" strokeWidth="2" strokeDasharray="5 4" />
        {/* resultant */}
        <line x1={px(0)} y1={py(0)} x2={px(sumX)} y2={py(sumY)} stroke="#C93A2E" strokeWidth="3.5" />
        <text x={px(sumX) + 8} y={py(sumY) - 6} fontSize="13" fontWeight="700" fill="#C93A2E">
          R = {fmt(res.magnitude)}
        </text>
        {/* angle arc label */}
        <text x={px(0) + 34} y={py(0) - 10} fontSize="12" fill="#17233B" fontWeight="700">
          θ = {fmt(theta, 0)}°
        </text>
        {/* walking dot */}
        <circle cx={px(dotX)} cy={py(dotY)} r="6" fill="#E3A008" stroke="#17233B" strokeWidth="1.5" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="লব্ধি R" value={`${fmt(res.magnitude)} একক`} accent />
        <Stat label="দিক φ (A-এর সঙ্গে)" value={`${fmt(res.directionFromADeg)}°`} />
        <Stat label="B-এর উপাংশ (Bx, By)" value={`${fmt(bComp.x)}, ${fmt(bComp.y)}`} />
        <Stat label="R-এর সীমা" value={`${fmt(rMin, 0)} – ${fmt(rMax, 0)}`} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Slider label="ভেক্টর A-এর মান" value={a} min={2} max={15} step={0.5} unit="একক" onChange={setA} />
        <Slider label="ভেক্টর B-এর মান" value={b} min={2} max={15} step={0.5} unit="একক" onChange={setB} />
        <Slider label="মাঝের কোণ θ" value={theta} min={0} max={180} step={1} unit="°" onChange={setTheta} />
      </div>
      <SubstLine
        formula="R = √(A² + B² + 2AB·cosθ) · φ = tan⁻¹( B·sinθ / (A + B·cosθ) )"
        lines={[
          `R = √(${fmt(a, 1)}² + ${fmt(b, 1)}² + 2 × ${fmt(a, 1)} × ${fmt(b, 1)} × cos${theta}°) = ${fmt(res.magnitude)} একক`,
          `φ = tan⁻¹( ${fmt(b, 1)} × sin${theta}° / (${fmt(a, 1)} + ${fmt(b, 1)} × cos${theta}°) ) = tan⁻¹( ${fmt(bComp.y)} / ${fmt(a + bComp.x)} ) = ${fmt(res.directionFromADeg)}°`,
        ]}
      />
      <PresetRow
        items={[
          {
            label: "কাজের উদাহরণ (A 8, B 6, θ 60°)",
            apply: () => { setA(8); setB(6); setTheta(60); loop.seek(0); loop.pause(); },
          },
          {
            label: "লম্ব অবস্থা (θ = 90°)",
            apply: () => { setTheta(90); loop.seek(0); loop.pause(); },
          },
          {
            label: "বিপরীত দিক (θ = 180°, R সর্বনিম্ন)",
            apply: () => { setTheta(180); loop.seek(0); loop.pause(); },
          },
        ]}
      />
      <WorkedExample>
        A = 8, B = 6, θ = 60° বসাও → R = √(8² + 6² + 2·8·6·cos60°) = √148 ≈{" "}
        <b>12.17 একক</b>, দিক φ = tan⁻¹(6·sin60° / (8 + 6·cos60°)) ≈{" "}
        <b>25.28°</b>। ওপরের readout-এ হুবহু এই দুটো সংখ্যাই দেখা যাবে।
      </WorkedExample>
      <AssumpBox
        items={[
          "দুটি ভেক্টর একই বিন্দু থেকে শুরু হয়ে একই সমতলে আছে ধরা হয়েছে।",
          "এটি ভেক্টর যোগ — স্কেলার যোগ নয়; তাই দিক (কোণ) বদলালে ফলও বদলায়।",
        ]}
      />
    </SimShell>
  );
}

/* ---------- River-boat sim, Chapter 2 framing (নোট ৫-এর পাশে) ----------
   Same river model as Chapter 3 (kinematics), but taught here as pure
   vector addition: v_resultant = v_boat + v_current. The dashed line is
   the resultant's path; the heading trade-off (time vs straight path)
   is the chapter's signature CQ. */

export function VectorRiverSim() {
  const [vb, setVb] = useState(4);
  const [vr, setVr] = useState(3);
  const [heading, setHeading] = useState(0);
  const [width, setWidth] = useState(200);
  const loop = useSimLoopState(5000);
  const { phase } = loop;

  const res = useMemo(
    () => riverResultant(width, vb, vr, heading),
    [width, vb, vr, heading],
  );

  const W = 640,
    Hpx = 300;
  const bankBot = 252,
    bankTop = 48;
  const startX = 110;
  const scale =
    440 / Math.max(190, Math.abs(res.driftM) * 1.12, width * 0.62);
  const boatX = startX + phase * res.driftM * scale;
  const boatY = bankBot - phase * (bankBot - bankTop);
  const landX = startX + res.driftM * scale;
  const headRad = (heading * Math.PI) / 180;
  const arrowLen = 30;
  const ax = boatX - Math.sin(headRad) * arrowLen;
  const ay = boatY - Math.cos(headRad) * arrowLen;

  return (
    <SimShell
      id="c2-sim-river"
      title="নদী-নৌকা — দুই বেগের ভেক্টর যোগ"
      loop={loop}
      question="নৌকার মুখ সোজা ওপারের দিকে রাখলেও নৌকা ভেসে যায় কেন?"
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
        <line x1={startX} y1={bankBot} x2={landX} y2={bankTop} stroke="#C93A2E" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx={landX} cy={bankTop} r="4.5" fill="none" stroke="#C93A2E" strokeWidth="2" />
        <text x={landX + 8} y={bankTop + 4} fontSize="11" fill="#C93A2E" fontWeight="700">পৌঁছানোর বিন্দু</text>
        <line x1={startX} y1={bankBot} x2={startX} y2={bankTop} stroke="#17233B" strokeWidth="1" strokeDasharray="2 5" opacity="0.4" />
        <line x1={boatX} y1={boatY} x2={ax} y2={ay} stroke="#8A5E06" strokeWidth="2.5" />
        <circle cx={boatX} cy={boatY} r="8" fill="#E3A008" stroke="#17233B" strokeWidth="1.5" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="পার হওয়ার সময়" value={`${fmt(res.crossingTimeS, 1)} s`} />
        <Stat label="ভেসে যাওয়া (drift)" value={`${fmt(res.driftM, 1)} m`} accent />
        <Stat label="লব্ধি বেগ" value={`${fmt(res.resultantMs)} m/s`} />
        <Stat label="লব্ধির দিক (আড়াআড়ি থেকে)" value={`${fmt(res.resultantDirFromAcrossDeg, 1)}°`} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Slider label="নৌকার বেগ (স্থির পানিতে) vb" value={vb} min={2} max={8} step={0.5} unit="m/s" onChange={setVb} />
        <Slider label="স্রোতের বেগ vr" value={vr} min={0} max={6} step={0.5} unit="m/s" onChange={setVr} />
        <Slider label="নৌকার মুখ — উজানে কোণ θ" value={heading} min={0} max={60} step={0.5} unit="°" onChange={setHeading} />
        <Slider label="নদীর প্রস্থ" value={width} min={100} max={240} step={20} unit="m" onChange={setWidth} />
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
            apply: () => { setVb(4); setVr(3); setWidth(200); setHeading(0); loop.seek(0); loop.pause(); },
          },
          {
            label: "সোজা পথ — drift শূন্য (θ ≈ 48.6°)",
            apply: () => {
              setVb(4); setVr(3); setWidth(200);
              setHeading(Math.round(shortestPathHeadingDeg(4, 3) * 2) / 2);
              loop.seek(0); loop.pause();
            },
          },
          {
            label: "CQ ২-এর মান (vb 4, vr 3, প্রস্থ 200)",
            apply: () => { setVb(4); setVr(3); setWidth(200); setHeading(0); loop.seek(0); loop.pause(); },
          },
        ]}
      />
      <WorkedExample>
        vb = 4 m/s, vr = 3 m/s, প্রস্থ 200 m, θ = 0° → সময় = 200/4 ={" "}
        <b>50 s</b>, drift = 3 × 50 = <b>150 m</b>, লব্ধি বেগ = √(4² + 3²) ={" "}
        <b>5 m/s</b>। মুখ উজানে 48.59° ঘোরালে drift শূন্য, কিন্তু সময় বেড়ে{" "}
        <b>75.59 s</b> — সিমে দুটো preset-ই চেপে মিলিয়ে দেখো।
      </WorkedExample>
      <AssumpBox
        items={[
          "স্রোতের বেগ পুরো নদীজুড়ে সমান ধরা হয়েছে — বাস্তবে মাঝখানে বেশি, পাড়ে কম।",
          "নৌকার বেগ স্থির পানিতে সারাক্ষণ ধ্রুব; মুখ ঘোরানো ছাড়া বেগ বদলায় না।",
        ]}
      />
    </SimShell>
  );
}

/* ---------- Rain–umbrella sim (নোট ৬-এর পাশে) ----------
   Rain falls vertically; the walker subtracts his own velocity, so the
   rain he FEELS comes tilted. Drops in the scene fall along the
   relative-velocity direction; the umbrella shaft is drawn at exactly
   the computed tilt. */

export function RainSim() {
  const [vr, setVr] = useState(12);
  const [vm, setVm] = useState(6);
  const loop = useSimLoopState(4000);
  const { phase } = loop;

  const res = rainRelative(vr, vm);
  const tilt = res.tiltFromVerticalDeg;

  // drop motion: direction of the rain's relative velocity on screen
  // (x grows right, y grows down): (-vm, +vr) normalised.
  const len = Math.hypot(vm, vr);
  const dx = (-vm / len) * 46;
  const dy = (vr / len) * 46;
  const drops = useMemo(() => {
    const arr: { x: number; y: number; off: number }[] = [];
    for (let i = 0; i < 14; i++) {
      arr.push({
        x: 50 + ((i * 83) % 560),
        y: 18 + ((i * 47) % 120),
        off: (i % 5) / 5,
      });
    }
    return arr;
  }, []);

  // person at centre; umbrella shaft tilted toward walk direction (+x)
  const px0 = 320,
    groundY = 262;
  const tiltRad = (tilt * Math.PI) / 180;
  const shaftTopX = px0 + Math.sin(tiltRad) * 62;
  const shaftTopY = groundY - 96 - Math.cos(tiltRad) * 62;
  // canopy: segment perpendicular to the shaft through its top
  const canHalf = 52;
  const canDx = Math.cos(tiltRad) * canHalf;
  const canDy = Math.sin(tiltRad) * canHalf;

  return (
    <SimShell
      id="c2-sim-rain"
      title="বৃষ্টি-ছাতা — আপেক্ষিক বেগ যেদিকে, ছাতা সেদিকে"
      loop={loop}
      question="দাঁড়িয়ে থাকলে বৃষ্টি সোজা পড়ে, হাঁটতে শুরু করলেই তির্যক লাগে কেন?"
    >
      <svg viewBox="0 0 640 300" className="w-full border border-line bg-cream-2">
        {/* rain drops along the relative direction */}
        {drops.map((d, i) => {
          const f = (phase + d.off) % 1;
          const x = d.x + dx * f * 3.2;
          const y = d.y + dy * f * 3.2;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x + dx * 0.55}
              y2={y + dy * 0.55}
              stroke="#22304F"
              strokeWidth="2"
              opacity="0.55"
            />
          );
        })}
        {/* ground */}
        <line x1={0} y1={groundY} x2={640} y2={groundY} stroke="#17233B" strokeWidth="2" />
        {/* person: head + body + legs (simple khata-style figure) */}
        <circle cx={px0} cy={groundY - 96} r="10" fill="#E3A008" stroke="#17233B" strokeWidth="1.5" />
        <line x1={px0} y1={groundY - 86} x2={px0} y2={groundY - 44} stroke="#17233B" strokeWidth="3" />
        <line x1={px0} y1={groundY - 44} x2={px0 - 14} y2={groundY} stroke="#17233B" strokeWidth="3" />
        <line x1={px0} y1={groundY - 44} x2={px0 + 16} y2={groundY} stroke="#17233B" strokeWidth="3" />
        {/* arm to umbrella handle */}
        <line x1={px0} y1={groundY - 74} x2={px0 + 10} y2={groundY - 96} stroke="#17233B" strokeWidth="2.5" />
        {/* umbrella shaft + canopy */}
        <line x1={px0 + 10} y1={groundY - 96} x2={shaftTopX} y2={shaftTopY} stroke="#C93A2E" strokeWidth="2.5" />
        <line
          x1={shaftTopX - canDx}
          y1={shaftTopY + canDy}
          x2={shaftTopX + canDx}
          y2={shaftTopY - canDy}
          stroke="#C93A2E"
          strokeWidth="4"
        />
        {/* walking direction */}
        <text x={px0 + 60} y={groundY + 22} fontSize="12" fill="#17233B" fontWeight="700">
          মানুষের বেগ → {fmt(vm, 0)} m/s
        </text>
        <text x={16} y={30} fontSize="12" fill="#22304F">
          বৃষ্টি খাড়া নিচে: {fmt(vr, 0)} m/s — কিন্তু চলন্ত মানুষের কাছে তির্যক
        </text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="ছাতার কোণ (উল্লম্ব থেকে)" value={`${fmt(tilt)}°`} accent />
        <Stat label="আপেক্ষিক বৃষ্টির বেগ" value={`${fmt(res.relativeSpeedMs)} m/s`} />
        <Stat label="আপেক্ষিক উপাংশ (অনুভূমিক)" value={`${fmt(vm, 0)} m/s`} />
        <Stat label="আপেক্ষিক উপাংশ (উল্লম্ব)" value={`${fmt(vr, 0)} m/s`} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Slider label="বৃষ্টির বেগ vr" value={vr} min={4} max={20} step={1} unit="m/s" onChange={setVr} />
        <Slider label="মানুষের বেগ vm" value={vm} min={0} max={10} step={0.5} unit="m/s" onChange={setVm} />
      </div>
      <SubstLine
        formula="ছাতার কোণ θ = tan⁻¹(vm / vr) · আপেক্ষিক বেগ = √(vr² + vm²)"
        lines={[
          `θ = tan⁻¹(${fmt(vm, 1)} / ${fmt(vr, 1)}) = ${fmt(tilt)}°`,
          `আপেক্ষিক বেগ = √(${fmt(vr, 1)}² + ${fmt(vm, 1)}²) = ${fmt(res.relativeSpeedMs)} m/s`,
        ]}
      />
      <PresetRow
        items={[
          {
            label: "কাজের উদাহরণ (বৃষ্টি 10, মানুষ 4)",
            apply: () => { setVr(10); setVm(4); loop.seek(0); loop.pause(); },
          },
          {
            label: "দাঁড়িয়ে থাকা মানুষ (vm = 0)",
            apply: () => { setVm(0); loop.seek(0); loop.pause(); },
          },
          {
            label: "দৌড়ানো মানুষ (vm = 10)",
            apply: () => { setVm(10); loop.seek(0); loop.pause(); },
          },
        ]}
      />
      <WorkedExample>
        বৃষ্টি 10 m/s, মানুষ 4 m/s বসাও → ছাতার কোণ = tan⁻¹(4/10) ≈{" "}
        <b>21.80°</b>, আপেক্ষিক বেগ = √(10² + 4²) ≈ <b>10.77 m/s</b>। মানুষ
        থেমে গেলে (vm = 0) কোণ শূন্য — ছাতা সোজা ধরলেই চলে; এই কারণেই
        দৌড়ালে ছাতা আরও হেলাতে হয়।
      </WorkedExample>
      <AssumpBox
        items={[
          "বৃষ্টি ঠিক খাড়া নিচে পড়ে — বাতাস নেই, ফোঁটার বেগ ধ্রুব।",
          "মানুষ ধ্রুব বেগে সোজা পথে হাঁটে; ছাতা আপেক্ষিক বেগের দিকেই ধরা হয়।",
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

export function CqPractice2() {
  // CQ-1 (resultant of two forces) — computed live from lib/physics
  const r60 = vecResultant(8, 6, 60);
  const r120 = vecResultant(8, 6, 120);
  // CQ-2 (river-boat) — computed live
  const rcMin = riverResultant(200, 4, 3, 0);
  const headShort = shortestPathHeadingDeg(4, 3);
  const rcShort = riverResultant(200, 4, 3, headShort);
  // CQ-3 (VERIFICATION type) — the stimulus claims R = 18 for A=10, B=6
  // at 60 deg; the truth and the bounds are computed live.
  const rTrue = vecResultant(10, 6, 60);
  const [bMin, bMax] = vecResultantBounds(10, 6);

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ১ · প্যাটার্ন: দুই বলের লব্ধি — মান, দিক, আর কোণ বদলালে রায়
        </p>
        <p className="mono mt-1 text-xs text-navy/60">
          এই প্রশ্নটি Kinetics-এর নিজের লেখা — বোর্ডে বারবার আসা লব্ধি-নির্ণয়
          আর্কিটাইপে সাজানো অনুশীলন।
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি বাক্সের ওপর একই বিন্দুতে দুটি বল কাজ করছে —{" "}
          <b>8 N</b> ও <b>6 N</b>, আর বল দুটির মধ্যবর্তী কোণ <b>60°</b>।
        </p>
        <p className="mt-3 font-semibold">ক. লব্ধি (Resultant) কাকে বলে?</p>
        <RefLink href="#c2-s3">নোট ৩-এর শুরুতে আছে: লব্ধির সংজ্ঞা</RefLink>
        <Ans>
          দুই বা ততোধিক ভেক্টরের সম্মিলিত ফলের সমান একটি মাত্র ভেক্টরকে ওই
          ভেক্টরগুলোর লব্ধি বলে — লব্ধি একাই মূল ভেক্টরগুলোর পুরো কাজটা করে।
        </Ans>
        <p className="mt-3 font-semibold">
          খ. দুটি ভেক্টরের মধ্যবর্তী কোণ 0° হলে লব্ধি সর্বোচ্চ হয় কেন?
          ব্যাখ্যা করো।
        </p>
        <RefLink href="#c2-lab-resultant">
          নোট ৩-এর Formula Lab-এ: R = √(A² + B² + 2AB·cosθ) — cosθ-এর ভূমিকা
        </RefLink>
        <Ans>
          R² = A² + B² + 2AB·cosθ। A ও B স্থির থাকলে R নির্ভর করে শুধু
          cosθ-এর ওপর। θ = 0° হলে cosθ = 1 — সর্বোচ্চ মান — তাই R²-ও
          সর্বোচ্চ হয় এবং R = A + B দাঁড়ায়। দুই ভেক্টর একই দিকে কাজ করলে
          কেউ কারো বল নষ্ট করে না, পুরোটাই যোগ হয় — এটাই কারণ।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. বল দুটির লব্ধির মান ও দিক নির্ণয় করো।
        </p>
        <RefLink href="#c2-sim-resultant">
          নোট ৩-এর পাশের লব্ধি সিমুলেশনে: A 8, B 6, θ 60° preset চাপলেই এই
          হিসাবটা
        </RefLink>
        <Ans>
          R = √(8² + 6² + 2 × 8 × 6 × cos60°) = √148 ≈{" "}
          <b>{fmt(r60.magnitude)} N</b>
          <br />
          দিক: tanφ = (6·sin60°)/(8 + 6·cos60°) থেকে φ ≈{" "}
          <b>{fmt(r60.directionFromADeg)}°</b> — 8 N বলের দিকের সঙ্গে।
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. মধ্যবর্তী কোণ 60°-এর বদলে 120° করা হলে লব্ধি বাড়বে না কমবে —
          গাণিতিক বিশ্লেষণসহ মতামত দাও।
        </p>
        <RefLink href="#c2-lab-resultant">
          নোট ৩-এর Formula Lab-এ: কোণ বাড়লে cosθ কমে — R-এর ওপর প্রভাব
        </RefLink>
        <Ans>
          θ = 120° হলে cos120° = −0.5, তাই R = √(64 + 36 − 48) = √52 ≈{" "}
          <b>{fmt(r120.magnitude)} N</b> — আগের {fmt(r60.magnitude)} N-এর
          চেয়ে অনেক কম। দিকও বদলে φ ≈ <b>{fmt(r120.directionFromADeg)}°</b>{" "}
          হয়ে যায় (লব্ধি ছোট বলটির দিকে বেশি হেলে পড়ে)।
          <br />
          মতামত: <b>লব্ধি কমবে।</b> কোণ 90° পেরোলেই cosθ ঋণাত্মক হয়ে যায় —
          অর্থাৎ দুটি বল তখন আংশিকভাবে একে অন্যকে কাটতে থাকে; কোণ যত বাড়ে,
          কাটাকাটি তত বেশি।
        </Ans>
      </div>

      <div className="rounded-md border border-line bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ২ · প্যাটার্ন: নদী-নৌকা — সময় বনাম সোজা পথ
        </p>
        <p className="mono mt-1 text-xs text-navy/60">
          এই প্রশ্নটি Kinetics-এর নিজের লেখা — বোর্ডে বারবার আসা নদী-নৌকা
          আর্কিটাইপে সাজানো অনুশীলন।
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি নদীর প্রস্থ <b>200 m</b>। স্রোতের বেগ{" "}
          <b>3 m/s</b>। একটি নৌকা স্থির পানিতে <b>4 m/s</b> বেগে চলতে পারে।
        </p>
        <p className="mt-3 font-semibold">ক. আপেক্ষিক বেগ কাকে বলে?</p>
        <RefLink href="#c2-s4">নোট ৪-এর শুরুতে আছে: আপেক্ষিক বেগের সংজ্ঞা</RefLink>
        <Ans>
          একটি বস্তুর সাপেক্ষে অন্য বস্তুর বেগকে প্রথমটির সাপেক্ষে
          দ্বিতীয়টির আপেক্ষিক বেগ বলে: v<sub>আপেক্ষিক</sub> = v
          <sub>বস্তু</sub> − v<sub>পর্যবেক্ষক</sub>।
        </Ans>
        <p className="mt-3 font-semibold">
          খ. নৌকার মুখ সোজা আড়াআড়ি রাখলেও নৌকাটি ভেসে যায় কেন? ব্যাখ্যা
          করো।
        </p>
        <RefLink href="#c2-lab-river">
          নোট ৫-এর Formula Lab-এ: লব্ধি বেগ = নৌকার বেগ + স্রোতের বেগ
        </RefLink>
        <Ans>
          নৌকার আসল বেগ তার নিজের বেগ নয় — নৌকার বেগ আর স্রোতের বেগের
          ভেক্টর যোগ (লব্ধি)। মুখ আড়াআড়ি হলেও স্রোতের উপাংশটা থেকেই যায়,
          তাই লব্ধির দিক তির্যক হয় এবং নৌকা স্রোতের দিকে ভাসতে ভাসতে অপর
          পাড়ে পৌঁছায় — এই সিমের হিসেবে {fmt(rcMin.driftM, 0)} m পর্যন্ত।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. ন্যূনতম সময়ে নদী পার হলে সময় ও ভেসে যাওয়ার দূরত্ব নির্ণয়
          করো।
        </p>
        <RefLink href="#c2-sim-river">
          নোট ৫-এর পাশের নদী-নৌকা সিমুলেশনে: "ন্যূনতম সময়" preset-এ এই
          হিসাবটা
        </RefLink>
        <Ans>
          ন্যূনতম সময়ে মুখ সোজা আড়াআড়ি: t = প্রস্থ/vb = 200/4 ={" "}
          <b>{fmt(rcMin.crossingTimeS, 0)} s</b>। এই সময়ে স্রোত ভাসিয়ে
          নেয় drift = vr × t = 3 × {fmt(rcMin.crossingTimeS, 0)} ={" "}
          <b>{fmt(rcMin.driftM, 0)} m</b>। (লব্ধি বেগ তখন √(4² + 3²) ={" "}
          {fmt(rcMin.resultantMs, 0)} m/s।)
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. নৌকাটি কি সরাসরি বিপরীত পাড়ের ঘাটে পৌঁছাতে পারবে? গাণিতিক
          বিশ্লেষণসহ মতামত দাও।
        </p>
        <RefLink href="#c2-lab-river">
          নোট ৫-এর Formula Lab-এ: সোজা পথের শর্ত sinθ = vr/vb
        </RefLink>
        <Ans>
          সরাসরি পৌঁছাতে হলে drift শূন্য চাই: মুখ উজানে θ কোণে ঘোরালে
          vb·sinθ = vr → sinθ = 3/4 → θ = <b>{fmt(headShort)}°</b>। শর্ত পূরণ
          সম্ভব, কারণ vb (4) &gt; vr (3)।
          <br />
          তখন আড়াআড়ি উপাংশ vb·cosθ = {fmt(rcShort.acrossMs)} m/s, সময়
          লাগে t = 200/{fmt(rcShort.acrossMs)} ={" "}
          <b>{fmt(rcShort.crossingTimeS)} s</b> — ন্যূনতম সময়ের চেয়ে
          প্রায় {fmt(rcShort.crossingTimeS - rcMin.crossingTimeS, 0)} s
          বেশি।
          <br />
          মতামত: <b>পারবে, তবে সময়ের মূল্য দিয়ে।</b> ঘাটে পৌঁছানো জরুরি
          হলে এই বাড়তি সময়টাই সঠিক সিদ্ধান্ত।
        </Ans>
      </div>

      <div className="rounded-md border border-ink bg-white p-5 sm:p-6">
        <p className="text-sm font-bold text-redpen">
          CQ ৩ · প্যাটার্ন: যাচাই — "প্রশ্নটা কি সামঞ্জস্যপূর্ণ?"
        </p>
        <p className="mono mt-1 text-xs text-navy/60">
          এই প্রশ্নটি Kinetics-এর নিজের লেখা — পরীক্ষার হলে সন্দেহজনক তথ্য
          যাচাই করার দক্ষতা অনুশীলনের জন্য সাজানো। (বোর্ড পরীক্ষায় এমন
          ত্রুটিপূর্ণ তথ্য সত্যিই এসেছে — নিজেকে দোষ দেওয়ার আগে যাচাই
          করাটাই দক্ষতা।)
        </p>
        <p className="mt-2 leading-relaxed">
          <b>উদ্দীপক:</b> একটি ল্যাব-রিপোর্টে লেখা আছে: দুটি ভেক্টরের মান{" "}
          <b>10 একক</b> ও <b>6 একক</b> এবং তাদের মধ্যবর্তী কোণ <b>60°</b>।
          রিপোর্টের দাবি — ভেক্টর দুটির লব্ধির মান <b>18 একক</b> এবং লব্ধিটি
          প্রথম ভেক্টরের সঙ্গে <b>60°</b> কোণে আছে।
        </p>
        <p className="mt-3 font-semibold">ক. সামান্তরিক সূত্রটি লেখো।</p>
        <RefLink href="#c2-s3">নোট ৩-তে আছে: সামান্তরিক সূত্র</RefLink>
        <Ans>
          দুটি ভেক্টরকে একটি সামান্তরিকের দুই সন্নিহিত বাহু ধরা হলে, তাদের
          লব্ধি হয় ওই সামান্তরিকের কর্ণটি — যার মান R = √(A² + B² +
          2AB·cosθ)।
        </Ans>
        <p className="mt-3 font-semibold">
          খ. কোনো লব্ধির মানই A + B-এর চেয়ে বড় হতে পারে না কেন? ব্যাখ্যা
          করো।
        </p>
        <RefLink href="#c2-lab-resultant">
          নোট ৩-এর Formula Lab-এ: R-এর সীমা |A − B| ≤ R ≤ A + B
        </RefLink>
        <Ans>
          R² = A² + B² + 2AB·cosθ, আর cosθ-এর সর্বোচ্চ মান 1 (θ = 0° হলে)।
          তাই R²-এর সর্বোচ্চ মান (A + B)², অর্থাৎ R ≤ A + B। দুই ভেক্টর একই
          দিকে পুরোপুরি যোগ হলেই এই সীমা ছোঁয়া যায় — এর বেশি কখনোই নয়,
          কারণ যোগের বাইরে বাড়তি কিছু আসার জায়গা নেই।
        </Ans>
        <p className="mt-3 font-semibold">
          গ. উদ্দীপকের ভেক্টর দুটির প্রকৃত লব্ধির মান ও দিক নির্ণয় করো।
        </p>
        <RefLink href="#c2-sim-resultant">
          নোট ৩-এর পাশের লব্ধি সিমুলেশনে: A 10, B 6, θ 60° বসিয়ে নিজে
          মিলিয়ে দেখো
        </RefLink>
        <Ans>
          R = √(10² + 6² + 2 × 10 × 6 × cos60°) = √(100 + 36 + 60) = √196 ={" "}
          <b>{fmt(rTrue.magnitude, 0)} একক</b>
          <br />
          দিক: tanφ = (6·sin60°)/(10 + 6·cos60°) = 5.20/13 → φ ≈{" "}
          <b>{fmt(rTrue.directionFromADeg)}°</b>।
        </Ans>
        <p className="mt-3 font-semibold">
          ঘ. রিপোর্টের দাবি দুটি (লব্ধি 18 একক, দিক 60°) কি সামঞ্জস্যপূর্ণ?
          যাচাই করে মতামত দাও।
        </p>
        <RefLink href="#c2-sanity">
          এই পেজের Sanity Check-এ: সীমা যাচাই — যেকোনো দাবি আগে সীমা দিয়ে
          মাপো
        </RefLink>
        <Ans>
          <b>প্রথম দাবি (R = 18):</b> খ অংশে দেখেছি R-এর সর্বোচ্চ সম্ভব মান
          A + B = {fmt(bMax, 0)} একক। 18 &gt; {fmt(bMax, 0)} — তাই এই মান{" "}
          <b>অসম্ভব</b>, কোণ যাই হোক। (সর্বনিম্ন সীমা |A − B| ={" "}
          {fmt(bMin, 0)} একক।)
          <br />
          <b>দ্বিতীয় দাবি (দিক 60°):</b> গ অংশের হিসেবে প্রকৃত দিক ≈{" "}
          {fmt(rTrue.directionFromADeg)}° — লব্ধি সবসময় বড় ভেক্টরটির
          কাছাকাছি থাকে, তাই দিক 60° (মাঝের কোণটাই) হওয়ার প্রশ্নই ওঠে না।
          <br />
          মতামত: <b>রিপোর্টের দুটি দাবিই ভুল — তথ্য সামঞ্জস্যপূর্ণ নয়।</b>{" "}
          সম্ভবত মান বা কোণ ছাপতে/লিখতে ভুল হয়েছে। হলে এমন কিছু পেলে
          নিজেকে দোষ না দিয়ে প্রথমে সীমা দিয়ে যাচাই করো — সেটাই এই
          প্রশ্নের আসল দক্ষতা।
        </Ans>
      </div>
    </div>
  );
}

/* ---------- Sanity check (Chapter 2 version) ---------- */

export function SanityCheck2() {
  const checks = [
    {
      name: "সীমা (Limit) — এই অধ্যায়ের সবচেয়ে বড় অস্ত্র",
      text: "যেকোনো লব্ধিকে আগে সীমা দিয়ে মাপো: |A − B| ≤ R ≤ A + B। উত্তর (বা প্রশ্নের দাবি) এই সীমার বাইরে গেলেই থামো — হয় তোমার হিসাব ভুল, নয়তো প্রশ্নের তথ্যই ত্রুটিপূর্ণ। দিকের জন্যও সীমা আছে: লব্ধি সবসময় বড় ভেক্টরটির দিকে বেশি হেলে থাকে।",
    },
    {
      name: "চিহ্ন (Sign)",
      text: "ডট গুণন ঋণাত্মক এলো মানে ভেক্টর দুটির কোণ স্থূলকোণ (90°-এর বেশি) — ভুল নয়। ক্রস গুণনের চিহ্ন শুধু দিক বোঝায় (পেজের ভেতরে না বাইরে); মান নেওয়ার সময় ঋণাত্মক চিহ্নটা ফেলে দাও। উপাংশ ঋণাত্মক হতে পারে — ভেক্টরটা অক্ষের বিপরীত দিকে আছে, এই যা।",
    },
    {
      name: "একক ও কোণ (Unit)",
      text: "যোগ-বিয়োগ শুধু একই জাতের ভেক্টরে হয় — বেগের সঙ্গে বল যোগ হয় না। কোণ ডিগ্রিতে না রেডিয়ানে, ক্যালকুলেটরের মোডটা আগে দেখে নাও — ভেক্টরের অর্ধেক ভুলই এখানে। দিক লিখতে হলে কার সাপেক্ষে (কোন অক্ষ/কোন ভেক্টর) সেটা উল্লেখ করা বাধ্যতামূলক।",
    },
    {
      name: "উদ্দীপক আবার পড়ো",
      text: "কোণটা দুই ভেক্টরের মধ্যবর্তী তো, নাকি অক্ষের সঙ্গে? নদীর প্রশ্নে 'সবচেয়ে কম সময়ে' না 'সরাসরি ঘাটে' — কোনটা চাওয়া হয়েছে? উত্তর অস্বাভাবিক লাগলে নিজেকে দোষ দেওয়ার আগে উদ্দীপকের সংখ্যাগুলো সীমা দিয়ে একবার যাচাই করো; প্রশ্নে ত্রুটি থাকতেই পারে, প্রথম দক্ষতা হলো সেটা ধরা।",
    },
  ];
  return (
    <div
      id="c2-sanity"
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

/* ---------- MCQ quick check (Chapter 2) ---------- */

const MCQS2: {
  q: string;
  options: string[];
  answer: number;
  why: string;
  ref: { href: string; label: string };
}[] = [
  {
    q: "3 একক ও 4 একক মানের দুটি ভেক্টর পরস্পর লম্বভাবে থাকলে লব্ধির মান কত?",
    options: ["1 একক", "5 একক", "7 একক", "12 একক"],
    answer: 1,
    why: "θ = 90° হলে cosθ = 0, তাই R = √(3² + 4²) = 5 একক — চেনা 3-4-5 ত্রিভুজ।",
    ref: { href: "#c2-lab-resultant", label: "নোট ৩-এর Formula Lab: লব্ধির সূত্র" },
  },
  {
    q: "দুটি ভেক্টরের লব্ধি সবচেয়ে কম হয় যখন তাদের মধ্যবর্তী কোণ —",
    options: ["0°", "45°", "90°", "180°"],
    answer: 3,
    why: "θ = 180° হলে cosθ = −1, R = |A − B| — দুই ভেক্টর একে অন্যকে সবচেয়ে বেশি কাটে।",
    ref: { href: "#c2-lab-resultant", label: "নোট ৩-এর Formula Lab: R-এর সীমা" },
  },
  {
    q: "একক ভেক্টরের (Unit Vector) মান কত?",
    options: ["0", "1", "ওই ভেক্টরের মানের সমান", "অসীম"],
    answer: 1,
    why: "একক ভেক্টর = ভেক্টর ÷ তার মান — মান সবসময় ঠিক 1, কাজ শুধু দিক দেখানো।",
    ref: { href: "#c2-lab-component", label: "নোট ২-এর Formula Lab: একক ভেক্টর" },
  },
  {
    q: "A = 3î + 4ĵ হলে |A| = কত?",
    options: ["1", "5", "7", "25"],
    answer: 1,
    why: "|A| = √(3² + 4²) = √25 = 5। বর্গ করতে ভুলে 7 লেখাটাই চেনা ফাঁদ।",
    ref: { href: "#c2-lab-component", label: "নোট ২-এর Formula Lab: মান বের করা" },
  },
  {
    q: "দুটি ভেক্টরের জন্য A·B = 0 হলে ভেক্টর দুটি পরস্পরের —",
    options: ["সমান্তরাল", "সমান", "লম্ব", "বিপরীতমুখী"],
    answer: 2,
    why: "A·B = |A||B|cosθ = 0 মানেই cosθ = 0, অর্থাৎ θ = 90° — ভেক্টর দুটি লম্ব।",
    ref: { href: "#c2-lab-dot", label: "নোট ৭-এর Formula Lab: লম্ব হওয়ার শর্ত" },
  },
  {
    q: "|A × B| দিয়ে সরাসরি পাওয়া যায় —",
    options: [
      "কৃতকাজ",
      "A ও B দিয়ে গঠিত সামান্তরিকের ক্ষেত্রফল",
      "ভেক্টর দুটির মধ্যবর্তী কোণ",
      "লব্ধির দিক",
    ],
    answer: 1,
    why: "|A × B| = |A||B|sinθ — ঠিক সামান্তরিকের ক্ষেত্রফলের সূত্র (ভূমি × উচ্চতা)।",
    ref: { href: "#c2-lab-cross", label: "নোট ৮-এর Formula Lab: ক্ষেত্রফল" },
  },
  {
    q: "বৃষ্টি খাড়া নিচে 10 m/s বেগে পড়ছে। 4 m/s বেগে হাঁটা মানুষ ছাতাটি উল্লম্বের সঙ্গে কত কোণে হেলিয়ে ধরবে?",
    options: ["0°", "21.8°", "45°", "68.2°"],
    answer: 1,
    why: "কোণ = tan⁻¹(vm/vr) = tan⁻¹(4/10) ≈ 21.8° — পাশের ছাতা সিমুলেশনে নিজে মিলিয়ে দেখো।",
    ref: { href: "#c2-sim-rain", label: "নোট ৬-এর পাশের বৃষ্টি-ছাতা সিমুলেশন" },
  },
  {
    q: "নদীতে drift শূন্য (সোজা পথ) হওয়ার শর্ত কোনটি?",
    options: ["vb·cosθ = vr", "vb = vr", "vb·sinθ = vr", "θ = 90°"],
    answer: 2,
    why: "উজানে ঘোরানো মুখের স্রোতমুখী-বিপরীত উপাংশ vb·sinθ-কে স্রোত vr-এর সমান হতে হবে — শর্ত পূরণে vb > vr আবশ্যক।",
    ref: { href: "#c2-lab-river", label: "নোট ৫-এর Formula Lab: সোজা পথের শর্ত" },
  },
];

export function McqQuiz2() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = MCQS2.filter((mc, i) => picked[i] === mc.answer).length;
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
      {MCQS2.map((mc, i) => {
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
            {score} / {MCQS2.length}
          </span>
          {done === MCQS2.length &&
            (score === MCQS2.length
              ? " — সব ঠিক!"
              : " — যেগুলো ভুল হলো, সংশ্লিষ্ট নোটটা আবার পড়ে সিমুলেশনে যাচাই করো।")}
        </p>
      </div>
    </div>
  );
}
