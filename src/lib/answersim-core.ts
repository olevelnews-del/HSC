/**
 * Question-side ANSWER-SIM core (founder's spec, 2026-12-05): beside a
 * question the sim RUNS with the question's own numbers, the ANSWER is a
 * direct readout, the student can change the numbers and the answer
 * updates, and there is NO formula prose — a "নোটে দেখো" button jumps to
 * the exact note part instead.
 *
 * This file is pure TypeScript (no JSX) so the exact compute functions
 * the page renders can be verified headlessly against the question
 * bank's printed answers. Every formula comes from src/lib/physics.ts,
 * the TypeScript mirror of the Python models.
 */

import {
  G,
  workJ,
  workDotProductJ,
  kineticEnergyJ,
  potentialEnergyJ,
  springForceN,
  springPotentialEnergyJ,
  springLaunchSpeedMs,
  springConstantFromLoad,
  fallingBodyStateG,
  freeFallTimeG,
  heightAtTime,
  vyAtTime,
  heightWhereKeIsMultipleOfPe,
  keFromMomentumJ,
  speedAfterWork,
  pumpPowerW,
  massFromPowerKg,
  outputPowerW,
  wattsToHp,
  gravitationalWorkJ,
  bankedCurveSpeedMs,
} from "./physics";

export type ParamDef = {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  /** Render as a number input instead of a slider (vector components,
   *  astronomical/tiny values). */
  input?: boolean;
};

export type Readout = {
  key: string;
  label: string;
  value: number | string;
  unit?: string;
};

export type SceneKind =
  | "pull"
  | "fall"
  | "proj"
  | "spring"
  | "pump"
  | "incline"
  | "bullet"
  | "lift"
  | "swing";

export type KindDef = {
  title: string;
  params: ParamDef[];
  scene?: SceneKind;
  compute: (v: Record<string, number>) => Readout[];
};

export type AnswerSimSpec = {
  kind: string;
  /** Initial parameter values — the question's OWN numbers. */
  v: Record<string, number>;
  /** Readout keys highlighted as the question's answer. */
  accent: string[];
  /** Verification only (not rendered): the bank's printed answer for
   *  each readout key, with a relative tolerance (default 0.01). */
  expect?: { key: string; value: number; tol?: number }[];
  /** Params rendered as number inputs for this item. */
  inputKeys?: string[];
};

/* ---------- display formatting ---------- */

const SUP: Record<string, string> = {
  "-": "⁻",
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
};

/** Compact value formatting: ordinary numbers grouped with up to 2
 *  decimals; very large/small numbers in ×10ⁿ form (bank style). */
export function fmtVal(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e7 || a < 1e-3) {
    const exp = Math.floor(Math.log10(a));
    const mant = n / 10 ** exp;
    const sup = String(exp)
      .split("")
      .map((c) => SUP[c] ?? c)
      .join("");
    return `${mant.toLocaleString("en-US", { maximumFractionDigits: 2 })}×10${sup}`;
  }
  return n.toLocaleString("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  });
}

const rad = (d: number) => (d * Math.PI) / 180;
const P = (
  key: string,
  label: string,
  unit: string,
  min: number,
  max: number,
  step = 1,
  input = false,
): ParamDef => ({ key, label, unit, min, max, step, input });
const R = (
  key: string,
  label: string,
  value: number | string,
  unit?: string,
): Readout => ({ key, label, value, unit });

/* ---------- the kind registry ---------- */

export const SIM_KINDS: Record<string, KindDef> = {
  /* W = F·s·cosθ — animated pull */
  workAngle: {
    title: "কোণে টানা ব্লক",
    scene: "pull",
    params: [
      P("F", "বল F", "N", 1, 2000, 1),
      P("s", "সরণ s", "m", 0.1, 100, 0.1),
      P("th", "কোণ θ", "°", 0, 180, 1),
    ],
    compute: (v: Record<string, number>) => [R("W", "কৃতকাজ W", workJ(v.F, v.s, v.th), "J")],
  },

  /* Applied force at an angle + friction on the flat (bank F-98) */
  workFriction: {
    title: "কোণে টান + ঘর্ষণ",
    scene: "pull",
    params: [
      P("F", "প্রযুক্ত বল F", "N", 1, 1000, 1),
      P("s", "সরণ s", "m", 0.1, 100, 0.1),
      P("th", "কোণ θ", "°", 0, 90, 1),
      P("fk", "ঘর্ষণ বল fk", "N", 0, 500, 1),
    ],
    compute: (v: Record<string, number>) => {
      const wa = workJ(v.F, v.s, v.th);
      const wf = -v.fk * v.s;
      return [
        R("Wapp", "প্রযুক্ত বলের কাজ", wa, "J"),
        R("Wf", "ঘর্ষণের কাজ", wf, "J"),
        R("Wnet", "নীট কাজ", wa + wf, "J"),
      ];
    },
  },

  /* W = F · d for 3-component vectors (static, algebraic) */
  workDot: {
    title: "ডট গুণফল — বল × সরণ",
    params: [
      P("fx", "Fₓ", "N", -1e6, 1e6, 0.01, true),
      P("fy", "F_y", "N", -1e6, 1e6, 0.01, true),
      P("fz", "F_z", "N", -1e6, 1e6, 0.01, true),
      P("dx", "dₓ", "m", -1e6, 1e6, 0.01, true),
      P("dy", "d_y", "m", -1e6, 1e6, 0.01, true),
      P("dz", "d_z", "m", -1e6, 1e6, 0.01, true),
    ],
    compute: (v: Record<string, number>) => [
      R(
        "W",
        "কৃতকাজ W",
        workDotProductJ([v.fx, v.fy, v.fz], [v.dx, v.dy, v.dz]),
        "J",
      ),
    ],
  },

  /* Find d_y so that W = 0 (bank G-50) */
  workDotZero: {
    title: "কাজ শূন্য হতে d_y কত?",
    params: [
      P("fx", "Fₓ", "N", -1e6, 1e6, 0.01, true),
      P("fy", "F_y", "N", -1e6, 1e6, 0.01, true),
      P("fz", "F_z", "N", -1e6, 1e6, 0.01, true),
      P("dx", "dₓ", "m", -1e6, 1e6, 0.01, true),
      P("dz", "d_z", "m", -1e6, 1e6, 0.01, true),
    ],
    compute: (v: Record<string, number>) => {
      const dy = v.fy !== 0 ? -(v.fx * v.dx + v.fz * v.dz) / v.fy : NaN;
      return [
        R("dy", "d_y-এর মান", dy, "m"),
        R("W", "তখন কৃতকাজ W", 0, "J"),
      ];
    },
  },

  /* Angle between two vectors + their dot product (bank D-27) */
  vecAngle: {
    title: "দুই ভেক্টরের মধ্যবর্তী কোণ",
    params: [
      P("fx", "Fₓ", "N", -1e6, 1e6, 0.01, true),
      P("fy", "F_y", "N", -1e6, 1e6, 0.01, true),
      P("fz", "F_z", "N", -1e6, 1e6, 0.01, true),
      P("dx", "dₓ", "m", -1e6, 1e6, 0.01, true),
      P("dy", "d_y", "m", -1e6, 1e6, 0.01, true),
      P("dz", "d_z", "m", -1e6, 1e6, 0.01, true),
    ],
    compute: (v: Record<string, number>) => {
      const w = workDotProductJ([v.fx, v.fy, v.fz], [v.dx, v.dy, v.dz]);
      const mf = Math.hypot(v.fx, v.fy, v.fz);
      const md = Math.hypot(v.dx, v.dy, v.dz);
      const cos = mf > 0 && md > 0 ? w / (mf * md) : NaN;
      const th = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
      return [R("W", "ডট গুণফল F·d", w, "J"), R("th", "মধ্যবর্তী কোণ θ", th, "°")];
    },
  },

  /* P = F · v (and W = P·t) — bank D-13/D-14 */
  powerDot: {
    title: "ক্ষমতা = বল · বেগ",
    params: [
      P("fx", "Fₓ", "N", -1e6, 1e6, 0.01, true),
      P("fy", "F_y", "N", -1e6, 1e6, 0.01, true),
      P("fz", "F_z", "N", -1e6, 1e6, 0.01, true),
      P("vx", "vₓ", "m/s", -1e6, 1e6, 0.01, true),
      P("vy", "v_y", "m/s", -1e6, 1e6, 0.01, true),
      P("vz", "v_z", "m/s", -1e6, 1e6, 0.01, true),
      P("t", "সময় t", "s", 0, 600, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const p = workDotProductJ([v.fx, v.fy, v.fz], [v.vx, v.vy, v.vz]);
      return [R("P", "ক্ষমতা P", p, "W"), R("W", "কৃতকাজ W = P·t", p * v.t, "J")];
    },
  },

  /* Constant force from rest over time: a from s & t (bank F-97) */
  workAccel: {
    title: "স্থির বল — সরণ থেকে কাজ",
    scene: "pull",
    params: [
      P("m", "ভর m", "kg", 0.5, 200, 0.5),
      P("s", "সরণ s", "m", 1, 300, 1),
      P("t", "সময় t", "s", 0.5, 30, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const a = (2 * v.s) / (v.t * v.t);
      const F = v.m * a;
      return [
        R("a", "ত্বরণ a", a, "m/s²"),
        R("F", "বল F = ma", F, "N"),
        R("W", "কৃতকাজ W = F·s", F * v.s, "J"),
      ];
    },
  },

  /* Lifting energy n times: total = n·m·g·h */
  liftEnergy: {
    title: "উপরে তোলার শক্তি",
    scene: "lift",
    params: [
      P("m", "ভর m", "kg", 0.01, 5000, 0.01),
      P("h", "উচ্চতা h", "m", 0.01, 2000, 0.01),
      P("n", "কতবার", "বার", 1, 200, 1),
    ],
    compute: (v: Record<string, number>) => {
      const per = potentialEnergyJ(v.m, v.h);
      return [
        R("per", "একবারে শক্তি mgh", per, "J"),
        R("total", "মোট শক্তি", per * v.n, "J"),
      ];
    },
  },

  /* Free fall: ground speed + KE at the ground */
  fallKE: {
    title: "মুক্ত পতন — ভূমিতে বেগ ও গতিশক্তি",
    scene: "fall",
    params: [
      P("m", "ভর m", "kg", 0.01, 500, 0.01),
      P("H", "উচ্চতা H", "m", 1, 2000, 1),
      P("g", "g (প্রশ্নে দেওয়া)", "m/s²", 1, 25, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const st = fallingBodyStateG(v.m, v.H, 0, v.g);
      return [
        R("v", "ভূমিতে বেগ", st.speed, "m/s"),
        R("KE", "ভূমিতে গতিশক্তি", st.ke, "J"),
      ];
    },
  },

  /* Free fall evaluated t seconds after release */
  fallState: {
    title: "পড়ন্ত বস্তু — t সেকেন্ড পরে",
    scene: "fall",
    params: [
      P("m", "ভর m", "kg", 0.01, 500, 0.01),
      P("H", "উচ্চতা H", "m", 1, 500, 1),
      P("t", "সময় t", "s", 0, 15, 0.1),
      P("g", "g (প্রশ্নে দেওয়া)", "m/s²", 1, 25, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const fallen = Math.min(0.5 * v.g * v.t * v.t, v.H);
      const y = v.H - fallen;
      const st = fallingBodyStateG(v.m, v.H, y, v.g);
      const out: Readout[] = [
        R("fallen", "পড়েছে", fallen, "m"),
        R("y", "ভূমি থেকে উচ্চতা y", y, "m"),
        R("v", "বেগ", st.speed, "m/s"),
        R("KE", "গতিশক্তি", st.ke, "J"),
        R("PE", "বিভব শক্তি", st.pe, "J"),
        R("tfall", "মাটিতে পৌঁছাতে মোট সময়", freeFallTimeG(v.H, v.g), "s"),
        R("E", "মোট শক্তি", st.total, "J"),
      ];
      if (y > 0.001 && fallen > 0.001) {
        const gcd = (a: number, b: number): number =>
          b < 0.01 ? a : gcd(b, a % b);
        const d = gcd(y, fallen);
        if (Math.abs(y / d - Math.round(y / d)) < 0.02 && d > 0.01) {
          out.push(
            R(
              "ratio",
              "PE : KE অনুপাত",
              `${Math.round(y / d)} : ${Math.round(fallen / d)}`,
            ),
          );
        }
      }
      return out;
    },
  },

  /* Projectile state at time t, launched from height H (0 = ground) */
  projectileState: {
    title: "নিক্ষিপ্ত বস্তু — t সেকেন্ড পরে",
    scene: "proj",
    params: [
      P("m", "ভর m", "kg", 0.01, 100, 0.01),
      P("u", "নিক্ষেপ বেগ u", "m/s", 1, 100, 0.5),
      P("th", "কোণ θ", "°", 0, 90, 1),
      P("H", "নিক্ষেপের উচ্চতা H", "m", 0, 500, 1),
      P("t", "সময় t", "s", 0, 15, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const y = Math.max(v.H + heightAtTime(v.u, v.th, v.t), 0);
      const vx = v.u * Math.cos(rad(v.th));
      const vy = vyAtTime(v.u, v.th, v.t);
      const speed = Math.hypot(vx, vy);
      const keGround =
        kineticEnergyJ(v.m, v.u) + potentialEnergyJ(v.m, v.H);
      const out: Readout[] = [
        R("y", "উচ্চতা y", y, "m"),
        R("v", "বেগ", speed, "m/s"),
        R("KE", "গতিশক্তি", kineticEnergyJ(v.m, speed), "J"),
        R("PE", "বিভব শক্তি", potentialEnergyJ(v.m, y), "J"),
        R("KE0", "নিক্ষেপের মুহূর্তে গতিশক্তি", kineticEnergyJ(v.m, v.u), "J"),
      ];
      if (v.H > 0) {
        out.push(
          R("dPE", "বিভব শক্তির মোট পরিবর্তন (mgH)", potentialEnergyJ(v.m, v.H), "J"),
        );
        out.push(R("KEg", "ভূমিতে গতিশক্তি হবে", keGround, "J"));
      }
      return out;
    },
  },

  /* Horizontal throw + bounce energy loss (bank E-16) */
  hThrowBounce: {
    title: "অনুভূমিক নিক্ষেপ ও আঘাতে শক্তিক্ষয়",
    scene: "proj",
    params: [
      P("m", "ভর m", "kg", 0.01, 10, 0.01),
      P("h", "উচ্চতা h", "m", 0.5, 100, 0.5),
      P("x", "আনুভূমিক দূরত্ব x", "m", 1, 100, 0.5),
      P("g", "g (প্রশ্নে দেওয়া)", "m/s²", 1, 25, 0.1),
      P("h2", "আঘাতের পর সর্বোচ্চ উচ্চতা", "m", 0, 50, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const t = freeFallTimeG(v.h, v.g);
      const u = v.x / t;
      const e0 = v.m * v.g * v.h + kineticEnergyJ(v.m, u);
      const e1 = kineticEnergyJ(v.m, u) + v.m * v.g * v.h2;
      return [
        R("t", "পড়তে সময়", t, "s"),
        R("u", "নিক্ষেপ বেগ v", u, "m/s"),
        R("E0", "শুরুতে মোট শক্তি", e0, "J"),
        R("E1", "আঘাতের পরে মোট শক্তি", e1, "J"),
        R("lost", "আঘাতে হারানো শক্তি", e0 - e1, "J"),
      ];
    },
  },

  /* KE of a moving body */
  keSpeed: {
    title: "গতিশক্তি",
    scene: "pull",
    params: [
      P("m", "ভর m", "kg", 0, 1e30, 0.01, true),
      P("v", "বেগ v", "m/s", 0, 1e9, 0.01, true),
    ],
    compute: (v: Record<string, number>) => [R("KE", "গতিশক্তি", kineticEnergyJ(v.m, v.v), "J")],
  },

  /* KE from momentum */
  keMomentum: {
    title: "ভরবেগ থেকে গতিশক্তি",
    params: [
      P("p", "ভরবেগ p", "kg·m/s", 0, 1e6, 0.001, true),
      P("m", "ভর m", "kg", 0, 1e6, 0.001, true),
    ],
    compute: (v: Record<string, number>) => [R("KE", "গতিশক্তি", keFromMomentumJ(v.p, v.m), "J")],
  },

  /* Speed from a known KE (braking heat, bank A-08) */
  speedFromKE: {
    title: "গতিশক্তি থেকে বেগ",
    params: [
      P("m", "ভর m", "kg", 0.01, 10000, 0.01),
      P("E", "গতিশক্তি E", "J", 0, 1e9, 1, true),
    ],
    compute: (v: Record<string, number>) => [
      R("v", "বেগ", v.m > 0 ? Math.sqrt((2 * v.E) / v.m) : NaN, "m/s"),
    ],
  },

  /* Work by a straight push -> final speed (bank A-10/A-15) */
  speedFromWork: {
    title: "কাজ থেকে শেষ বেগ",
    scene: "pull",
    params: [
      P("m", "ভর m", "kg", 0.01, 100, 0.01),
      P("F", "বল F", "N", 0, 5000, 1),
      P("s", "সরণ s", "m", 0.001, 50, 0.001),
    ],
    compute: (v: Record<string, number>) => {
      const w = workJ(v.F, v.s, 0);
      return [
        R("W", "কৃতকাজ W", w, "J"),
        R("v", "শেষ বেগ", speedAfterWork(v.m, 0, w), "m/s"),
      ];
    },
  },

  /* Average resisting force from KE stopped over s (bank F-119) */
  forceFromKE: {
    title: "গড় বাধাজনিত বল",
    params: [
      P("m", "ভর m", "kg", 0.01, 100, 0.01),
      P("v", "বেগ v", "m/s", 0, 100, 0.1),
      P("s", "থামার দূরত্ব s", "m", 0.001, 5, 0.001),
    ],
    compute: (v: Record<string, number>) => {
      const ke = kineticEnergyJ(v.m, v.v);
      return [
        R("KE", "গতিশক্তি", ke, "J"),
        R("F", "গড় বাধা বল F", v.s > 0 ? ke / v.s : NaN, "N"),
      ];
    },
  },

  /* Body falls H, then stops in mud over s (bank G-15 / D-17) */
  mudForce: {
    title: "কাদায় থামা — গড় বাধা বল",
    params: [
      P("m", "ভর m", "kg", 0.01, 100, 0.01),
      P("H", "পতনের উচ্চতা H", "m", 0.5, 100, 0.5),
      P("s", "কাদায় প্রবেশ s", "m", 0.005, 2, 0.005),
      P("incl", "প্রবেশের পতনও ধরো (0/1)", "", 0, 1, 1),
    ],
    compute: (v: Record<string, number>) => {
      const ke = potentialEnergyJ(v.m, v.H);
      const f =
        v.s > 0 ? (v.m * G * (v.H + (v.incl ? v.s : 0))) / v.s : NaN;
      return [
        R("KE", "ভূমিতে গতিশক্তি", ke, "J"),
        R("F", "গড় বাধা বল F", f, "N"),
      ];
    },
  },

  /* Depth a body sinks into mud against resistance F (bank G-31) */
  mudDepth: {
    title: "কাদায় কতদূর ঢুকবে",
    params: [
      P("m", "ভর m", "kg", 0.5, 500, 0.5),
      P("H", "পতনের উচ্চতা H", "m", 1, 100, 0.5),
      P("F", "প্রতিরোধ বল F", "N", 100, 50000, 10),
    ],
    compute: (v: Record<string, number>) => {
      const denom = v.F - v.m * G;
      return [
        R(
          "x",
          "প্রবেশের গভীরতা x",
          denom > 0 ? (v.m * G * v.H) / denom : NaN,
          "m",
        ),
      ];
    },
  },

  /* Bullet loses half its speed in x -> how much farther (G-21/G-39) */
  penetration: {
    title: "গুলি দেয়ালে আর কতদূর যাবে",
    scene: "bullet",
    params: [P("x", "অর্ধেক বেগ হারানো দূরত্ব", "m", 0.005, 1, 0.005)],
    compute: (v: Record<string, number>) => [
      R("rem", "আরও প্রবেশ করবে", v.x / 3, "m"),
      R("remCm", "সেন্টিমিটারে", (v.x / 3) * 100, "cm"),
    ],
  },

  /* Plank penetration scales with v^2 (F-106/107/108, C-07) */
  planksScale: {
    title: "গুলি ও তক্তা — বেগ বদলালে",
    scene: "bullet",
    params: [
      P("n0", "এখনকার তক্তা", "টি", 0.25, 20, 0.25),
      P("f", "বেগের গুণক", "গুণ", 0.25, 5, 0.25),
    ],
    compute: (v: Record<string, number>) => [
      R("f", "বেগের গুণক", v.f, "গুণ"),
      R("kef", "গতিশক্তি হবে", v.f * v.f, "গুণ"),
      R("n", "ভেদ করা তক্তা", v.n0 * v.f * v.f, "টি"),
    ],
  },

  /* Planks in front of a wall eat part of the KE (bank G-34) */
  plankWall: {
    title: "তক্তা + দেয়াল",
    scene: "bullet",
    params: [
      P("wall", "শুধু দেয়ালে প্রবেশ", "cm", 1, 100, 1),
      P("equiv", "এক তক্তা = দেয়ালের", "cm", 1, 50, 1),
      P("n", "সামনে তক্তা", "টি", 0, 5, 1),
    ],
    compute: (v: Record<string, number>) => [
      R("depth", "দেয়ালে প্রবেশ করবে", Math.max(v.wall - v.equiv * v.n, 0), "cm"),
    ],
  },
};

/* ---------- springs ---------- */

Object.assign(SIM_KINDS, {
  /* k from a load (F-101) */
  springK: {
    title: "স্প্রিং ধ্রুবক k",
    scene: "spring",
    params: [
      P("F", "বল F", "N", 0.5, 500, 0.5),
      P("x", "প্রসারণ x", "m", 0.005, 2, 0.005),
    ],
    compute: (v: Record<string, number>) => {
      const k = v.x > 0 ? v.F / v.x : NaN;
      return [
        R("k", "স্প্রিং ধ্রুবক k", k, "N/m"),
        R("U", "জমা বিভব শক্তি", springPotentialEnergyJ(k, v.x), "J"),
      ];
    },
  },

  /* Stored energy at stretch x (D-34/D-55) */
  springU: {
    title: "স্প্রিংয়ে জমা শক্তি",
    scene: "spring",
    params: [
      P("k", "ধ্রুবক k", "N/m", 1, 5000, 1),
      P("x", "প্রসারণ/সংকোচন x", "m", 0.005, 3, 0.005),
    ],
    compute: (v: Record<string, number>) => [
      R("F", "স্প্রিংয়ের বল F = kx", springForceN(v.k, v.x), "N"),
      R("U", "জমা শক্তি U = ½kx²", springPotentialEnergyJ(v.k, v.x), "J"),
    ],
  },

  /* Work to stretch to x2 when k comes from a first load (F-102) */
  springWork2: {
    title: "k বের করে আবার প্রসারণের কাজ",
    scene: "spring",
    params: [
      P("F1", "প্রথম বল F₁", "N", 0.5, 500, 0.5),
      P("x1", "প্রথম প্রসারণ x₁", "m", 0.005, 2, 0.005),
      P("x2", "দ্বিতীয় প্রসারণ x₂", "m", 0.005, 3, 0.005),
    ],
    compute: (v: Record<string, number>) => {
      const k = v.x1 > 0 ? v.F1 / v.x1 : NaN;
      return [
        R("k", "স্প্রিং ধ্রুবক k", k, "N/m"),
        R("W", "দ্বিতীয় প্রসারণে কাজ", springPotentialEnergyJ(k, v.x2), "J"),
      ];
    },
  },

  /* Hanging mass on a spring balance (F-103) */
  springHang: {
    title: "স্প্রিং নিক্তি",
    scene: "spring",
    params: [
      P("m", "ঝোলানো ভর m", "kg", 0.05, 50, 0.05),
      P("x", "প্রসারণ x", "m", 0.005, 2, 0.005),
      P("dx", "বাড়তি প্রসারণ", "m", 0, 2, 0.005),
    ],
    compute: (v: Record<string, number>) => {
      const k = springConstantFromLoad(v.m, v.x);
      return [
        R("k", "স্প্রিং ধ্রুবক k", k, "N/m"),
        R("U", "জমা শক্তি", springPotentialEnergyJ(k, v.x), "J"),
        R("mExtra", "বাড়তি প্রসারণের জন্য বাড়তি ভর", (k * v.dx) / G, "kg"),
      ];
    },
  },

  /* Compression that stops a moving body (G-46) */
  springCompress: {
    title: "স্প্রিং কতটা সংকুচিত হবে",
    scene: "spring",
    params: [
      P("m", "ভর m", "kg", 0.01, 100, 0.01),
      P("v", "বেগ v", "m/s", 0.1, 50, 0.1),
      P("k", "ধ্রুবক k", "N/m", 1, 10000, 1),
    ],
    compute: (v: Record<string, number>) => [
      R("x", "সংকোচন x", v.v * Math.sqrt(v.m / v.k), "m"),
      R("KE", "গতিশক্তি ছিল", kineticEnergyJ(v.m, v.v), "J"),
    ],
  },

  /* Spring launches a mass; optionally from a height (E-35) */
  springLaunch: {
    title: "স্প্রিং ছুঁড়ে দেয়",
    scene: "spring",
    params: [
      P("k", "ধ্রুবক k", "N/m", 10, 50000, 10),
      P("x", "সংকোচন x", "m", 0.001, 2, 0.001),
      P("m", "ভর m", "kg", 0.0001, 50, 0.0001),
      P("H", "উচ্চতা H (0 হলে অনুভূমিক নয়)", "m", 0, 500, 1),
    ],
    compute: (v: Record<string, number>) => {
      const U = springPotentialEnergyJ(v.k, v.x);
      const speed = springLaunchSpeedMs(v.k, v.x, v.m);
      const out: Readout[] = [
        R("U", "জমা শক্তি U", U, "J"),
        R("v", "ছোড়ার বেগ", speed, "m/s"),
      ];
      if (v.H > 0) {
        const t = freeFallTimeG(v.H, G);
        out.push(R("t", "পড়তে সময়", t, "s"));
        out.push(R("range", "অনুভূমিক দূরত্ব", speed * t, "m"));
      }
      return out;
    },
  },

  /* Spring stretched by force F launches mass m (bank E-19) */
  springLaunchF: {
    title: "টেনে ছাড়া স্প্রিং",
    scene: "spring",
    params: [
      P("k", "ধ্রুবক k", "N/m", 10, 5000, 10),
      P("F", "টানার বল F", "N", 1, 1000, 1),
      P("m", "ভর m", "kg", 0.01, 20, 0.01),
    ],
    compute: (v: Record<string, number>) => {
      const x = v.F / v.k;
      return [
        R("x", "প্রসারণ x", x, "m"),
        R("U", "জমা শক্তি U", springPotentialEnergyJ(v.k, x), "J"),
        R("v", "ছাড়লে বেগ", springLaunchSpeedMs(v.k, x, v.m), "m/s"),
      ];
    },
  },

  /* k from a launched body's range (bank E-34) */
  springKFromLaunch: {
    title: "পাল্লা থেকে k বের করা",
    scene: "proj",
    params: [
      P("m", "ভর m", "kg", 0.001, 5, 0.001),
      P("v", "ছোড়ার বেগ v", "m/s", 0.5, 50, 0.5),
      P("x", "সংকোচন x", "m", 0.005, 1, 0.005),
      P("H", "টেবিলের উচ্চতা H", "m", 0.1, 10, 0.01),
      P("target", "লক্ষ্য দূরত্ব", "m", 0.5, 20, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const k = (v.m * v.v * v.v) / (v.x * v.x);
      const t = freeFallTimeG(v.H, G);
      return [
        R("k", "স্প্রিং ধ্রুবক k", k, "N/m"),
        R("t", "পড়তে সময়", t, "s"),
        R("range", "আসলে যাবে", v.v * t, "m"),
      ];
    },
  },

  /* k from stored energy; mass that stretches it by l (bank E-21) */
  springKFromU: {
    title: "শক্তি থেকে k ও ঝুলন্ত ভর",
    params: [
      P("U", "জমা শক্তি U", "J", 0.1, 1000, 0.1),
      P("l", "প্রসারণ l", "m", 0.01, 5, 0.01),
    ],
    compute: (v: Record<string, number>) => {
      const k = (2 * v.U) / (v.l * v.l);
      return [
        R("k", "স্প্রিং ধ্রুবক k", k, "N/m"),
        R("m", "ঝোলালে এত ভর লাগবে", (k * v.l) / G, "kg"),
      ];
    },
  },

  /* Spring energy + KE from P = F·v together (bank E-37) */
  springTotalE: {
    title: "স্প্রিং + গতিশক্তি মোট শক্তি",
    scene: "spring",
    params: [
      P("k", "ধ্রুবক k", "N/m", 1, 1000, 1),
      P("x", "প্রসারণ x", "m", 0.1, 5, 0.1),
      P("m", "ভর m", "kg", 0.5, 100, 0.5),
      P("P", "ক্ষমতা P", "W", 10, 5000, 10),
    ],
    compute: (v: Record<string, number>) => {
      const F = springForceN(v.k, v.x);
      const speed = F > 0 ? v.P / F : NaN;
      const U = springPotentialEnergyJ(v.k, v.x);
      const KE = kineticEnergyJ(v.m, speed);
      return [
        R("F", "স্প্রিংয়ের বল", F, "N"),
        R("v", "বেগ v = P/F", speed, "m/s"),
        R("U", "বিভব শক্তি", U, "J"),
        R("KE", "গতিশক্তি", KE, "J"),
        R("E", "মোট শক্তি", U + KE, "J"),
      ];
    },
  },

  /* Spring pushes two trolleys apart; friction stops them (E-20) */
  springTrolleys: {
    title: "স্প্রিং দুটি ট্রলি ঠেলে দেয়",
    params: [
      P("k", "ধ্রুবক k", "N/m", 10, 1000, 10),
      P("x", "সংকোচন x", "m", 0.05, 1, 0.01),
      P("m1", "ভর m₁", "kg", 0.1, 10, 0.1),
      P("m2", "ভর m₂", "kg", 0.1, 10, 0.1),
      P("mu", "ঘর্ষণ গুণাঙ্ক μ", "", 0.01, 1, 0.01),
    ],
    compute: (v: Record<string, number>) => {
      const U = springPotentialEnergyJ(v.k, v.x);
      const v2 = Math.sqrt((2 * U * v.m1) / (v.m2 * (v.m1 + v.m2)));
      const v1 = (v.m2 * v2) / v.m1;
      const a = v.mu * G;
      return [
        R("U", "জমা শক্তি U", U, "J"),
        R("v1", "m₁-এর বেগ", v1, "m/s"),
        R("v2", "m₂-এর বেগ", v2, "m/s"),
        R("t1", "m₁ থামতে সময়", v1 / a, "s"),
        R("t2", "m₂ থামতে সময়", v2 / a, "s"),
      ];
    },
  },

  /* Stretch scaled by f -> energy scales by f^2 (C-54, ch. MCQ 5) */
  springScale: {
    title: "প্রসারণ বাড়ালে শক্তি",
    scene: "spring",
    params: [
      P("k", "ধ্রুবক k", "N/m", 1, 5000, 1),
      P("x", "প্রথম প্রসারণ x", "m", 0.01, 2, 0.01),
      P("f", "প্রসারণের গুণক", "গুণ", 0.5, 5, 0.25),
    ],
    compute: (v: Record<string, number>) => {
      const u1 = springPotentialEnergyJ(v.k, v.x);
      const u2 = springPotentialEnergyJ(v.k, v.x * v.f);
      return [
        R("U1", "আগের শক্তি", u1, "J"),
        R("U2", "নতুন শক্তি", u2, "J"),
        R("inc", "বৃদ্ধি", (v.f * v.f - 1) * 100, "%"),
      ];
    },
  },

  /* Speed scaled by f -> KE scales by f^2 (chapter MCQ 3) */
  keScale: {
    title: "বেগ বাড়ালে গতিশক্তি",
    scene: "pull",
    params: [
      P("m", "ভর m", "kg", 0.1, 100, 0.1),
      P("v", "বেগ v", "m/s", 0.5, 50, 0.5),
      P("f", "বেগের গুণক", "গুণ", 0.5, 5, 0.25),
    ],
    compute: (v: Record<string, number>) => {
      const k1 = kineticEnergyJ(v.m, v.v);
      return [
        R("KE1", "আগের গতিশক্তি", k1, "J"),
        R("KE2", "নতুন গতিশক্তি", k1 * v.f * v.f, "J"),
        R("ratio", "গতিশক্তি হবে", v.f * v.f, "গুণ"),
      ];
    },
  },
});

/* ---------- pumps & power ---------- */

Object.assign(SIM_KINDS, {
  /* Pump lifting mass m to height h in time t with efficiency eta */
  pump: {
    title: "পাম্প — কাজ ও ক্ষমতা",
    scene: "pump",
    params: [
      P("m", "পানির ভর m", "kg", 10, 5000, 10),
      P("h", "উচ্চতা h", "m", 0.5, 500, 0.5),
      P("t", "সময় t", "s", 0.5, 7200, 0.5),
      P("eta", "দক্ষতা η", "%", 1, 100, 1),
    ],
    compute: (v: Record<string, number>) => {
      const pw = pumpPowerW(v.m, v.h, v.t, v.eta);
      return [
        R("W", "কৃতকাজ (mgh)", potentialEnergyJ(v.m, v.h), "J"),
        R("useful", "কার্যকর ক্ষমতা", pw.usefulPower, "W"),
        R("req", "প্রয়োজনীয় ক্ষমতা", pw.requiredPower, "W"),
        R("hp", "অশ্বক্ষমতায়", pw.requiredHp, "HP"),
      ];
    },
  },

  /* Reverse: which mass can a P-watt pump lift? (C-30, D-62, G-54) */
  pumpReverse: {
    title: "ক্ষমতা থেকে তোলা যাওয়া ভর",
    scene: "pump",
    params: [
      P("P", "ক্ষমতা P", "W", 1, 100000, 1, true),
      P("eta", "দক্ষতা η", "%", 1, 100, 1),
      P("h", "উচ্চতা h", "m", 0.5, 500, 0.5),
      P("t", "সময় t", "s", 0.5, 7200, 0.5),
    ],
    compute: (v: Record<string, number>) => [
      R("m", "তোলা যাবে", massFromPowerKg(v.P, v.eta, v.t, v.h), "kg"),
    ],
  },

  /* Emptying a pond/well of known shape (the big pump family) */
  wellPumpCyl: {
    title: "পুকুর/কূপ খালি করা — পাম্প",
    scene: "pump",
    params: [
      P("dia", "ব্যাস", "m", 1, 100, 0.5),
      P("depth", "গভীরতা", "m", 0.5, 50, 0.5),
      P("frac", "পানির অংশ (1 = পুরোটা)", "", 0.05, 1, 0.01),
      P("t", "সময় t", "s", 60, 100000, 60),
      P("eta", "দক্ষতা η", "%", 1, 100, 1),
      P("extraHP", "সাহায্যকারী পাম্প", "HP", 0, 20, 0.5),
      P("pHP", "পাম্পের ক্ষমতা (দেওয়া থাকলে)", "HP", 0, 50, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const vol = Math.PI * (v.dia / 2) ** 2 * v.depth * v.frac;
      return wellPumpOut(vol * 1000, (v.depth * v.frac) / 2, v);
    },
  },

  wellPumpRect: {
    title: "আয়তাকার পুকুর খালি করা — পাম্প",
    scene: "pump",
    params: [
      P("len", "দৈর্ঘ্য", "m", 1, 200, 1),
      P("wid", "প্রস্থ", "m", 1, 200, 1),
      P("depth", "গভীরতা", "m", 0.5, 50, 0.5),
      P("frac", "পানির অংশ (1 = পুরোটা)", "", 0.05, 1, 0.01),
      P("t", "সময় t", "s", 60, 200000, 60),
      P("eta", "দক্ষতা η", "%", 1, 100, 1),
      P("extraHP", "সাহায্যকারী পাম্প", "HP", 0, 20, 0.5),
      P("pHP", "পাম্পের ক্ষমতা (দেওয়া থাকলে)", "HP", 0, 50, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const vol = v.len * v.wid * v.depth * v.frac;
      return wellPumpOut(vol * 1000, (v.depth * v.frac) / 2, v);
    },
  },

  /* Three pumps emptying one pond (bank G-18) */
  threePumps: {
    title: "তিনটি পাম্পের ক্ষমতা",
    scene: "pump",
    params: [
      P("dia", "ব্যাস", "m", 5, 100, 1),
      P("depth", "গভীরতা", "m", 0.5, 20, 0.5),
      P("t1", "১ম পাম্পের সময়", "min", 10, 600, 5),
      P("t2", "২য় পাম্পের সময়", "min", 10, 600, 5),
      P("t3", "৩য় পাম্পের সময়", "min", 10, 600, 5),
      P("e1", "১ম দক্ষতা", "%", 10, 100, 1),
      P("e2", "২য় দক্ষতা", "%", 10, 100, 1),
      P("e3", "৩য় দক্ষতা", "%", 10, 100, 1),
    ],
    compute: (v: Record<string, number>) => {
      const mass = Math.PI * (v.dia / 2) ** 2 * v.depth * 1000;
      const W = potentialEnergyJ(mass, v.depth / 2);
      const kw = (tMin: number, eta: number) =>
        W / (tMin * 60 * (eta / 100)) / 1000;
      return [
        R("W", "মোট কাজ", W, "J"),
        R("P1", "১ম পাম্প", kw(v.t1, v.e1), "kW"),
        R("P2", "২য় পাম্প", kw(v.t2, v.e2), "kW"),
        R("P3", "৩য় পাম্প", kw(v.t3, v.e3), "kW"),
      ];
    },
  },

  /* Pump throws water up AND out with speed (E-30, G-09) */
  pumpThrow: {
    title: "পাম্প পানি তুলে ছুঁড়ে দেয়",
    scene: "pump",
    params: [
      P("m", "পানির ভর m", "kg", 0.5, 5000, 0.5),
      P("h", "উচ্চতা h", "m", 1, 100, 1),
      P("v", "ছোড়ার বেগ v", "m/s", 0, 50, 0.5),
      P("t", "সময় t", "s", 0.1, 120, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const KE = kineticEnergyJ(v.m, v.v);
      const E = potentialEnergyJ(v.m, v.h) + KE;
      return [
        R("KE", "গতিশক্তি", KE, "J"),
        R("E", "মোট শক্তি", E, "J"),
        R("P", "ক্ষমতা", E / v.t, "W"),
        R("Ehour", "প্রতি ঘণ্টায় কাজ", (E / v.t) * 3600, "J"),
      ];
    },
  },

  /* Two pumps together (bank A-17) */
  twoPumpsTime: {
    title: "দুটি পাম্প একসাথে",
    params: [
      P("t1", "১ম পাম্প একা", "min", 1, 300, 1),
      P("t2", "২য় পাম্প একা", "min", 1, 300, 1),
    ],
    compute: (v: Record<string, number>) => [
      R("both", "একসাথে লাগবে", (v.t1 * v.t2) / (v.t1 + v.t2), "min"),
    ],
  },

  /* Lift engine with power loss (bank E-31) */
  liftEngine: {
    title: "লিফটের ইঞ্জিন ও ক্ষমতাক্ষয়",
    scene: "lift",
    params: [
      P("m", "ভর m", "kg", 10, 2000, 10),
      P("h", "উচ্চতা h", "m", 1, 200, 1),
      P("t", "সময় t", "s", 1, 600, 1),
      P("loss", "ক্ষমতাক্ষয়", "%", 0, 90, 1),
    ],
    compute: (v: Record<string, number>) => {
      const PE = potentialEnergyJ(v.m, v.h);
      const p1 = PE / v.t;
      const p2 = p1 * (1 - v.loss / 100);
      return [
        R("PE", "বিভব শক্তি বৃদ্ধি", PE, "J"),
        R("P", "ক্ষমতা", p1, "W"),
        R("P2", "ক্ষয়ের পরে ক্ষমতা", p2, "W"),
        R("t2", "তখন সময় লাগবে", PE / p2, "s"),
      ];
    },
  },

  /* Crane lifting at steady speed (bank C-46) */
  craneLift: {
    title: "ক্রেন — স্থির বেগে তোলা",
    scene: "lift",
    params: [
      P("m", "ভর m", "kg", 10, 5000, 10),
      P("v", "বেগ v", "m/s", 0.05, 10, 0.05),
    ],
    compute: (v: Record<string, number>) => [R("P", "ক্ষমতা P = mgv", v.m * G * v.v, "W")],
  },

  /* Output of a machine with efficiency eta (chapter MCQ 8) */
  etaPower: {
    title: "দক্ষতা — কার্যকর ক্ষমতা",
    params: [
      P("Pin", "প্রদত্ত ক্ষমতা", "W", 10, 5000, 10),
      P("eta", "দক্ষতা η", "%", 1, 100, 1),
    ],
    compute: (v: Record<string, number>) => [
      R("out", "কার্যকর ক্ষমতা", outputPowerW(v.Pin, v.eta), "W"),
    ],
  },

  /* Energy units: kWh -> J (bank G-43) */
  kwh: {
    title: "kWh থেকে জুল",
    params: [P("kwh", "শক্তি", "kWh", 0, 1e6, 0.5, true)],
    compute: (v: Record<string, number>) => [R("J", "জুলে", v.kwh * 3.6e6, "J")],
  },

  /* Power from force × distance over time (bank D-44) */
  powerFS: {
    title: "ক্ষমতা = বল × সরণ ÷ সময়",
    params: [
      P("F", "বল F", "N", 1, 500000, 100, true),
      P("s", "সরণ s", "m", 0.5, 1000, 0.5),
      P("t", "সময় t", "s", 1, 3600, 1),
    ],
    compute: (v: Record<string, number>) => {
      const W = v.F * v.s;
      return [
        R("W", "কৃতকাজ W", W, "J"),
        R("Pw", "ক্ষমতা P", W / v.t, "W"),
      ];
    },
  },

  /* Work from a known power over time (bank B-11) */
  workFromPower: {
    title: "ক্ষমতা থেকে কাজ",
    params: [
      P("P", "ক্ষমতা P", "W", 0.1, 1000, 0.1),
      P("t", "সময় t", "s", 1, 3600, 1),
    ],
    compute: (v: Record<string, number>) => [R("W", "কৃতকাজ W = P·t", v.P * v.t, "J")],
  },
});

/** Shared pond-emptying arithmetic for the two wellPump kinds. */
function wellPumpOut(
  mass: number,
  comLift: number,
  v: Record<string, number>,
): Readout[] {
  const W = potentialEnergyJ(mass, comLift);
  const out: Readout[] = [R("W", "মোট কাজ", W, "J")];
  if (v.pHP > 0) {
    const pIn = (v.eta / 100) * v.pHP * 746;
    out.push(R("tmin", "সময় লাগবে", W / pIn / 60, "min"));
    return out;
  }
  const pReq = W / v.t / (v.eta / 100);
  out.push(R("P", "প্রয়োজনীয় ক্ষমতা", pReq, "W"));
  out.push(R("hp", "অশ্বক্ষমতায়", wattsToHp(pReq), "HP"));
  if (v.extraHP > 0) {
    const p1 = W / v.t;
    const t2 = W / (p1 + v.extraHP * 746);
    out.push(R("t2", "দুটি পাম্পে সময়", t2 / 60, "min"));
    out.push(R("saved", "সময় বাঁচবে", v.t / 60 - t2 / 60, "min"));
  }
  return out;
}

/* ---------- inclines, slopes, misc ---------- */

Object.assign(SIM_KINDS, {
  /* Lifting/carrying up an incline of length L (n times) */
  inclineWork: {
    title: "হেলানো তল বেয়ে তোলা",
    scene: "incline",
    params: [
      P("m", "ভর m", "kg", 0.5, 1000, 0.5),
      P("L", "তলের দৈর্ঘ্য L", "m", 0.5, 100, 0.1),
      P("th", "কোণ θ", "°", 1, 89, 1),
      P("n", "কতবার", "বার", 1, 20, 1),
    ],
    compute: (v: Record<string, number>) => {
      const h = v.L * Math.sin(rad(v.th));
      const w1 = potentialEnergyJ(v.m, h);
      return [
        R("h", "উচ্চতা h = L·sinθ", h, "m"),
        R("W1", "একবারে কাজ", w1, "J"),
        R("W", "মোট কাজ", w1 * v.n, "J"),
      ];
    },
  },

  /* Carrying a load up an incline in time t (G-45 / D-33 family) */
  inclineLift: {
    title: "হেলানো তল বেয়ে বোঝা তোলা",
    scene: "incline",
    params: [
      P("m", "ভর m", "kg", 1, 1000, 1),
      P("L", "তলের দৈর্ঘ্য L", "m", 1, 200, 1),
      P("th", "কোণ θ", "°", 1, 89, 1),
      P("t", "সময় t", "s", 1, 3600, 1),
    ],
    compute: (v: Record<string, number>) => {
      const h = v.L * Math.sin(rad(v.th));
      const W = potentialEnergyJ(v.m, h);
      const Pw = W / v.t;
      return [
        R("h", "উচ্চতা h", h, "m"),
        R("W", "কৃতকাজ", W, "J"),
        R("P", "ক্ষমতা", Pw, "W"),
        R("hp", "অশ্বক্ষমতায়", wattsToHp(Pw), "HP"),
        R("F", "তল বরাবর বল", v.m * G * Math.sin(rad(v.th)), "N"),
      ];
    },
  },

  /* Man carrying a load up a ladder/incline (E-28, C-10) */
  ladderLift: {
    title: "সিঁড়ি/ঢাল বেয়ে ওঠা",
    scene: "incline",
    params: [
      P("m", "মোট ভর m", "kg", 0.1, 500, 0.1),
      P("h", "উল্লম্ব উচ্চতা h", "m", 0.5, 100, 0.5),
      P("L", "পথের দৈর্ঘ্য L", "m", 0.5, 200, 0.5),
      P("t", "সময় t", "s", 1, 600, 1),
    ],
    compute: (v: Record<string, number>) => {
      const W = potentialEnergyJ(v.m, v.h);
      const Pw = W / v.t;
      return [
        R("W", "কৃতকাজ", W, "J"),
        R("P", "ক্ষমতা", Pw, "W"),
        R("hp", "অশ্বক্ষমতায়", wattsToHp(Pw), "HP"),
        R("F", "গড় বল (W ÷ L)", W / v.L, "N"),
      ];
    },
  },

  /* Sliding down a frictionless incline vs free fall (bank E-18) */
  inclineSlide: {
    title: "ঢাল বেয়ে নামা বনাম মুক্ত পতন",
    scene: "incline",
    params: [
      P("m", "ভর m", "kg", 0.1, 100, 0.1),
      P("L", "তলের দৈর্ঘ্য L", "m", 1, 50, 0.5),
      P("th", "কোণ θ", "°", 1, 89, 1),
      P("g", "g (প্রশ্নে দেওয়া)", "m/s²", 1, 25, 0.1),
    ],
    compute: (v: Record<string, number>) => {
      const h = v.L * Math.sin(rad(v.th));
      const a = v.g * Math.sin(rad(v.th));
      const speed = fallingBodyStateG(v.m, h, 0, v.g).speed;
      return [
        R("h", "উচ্চতা h", h, "m"),
        R("a", "ত্বরণ a = g·sinθ", a, "m/s²"),
        R("v", "নিচে বেগ", speed, "m/s"),
        R("tslide", "ঢালে নামতে সময়", speed / a, "s"),
        R("tfree", "মুক্ত পতনে সময়", freeFallTimeG(h, v.g), "s"),
      ];
    },
  },

  /* KE at the bottom -> height and incline length (E-26, B-07) */
  inclineFromKE: {
    title: "গতিশক্তি থেকে ঢালের উচ্চতা",
    scene: "incline",
    params: [
      P("m", "ভর m", "kg", 0.05, 100, 0.05),
      P("KE", "নিচে গতিশক্তি", "J", 0.5, 5000, 0.5),
      P("th", "কোণ θ", "°", 1, 89, 1),
      P("extra", "অতিরিক্ত পথ (যদি থাকে)", "m", 0, 50, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const h = v.KE / (v.m * G);
      const L = h / Math.sin(rad(v.th));
      const out: Readout[] = [
        R("h", "ঢালের উচ্চতা h", h, "m"),
        R("L", "ঢালের দৈর্ঘ্য", L, "m"),
      ];
      if (v.extra > 0) out.push(R("total", "মোট দূরত্ব", L + v.extra, "m"));
      return out;
    },
  },

  /* Incline with kinetic friction: energy at marked points (B-03) */
  inclineFriction: {
    title: "ঘর্ষণসহ ঢাল — পথে শক্তি",
    scene: "incline",
    params: [
      P("m", "ভর m", "kg", 1, 500, 1),
      P("hTop", "শীর্ষের উচ্চতা", "m", 1, 50, 0.5),
      P("th", "কোণ θ", "°", 1, 89, 1),
      P("fk", "গতীয় ঘর্ষণ বল fk", "N", 0, 50, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const L = v.hTop / Math.sin(rad(v.th));
      const a = G * Math.sin(rad(v.th)) - v.fk / v.m;
      const energyAt = (s: number) =>
        v.m * G * (v.hTop - s * Math.sin(rad(v.th))) + v.m * a * s;
      return [
        R("Wf", "ঘর্ষণের মোট কাজ", -v.fk * L, "J"),
        R("ED", "শীর্ষে মোট শক্তি", potentialEnergyJ(v.m, v.hTop), "J"),
        R("EC", "এক-তৃতীয়াংশ পথে", energyAt(L / 3), "J"),
        R("EB", "দুই-তৃতীয়াংশ পথে", energyAt((2 * L) / 3), "J"),
      ];
    },
  },

  /* Friction's work from PE lost vs KE gained (bank G-51) */
  slopeFriction: {
    title: "ঢালে ঘর্ষণের কাজ",
    params: [
      P("m", "ভর m", "kg", 0.1, 100, 0.1),
      P("h", "উচ্চতা h", "m", 0.5, 50, 0.5),
      P("KEf", "নিচে গতিশক্তি", "J", 0, 5000, 1),
    ],
    compute: (v: Record<string, number>) => {
      const PE = potentialEnergyJ(v.m, v.h);
      return [
        R("PE", "শীর্ষে বিভব শক্তি", PE, "J"),
        R("Wf", "ঘর্ষণের কাজ", v.KEf - PE, "J"),
      ];
    },
  },

  /* Lift cable tension going up and down (bank E-17) */
  tensionLift: {
    title: "লিফটের তারের টান",
    scene: "lift",
    params: [
      P("m", "ভর m", "kg", 0.5, 100, 0.5),
      P("a", "ত্বরণ a", "m/s²", 0.1, 9, 0.1),
      P("s", "দূরত্ব s", "m", 0.5, 100, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const tUp = v.m * (G + v.a);
      const tDn = v.m * (G - v.a);
      return [
        R("Tup", "ওঠার সময় টান", tUp, "N"),
        R("Wup", "ওঠায় কাজ", tUp * v.s, "J"),
        R("Tdn", "নামার সময় টান", tDn, "N"),
        R("Wdn", "নামায় কাজ", -tDn * v.s, "J"),
      ];
    },
  },

  /* Braking on a slope: KE + PE absorbed over s (E-39, B-06) */
  brakeSlope: {
    title: "ঢালে ব্রেক — গড় বাধা বল",
    params: [
      P("m", "ভর m", "kg", 100, 5000, 50),
      P("v", "বেগ v", "m/s", 1, 60, 1),
      P("s", "থামার দূরত্ব s", "m", 5, 500, 5),
      P("h", "নেমে যাওয়া উচ্চতা", "m", 0, 100, 1),
    ],
    compute: (v: Record<string, number>) => {
      const KE = kineticEnergyJ(v.m, v.v);
      const PE = potentialEnergyJ(v.m, v.h);
      return [
        R("KE", "গতিশক্তি", KE, "J"),
        R("PE", "হারানো বিভব শক্তি", PE, "J"),
        R("F", "গড় বাধা বল F", (KE + PE) / v.s, "N"),
      ];
    },
  },

  /* Cyclist: P = F·v, then coasting down gains speed (bank E-29) */
  cycleSlope: {
    title: "সাইকেল — ক্ষমতা ও ঢালে বেগ",
    params: [
      P("P", "ক্ষমতা P", "W", 10, 2000, 10),
      P("v", "বেগ v", "m/s", 1, 40, 0.5),
      P("h", "ঢালের উচ্চতা h", "m", 0.5, 50, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const F = v.P / v.v;
      const v2 = Math.sqrt(v.v * v.v + 2 * G * v.h);
      return [
        R("F", "চালক বল F = P/v", F, "N"),
        R("v2", "ঢালের নিচে বেগ", v2, "m/s"),
        R("P2", "তখন ক্ষমতা", F * v2, "W"),
      ];
    },
  },

  /* Engine time to reach speed v at given power (F-118, G-24, G-29) */
  engineTime: {
    title: "ইঞ্জিন — বেগ তুলতে সময়",
    params: [
      P("m", "ভর m", "kg", 1, 100000, 1),
      P("v", "বেগ v", "m/s", 1, 100, 0.5),
      P("Pw", "ক্ষমতা P", "W", 10, 1e7, 10, true),
      P("eta", "দক্ষতা η", "%", 1, 100, 1),
    ],
    compute: (v: Record<string, number>) => {
      const KE = kineticEnergyJ(v.m, v.v);
      return [
        R("KE", "প্রয়োজনীয় গতিশক্তি", KE, "J"),
        R("t", "সময় লাগবে", KE / outputPowerW(v.Pw, v.eta), "s"),
      ];
    },
  },

  /* Constant force acting for time t (bank C-08) */
  forceTimeKE: {
    title: "বল × সময় — গতিশক্তি",
    scene: "pull",
    params: [
      P("m", "ভর m", "kg", 0.5, 500, 0.5),
      P("F", "বল F", "N", 1, 5000, 1),
      P("t", "সময় t", "s", 0.5, 60, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const a = v.F / v.m;
      const speed = a * v.t;
      return [
        R("a", "ত্বরণ a", a, "m/s²"),
        R("v", "শেষ বেগ", speed, "m/s"),
        R("KE", "গতিশক্তি", kineticEnergyJ(v.m, speed), "J"),
      ];
    },
  },

  /* Bounce: rebound height after losing loss% (bank G-47) */
  bounce: {
    title: "লাফিয়ে ওঠা বল",
    scene: "fall",
    params: [
      P("H", "পতনের উচ্চতা H", "m", 1, 200, 1),
      P("loss", "শক্তিক্ষয়", "%", 0, 90, 1),
    ],
    compute: (v: Record<string, number>) => [
      R("rebound", "লাফিয়ে উঠবে", v.H * (1 - v.loss / 100), "m"),
    ],
  },

  /* Pendulum: speed at the bottom from release angle (A-16, G-04) */
  pendulum: {
    title: "দোলক — নিচে বেগ",
    scene: "swing",
    params: [
      P("L", "দড়ির দৈর্ঘ্য L", "m", 0.2, 10, 0.1),
      P("th", "ছাড়ার কোণ θ", "°", 1, 90, 1),
      P("th2", "মাঝের অবস্থানের কোণ (0 হলে নয়)", "°", 0, 90, 1),
    ],
    compute: (v: Record<string, number>) => {
      const h = v.L * (1 - Math.cos(rad(v.th)));
      const speed = Math.sqrt(2 * G * h);
      const out: Readout[] = [
        R("h", "উচ্চতা থেকে ছাড়া h", h, "m"),
        R("v", "নিচে বেগ", speed, "m/s"),
      ];
      if (v.th2 > 0) {
        const h2 = v.L * (1 - Math.cos(rad(v.th2)));
        out.push(
          R("ratio", "সেই অবস্থানে KE : PE", (h - h2) / h2, "গুণ"),
        );
      }
      return out;
    },
  },

  /* Pendulum released from a horizontal offset (bank G-01) */
  pendulumChord: {
    title: "দোলক — অনুভূমিক সরণ থেকে",
    scene: "swing",
    params: [
      P("L", "দড়ির দৈর্ঘ্য L", "m", 0.2, 10, 0.1),
      P("chord", "অনুভূমিক সরণ", "m", 0.05, 5, 0.05),
    ],
    compute: (v: Record<string, number>) => {
      const under = Math.max(v.L * v.L - v.chord * v.chord, 0);
      const h = v.L - Math.sqrt(under);
      return [
        R("h", "উচ্চতা h", h, "m"),
        R("v", "নিচে বেগ", Math.sqrt(2 * G * h), "m/s"),
      ];
    },
  },

  /* Bullet into a hanging bob (bank E-36) */
  bulletBob: {
    title: "গুলি আটকে বব ওঠে",
    scene: "swing",
    params: [
      P("mb", "গুলির ভর", "kg", 0.001, 0.2, 0.001),
      P("vb", "গুলির বেগ", "m/s", 10, 1000, 10),
      P("M", "ববের ভর M", "kg", 0.5, 50, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const speed = (v.mb * v.vb) / (v.M + v.mb);
      return [
        R("v", "একসাথে বেগ", speed, "m/s"),
        R("h", "কতটা উঠবে", (speed * speed) / (2 * G), "m"),
      ];
    },
  },

  /* Work against gravity with varying g (bank A-14) */
  rocketWork: {
    title: "মহাকর্ষের বিরুদ্ধে কাজ",
    params: [
      P("M", "পৃথিবীর ভর M", "kg", 0, 1e26, 1e22, true),
      P("m", "বস্তুর ভর m", "kg", 1, 100000, 10),
      P("r1", "শুরুর দূরত্ব r₁", "m", 0, 1e9, 1e5, true),
      P("r2", "শেষ দূরত্ব r₂", "m", 0, 1e9, 1e5, true),
    ],
    compute: (v: Record<string, number>) => [
      R("W", "কৃতকাজ W", gravitationalWorkJ(v.M, v.m, v.r1, v.r2), "J"),
    ],
  },

  /* One falling water droplet (bank G-41) */
  droplet: {
    title: "এক ফোঁটা পানির কাজ",
    params: [
      P("rmm", "ব্যাসার্ধ", "mm", 0.1, 10, 0.1),
      P("h", "পতনের উচ্চতা h", "m", 10, 5000, 10),
    ],
    compute: (v: Record<string, number>) => {
      const r = v.rmm / 1000;
      const mass = (4 / 3) * Math.PI * r ** 3 * 1000;
      return [
        R("mass", "ফোঁটার ভর", mass, "kg"),
        R("W", "মহাকর্ষের কাজ", potentialEnergyJ(mass, v.h), "J"),
      ];
    },
  },

  /* Rain over an area (bank G-25) */
  rainWork: {
    title: "বৃষ্টির পানির কাজ",
    params: [
      P("areaKm2", "এলাকা", "km²", 0.001, 1000, 0.001, true),
      P("depthMm", "বৃষ্টির গভীরতা", "mm", 0.1, 500, 0.1, true),
      P("h", "মেঘের উচ্চতা h", "m", 100, 10000, 50),
    ],
    compute: (v: Record<string, number>) => {
      const mass = v.areaKm2 * 1e6 * (v.depthMm / 1000) * 1000;
      return [
        R("mass", "পানির ভর", mass, "kg"),
        R("W", "মহাকর্ষের কাজ", potentialEnergyJ(mass, v.h), "J"),
      ];
    },
  },

  /* Stacking bricks one on another (bank B-05) */
  brickStack: {
    title: "ইট সাজানো",
    params: [
      P("m", "একটি ইটের ভর", "kg", 0.5, 50, 0.5),
      P("dh", "একটি ইটের বেধ", "m", 0.05, 1, 0.05),
      P("n", "ইটের সংখ্যা", "টি", 2, 50, 1),
    ],
    compute: (v: Record<string, number>) => [
      R(
        "W",
        "মোট কাজ",
        v.m * G * v.dh * ((v.n * (v.n - 1)) / 2),
        "J",
      ),
      R("v", "শীর্ষের ইট ছাড়লে ভূমিতে বেগ", Math.sqrt(2 * G * v.n * v.dh), "m/s"),
    ],
  },

  /* Trolley hits and sticks to another (bank A-09) */
  trolley: {
    title: "ট্রলি আটকে যায়",
    params: [
      P("m1", "চলন্ত ট্রলির ভর m₁", "kg", 1, 200, 1),
      P("ke1", "তার গতিশক্তি", "J", 10, 5000, 10),
      P("m2", "স্থির ট্রলির ভর m₂", "kg", 1, 200, 1),
    ],
    compute: (v: Record<string, number>) => {
      const v1 = Math.sqrt((2 * v.ke1) / v.m1);
      const v2 = (v.m1 * v1) / (v.m1 + v.m2);
      return [
        R("v1", "আগের বেগ", v1, "m/s"),
        R("v2", "একসাথে বেগ", v2, "m/s"),
        R("KE2", "নতুন গতিশক্তি", kineticEnergyJ(v.m1 + v.m2, v2), "J"),
      ];
    },
  },

  /* KE-vs-time graph readings (bank E-33) */
  keGraph: {
    title: "গতিশক্তি–সময় লেখ থেকে",
    params: [
      P("m", "ভর m", "kg", 1, 1000, 1),
      P("keA", "A বিন্দুতে KE", "J", 0, 10000, 50),
      P("keB", "B বিন্দুতে KE", "J", 0, 20000, 50),
      P("tAB", "A→B সময়", "s", 1, 100, 1),
      P("tCD", "C→D সময়", "s", 1, 100, 1),
    ],
    compute: (v: Record<string, number>) => {
      const vA = Math.sqrt((2 * v.keA) / v.m);
      const vB = Math.sqrt((2 * v.keB) / v.m);
      return [
        R("vA", "A-তে বেগ", vA, "m/s"),
        R("vB", "B-তে বেগ", vB, "m/s"),
        R("aAB", "A→B ত্বরণ", (vB - vA) / v.tAB, "m/s²"),
        R("aCD", "C→D মন্দন", (0 - vB) / v.tCD, "m/s²"),
      ];
    },
  },

  /* Rolling/wheel KE from revolutions (bank E-38) */
  wheelKE: {
    title: "চাকার গতিশক্তি",
    params: [
      P("d", "ব্যাস d", "m", 0.2, 5, 0.1),
      P("m", "ভর m", "kg", 1, 100, 1),
      P("rev", "ঘূর্ণন সংখ্যা", "টি", 1, 500, 1),
      P("t", "সময় t", "s", 1, 120, 1),
    ],
    compute: (v: Record<string, number>) => {
      const circ = Math.PI * v.d;
      const speed = (v.rev * circ) / v.t;
      return [
        R("circ", "পরিধি", circ, "m"),
        R("v", "বেগ", speed, "m/s"),
        R("KE", "গতিশক্তি", kineticEnergyJ(v.m, speed), "J"),
      ];
    },
  },

  /* Frictionless banked curve (bank E-40) */
  banking: {
    title: "বাঁকানো রাস্তা — নিরাপদ বেগ",
    params: [
      P("d", "ব্যাস d", "m", 10, 500, 5),
      P("th", "ব্যাংকিং কোণ θ", "°", 1, 80, 1),
    ],
    compute: (v: Record<string, number>) => [
      R("r", "ব্যাসার্ধ r", v.d / 2, "m"),
      R("v", "নিরাপদ বেগ", bankedCurveSpeedMs(v.d / 2, v.th), "m/s"),
    ],
  },

  /* Tightening a nut: torque + energy (bank E-41) */
  nutTorque: {
    title: "নাট ঘোরানো — টর্ক ও শক্তি",
    params: [
      P("fx", "বলের x উপাংশ", "N", 0, 50, 0.5, true),
      P("fy", "বলের y উপাংশ", "N", 0, 50, 0.5, true),
      P("r", "রেঞ্চের দৈর্ঘ্য r", "m", 0.005, 1, 0.005),
      P("turns", "পাক সংখ্যা", "টি", 1, 50, 1),
      P("pitch", "প্রতি পাকে অগ্রগতি", "mm", 0.1, 10, 0.1),
      P("m", "নাটের ভর m", "kg", 0.01, 5, 0.01),
    ],
    compute: (v: Record<string, number>) => {
      const F = Math.hypot(v.fx, v.fy);
      return [
        R("F", "বলের মান", F, "N"),
        R("tau", "টর্ক τ = rF", v.r * F, "N·m"),
        R(
          "dE",
          "বিভব শক্তির পরিবর্তন",
          v.m * G * v.turns * (v.pitch / 1000),
          "J",
        ),
      ];
    },
  },

  /* Driving up a grade with friction (bank G-10) */
  slopeDrivePower: {
    title: "ঢাল বেয়ে গাড়ি — ক্ষমতা",
    params: [
      P("mP", "আরোহীর ভর", "kg", 10, 200, 5),
      P("mC", "গাড়ির ভর", "kg", 100, 5000, 50),
      P("slope", "ঢাল (ওঠা/দূরত্ব)", "", 0.001, 0.2, 0.001),
      P("mu", "ঘর্ষণ গুণাঙ্ক μ", "", 0, 0.5, 0.005),
      P("v", "বেগ v", "m/s", 1, 40, 1),
    ],
    compute: (v: Record<string, number>) => {
      const th = Math.atan(v.slope);
      const N = v.mP * G * Math.cos(th);
      const F =
        (v.mP + v.mC) * G * (Math.sin(th) + v.mu * Math.cos(th));
      const Pw = F * v.v;
      return [
        R("N", "আরোহীর অভিলম্ব প্রতিক্রিয়া", N, "N"),
        R("F", "প্রয়োজনীয় বল", F, "N"),
        R("P", "ক্ষমতা", Pw, "W"),
        R("hp", "অশ্বক্ষমতায়", wattsToHp(Pw), "HP"),
      ];
    },
  },

  /* Coconut tree climber powering a bulb (bank G-37) */
  coconutRate: {
    title: "গাছে ওঠার ক্ষমতা ও বাল্ব",
    params: [
      P("rate", "প্রতি মিনিটে ওঠা", "টি গাছ", 0.5, 20, 0.5),
      P("m", "ভর m", "kg", 10, 200, 5),
      P("h", "গাছের উচ্চতা h", "m", 1, 50, 1),
      P("bulb", "একটি বাল্ব", "W", 5, 500, 5),
    ],
    compute: (v: Record<string, number>) => {
      const Pw = v.rate * potentialEnergyJ(v.m, v.h);
      return [
        R("P", "ক্ষমতা", Pw, "W"),
        R("count", "জ্বালানো যাবে", Pw / v.bulb, "টি বাল্ব"),
      ];
    },
  },

  /* Height from a known energy (D-38, D-65) */
  heightFromKE: {
    title: "শক্তি থেকে উচ্চতা",
    scene: "fall",
    params: [
      P("m", "ভর m", "kg", 0.001, 100, 0.001),
      P("E", "শক্তি E", "J", 0.1, 100000, 0.1, true),
    ],
    compute: (v: Record<string, number>) => [R("h", "উচ্চতা h = E/(mg)", v.E / (v.m * G), "m")],
  },

  /* Height where KE = n × PE (C-49, C-56, D-16, D-18) */
  kePeHeight: {
    title: "KE = n × PE কোন উচ্চতায়",
    scene: "fall",
    params: [
      P("H", "মোট উচ্চতা H", "m", 1, 500, 1),
      P("n", "গুণক n", "", 0.1, 20, 0.1),
    ],
    compute: (v: Record<string, number>) => [
      R("y", "সেই উচ্চতা y", heightWhereKeIsMultipleOfPe(v.H, v.n), "m"),
    ],
  },

  /* Inverse: total height from y where KE = n × PE (bank D-56) */
  heightFromKePe: {
    title: "KE = n × PE থেকে মোট উচ্চতা",
    params: [
      P("y", "সেই অবস্থানের উচ্চতা y", "m", 0.5, 100, 0.5),
      P("n", "গুণক n", "", 0.1, 20, 0.1),
    ],
    compute: (v: Record<string, number>) => [R("H", "মোট উচ্চতা H", v.y * (v.n + 1), "m")],
  },

  /* Height remaining when speed is v (bank B-02) */
  fallHeightFromSpeed: {
    title: "বেগ দেখে বাকি উচ্চতা",
    scene: "fall",
    params: [
      P("H", "মোট উচ্চতা H", "m", 5, 500, 5),
      P("v", "এখনকার বেগ v", "m/s", 1, 100, 0.5),
      P("m", "ভর m", "kg", 0.5, 100, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const fallen = (v.v * v.v) / (2 * G);
      const h = v.H - fallen;
      return [
        R("fallen", "পড়ে এসেছে", fallen, "m"),
        R("h", "বাকি উচ্চতা", h, "m"),
        R("PE", "বিভব শক্তি", potentialEnergyJ(v.m, h), "J"),
        R("KE", "গতিশক্তি", kineticEnergyJ(v.m, v.v), "J"),
      ];
    },
  },

  /* Friction force from stopping time (bank D-49) */
  frictionStop: {
    title: "ঘর্ষণ বল — থামার সময় থেকে",
    params: [
      P("m", "ভর m", "kg", 0.1, 100, 0.1),
      P("v", "বেগ v", "m/s", 0.1, 50, 0.1),
      P("t", "থামতে সময় t", "s", 0.5, 60, 0.5),
    ],
    compute: (v: Record<string, number>) => {
      const a = v.v / v.t;
      return [
        R("a", "মন্দন a", a, "m/s²"),
        R("F", "ঘর্ষণ বল F = ma", v.m * a, "N"),
      ];
    },
  },

  /* Work of a variable force F = a·x² + b (bank D-54) */
  varForceWork: {
    title: "পরিবর্তনশীল বলের কাজ",
    params: [
      P("a", "সহগ a", "", 0, 50, 0.5, true),
      P("b", "ধ্রুবক b", "", 0, 50, 0.5, true),
      P("x", "সরণ x", "m", 0.1, 10, 0.1),
    ],
    compute: (v: Record<string, number>) => [
      R("W", "কৃতকাজ W = ∫(ax²+b)dx", (v.a * v.x ** 3) / 3 + v.b * v.x, "J"),
    ],
  },

  /* Ice block falling: KE melts part of it (bank D-64) */
  iceFall: {
    title: "বরফ পড়ে গলে যাওয়া",
    params: [
      P("Lf", "গলনের আপেক্ষিক সুপ্ততাপ", "J/kg", 1000, 1e6, 1000, true),
      P("meltFrac", "গলবে এমন অংশ", "", 0.01, 1, 0.01),
      P("heatFrac", "তাপে যাবে এমন অংশ", "", 0.01, 1, 0.01),
    ],
    compute: (v: Record<string, number>) => {
      const h = (v.meltFrac * v.Lf) / (v.heatFrac * G);
      return [
        R("h", "উচ্চতা h", h, "m"),
        R("hkm", "কিলোমিটারে", h / 1000, "km"),
      ];
    },
  },

  /* KE with a velocity vector (bank D-53) */
  keVector: {
    title: "বেগ ভেক্টর থেকে গতিশক্তি",
    params: [
      P("m", "ভর m", "kg", 0.1, 100, 0.1),
      P("vx", "vₓ", "m/s", -100, 100, 0.5, true),
      P("vy", "v_y", "m/s", -100, 100, 0.5, true),
      P("vz", "v_z", "m/s", -100, 100, 0.5, true),
    ],
    compute: (v: Record<string, number>) => [
      R(
        "KE",
        "গতিশক্তি",
        0.5 * v.m * (v.vx ** 2 + v.vy ** 2 + v.vz ** 2),
        "J",
      ),
    ],
  },

  /* Two force vectors + velocity with unknown z-component (bank E-32):
   * the velocity points along the resultant, so v_z follows from the
   * component ratio; then P = F_resultant · v. */
  twoForceVecPower: {
    title: "দুটি বল ভেক্টর — কোণ ও ক্ষমতা",
    params: [
      P("f1x", "F₁ₓ", "N", -500, 500, 0.5, true),
      P("f1y", "F₁_y", "N", -500, 500, 0.5, true),
      P("f1z", "F₁_z", "N", -500, 500, 0.5, true),
      P("f2x", "F₂ₓ", "N", -500, 500, 0.5, true),
      P("f2y", "F₂_y", "N", -500, 500, 0.5, true),
      P("f2z", "F₂_z", "N", -500, 500, 0.5, true),
      P("vx", "vₓ", "m/s", -500, 500, 0.5, true),
      P("vy", "v_y", "m/s", -500, 500, 0.5, true),
    ],
    compute: (v: Record<string, number>) => {
      const dot = workDotProductJ(
        [v.f1x, v.f1y, v.f1z],
        [v.f2x, v.f2y, v.f2z],
      );
      const m1 = Math.hypot(v.f1x, v.f1y, v.f1z);
      const m2 = Math.hypot(v.f2x, v.f2y, v.f2z);
      const cos = m1 > 0 && m2 > 0 ? dot / (m1 * m2) : NaN;
      const th = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
      const rx = v.f1x + v.f2x;
      const ry = v.f1y + v.f2y;
      const rz = v.f1z + v.f2z;
      const ratio = rx !== 0 ? v.vx / rx : NaN;
      const vz = ratio * rz;
      const Pw = workDotProductJ([rx, ry, rz], [v.vx, v.vy, vz]);
      return [
        R("th", "বলদ্বয়ের মধ্যবর্তী কোণ", th, "°"),
        R("x", "বেগের z উপাংশ", vz, "m/s"),
        R("P", "যান্ত্রিক ক্ষমতা P = F·v", Pw, "W"),
      ];
    },
  },
});
