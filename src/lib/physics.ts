/**
 * TypeScript mirror of python/projectile.py and python/work_energy.py.
 *
 * The Python modules are the source of truth for the physics. These
 * functions implement exactly the same equations (g = 9.8 m/s^2) so the
 * live browser simulations produce the same numbers the Python tests
 * verify (run: python3 python/test_physics.py).
 */

export const G = 9.8;

const rad = (deg: number) => (deg * Math.PI) / 180;

export function projectileRange(u: number, angleDeg: number): number {
  return (u * u * Math.sin(2 * rad(angleDeg))) / G;
}

export function projectileMaxHeight(u: number, angleDeg: number): number {
  const vy = u * Math.sin(rad(angleDeg));
  return (vy * vy) / (2 * G);
}

export function projectileFlightTime(u: number, angleDeg: number): number {
  return (2 * u * Math.sin(rad(angleDeg))) / G;
}

export function heightAtX(u: number, angleDeg: number, x: number): number {
  const t = rad(angleDeg);
  return (
    x * Math.tan(t) - (G * x * x) / (2 * u * u * Math.cos(t) * Math.cos(t))
  );
}

export function timeAtX(u: number, angleDeg: number, x: number): number {
  return x / (u * Math.cos(rad(angleDeg)));
}

/** Height at time t after launch: y = u·sinθ·t − ½gt².
 *  Mirror of python height_at_time (bank F-115 / G-38 family). */
export function heightAtTime(u: number, angleDeg: number, t: number): number {
  return u * Math.sin(rad(angleDeg)) * t - 0.5 * G * t * t;
}

/** Vertical velocity component at time t: vy = u·sinθ − gt.
 *  Mirror of python vy_at_time. */
export function vyAtTime(u: number, angleDeg: number, t: number): number {
  return u * Math.sin(rad(angleDeg)) - G * t;
}

export interface FootballCQ {
  heightAtPost: number;
  timeAtPost: number;
  isGoal: boolean;
  maxHeight: number;
  flightTime: number;
  range: number;
}

/** Football CQ: post 30 m away, crossbar 2.44 m high. */
export function footballCQ(
  u: number,
  angleDeg: number,
  postDistance = 30,
  postHeight = 2.44,
): FootballCQ {
  const y = heightAtX(u, angleDeg, postDistance);
  return {
    heightAtPost: y,
    timeAtPost: timeAtX(u, angleDeg, postDistance),
    isGoal: y >= 0 && y <= postHeight,
    maxHeight: projectileMaxHeight(u, angleDeg),
    flightTime: projectileFlightTime(u, angleDeg),
    range: projectileRange(u, angleDeg),
  };
}

/* ---- Work, Power & Energy (mirror of python/work_energy.py) ---- */

export const workJ = (forceN: number, displacementM: number, angleDeg = 0) =>
  forceN * displacementM * Math.cos(rad(angleDeg));

export const kineticEnergyJ = (massKg: number, speedMs: number) =>
  0.5 * massKg * speedMs * speedMs;

export const potentialEnergyJ = (massKg: number, heightM: number) =>
  massKg * G * heightM;

export const powerW = (work: number, timeS: number) => work / timeS;

/* ---- Chapter 5 additions (mirror of the extended python/work_energy.py) ---- */

export const springPotentialEnergyJ = (k: number, xM: number) =>
  0.5 * k * xM * xM;

export const springForceN = (k: number, xM: number) => k * xM;

export const springConstantFromLoad = (massKg: number, xM: number) =>
  (massKg * G) / xM;

/** Equilibrium stretch of a vertically hanging spring: kx = mg at rest,
 *  so x = mg/k. Mirror of hanging_spring_extension_m. */
export const hangingSpringExtensionM = (massKg: number, k: number) =>
  (massKg * G) / k;

export interface TwoSpringsSeries {
  kEq: number;
  x1: number;
  x2: number;
  xTotal: number;
  forceEach: number;
}

/** Two springs end to end (series): the tension is mg in BOTH springs,
 *  so x1 = mg/k1, x2 = mg/k2, x = x1 + x2, and the pair acts like one
 *  spring with 1/k = 1/k1 + 1/k2. Mirror of two_springs_series. */
export function twoSpringsSeries(
  massKg: number,
  k1: number,
  k2: number,
): TwoSpringsSeries {
  const weight = massKg * G;
  const x1 = weight / k1;
  const x2 = weight / k2;
  return {
    kEq: (k1 * k2) / (k1 + k2),
    x1,
    x2,
    xTotal: x1 + x2,
    forceEach: weight,
  };
}

export interface TwoSpringsParallel {
  kEq: number;
  x: number;
  f1: number;
  f2: number;
  forceTotal: number;
}

/** Two springs side by side (parallel): both stretch by the same x,
 *  x = mg/(k1 + k2), and the weight splits F1 = k1·x, F2 = k2·x with
 *  F1 + F2 = mg. Mirror of two_springs_parallel. */
export function twoSpringsParallel(
  massKg: number,
  k1: number,
  k2: number,
): TwoSpringsParallel {
  const kEq = k1 + k2;
  const x = (massKg * G) / kEq;
  const f1 = k1 * x;
  const f2 = k2 * x;
  return { kEq, x, f1, f2, forceTotal: f1 + f2 };
}

export interface FrictionWork {
  appliedWork: number;
  frictionWork: number;
  netWork: number;
}

/** W = F · s for 3-component vectors. Mirror of python work_dot_product_j. */
export const workDotProductJ = (
  f: [number, number, number],
  d: [number, number, number],
) => f[0] * d[0] + f[1] * d[1] + f[2] * d[2];

export function workWithFriction(
  forceN: number,
  angleDeg: number,
  displacementM: number,
  frictionN: number,
): FrictionWork {
  const appliedWork = workJ(forceN, displacementM, angleDeg);
  const frictionWork = -frictionN * displacementM;
  return { appliedWork, frictionWork, netWork: appliedWork + frictionWork };
}

export const workOnInclineJ = (
  massKg: number,
  slopeLengthM: number,
  angleDeg: number,
) => massKg * G * slopeLengthM * Math.sin(rad(angleDeg));

export const accelOnIncline = (angleDeg: number, massKg = 1, frictionN = 0) =>
  G * Math.sin(rad(angleDeg)) - frictionN / massKg;

export interface FallingBody {
  speed: number;
  ke: number;
  pe: number;
  total: number;
}

export function fallingBodyState(
  massKg: number,
  dropHeightM: number,
  heightM: number,
): FallingBody {
  const speed = Math.sqrt(2 * G * Math.max(dropHeightM - heightM, 0));
  const pe = potentialEnergyJ(massKg, heightM);
  const ke = kineticEnergyJ(massKg, speed);
  return { speed, ke, pe, total: pe + ke };
}

export interface FallingBodyV0 extends FallingBody {
  fallTime: number;
}

/** fallingBodyState with an explicit g — several bank stimuli state
 *  g = 10 m/s² outright (E-16, E-18, D-22, D-30) and their printed
 *  answers only match with that g. Mirror of falling_body_state_g. */
export function fallingBodyStateG(
  massKg: number,
  dropHeightM: number,
  heightM: number,
  g: number,
): FallingBody {
  const speed = Math.sqrt(2 * g * Math.max(dropHeightM - heightM, 0));
  const pe = massKg * g * heightM;
  const ke = kineticEnergyJ(massKg, speed);
  return { speed, ke, pe, total: pe + ke };
}

/** Time to fall h from rest with an explicit g: t = √(2h/g).
 *  Mirror of python free_fall_time_g. */
export const freeFallTimeG = (heightM: number, g: number) =>
  Math.sqrt((2 * heightM) / g);

/** Work against Earth's gravity when g is not constant:
 *  W = GMm(1/r₁ − 1/r₂). Mirror of python gravitational_work_j
 *  (bank A-14, G = 6.673×10⁻¹¹). */
export const gravitationalWorkJ = (
  massEarthKg: number,
  massKg: number,
  r1M: number,
  r2M: number,
  bigG = 6.673e-11,
) => bigG * massEarthKg * massKg * (1 / r1M - 1 / r2M);

/** Thrown body (initial speed v0 at the drop height): total energy is
 *  mgH + ½mv₀²; speed at height y is √(v₀² + 2g(H−y)); fall time solves
 *  ½gt² + v₀t = H−y. Mirror of python falling_body_state_v0. */
export function fallingBodyStateV0(
  massKg: number,
  dropHeightM: number,
  heightM: number,
  v0Ms: number,
): FallingBodyV0 {
  const fallen = Math.max(dropHeightM - heightM, 0);
  const speed = Math.sqrt(v0Ms * v0Ms + 2 * G * fallen);
  const pe = potentialEnergyJ(massKg, heightM);
  const ke = kineticEnergyJ(massKg, speed);
  const fallTime =
    (-v0Ms + Math.sqrt(v0Ms * v0Ms + 2 * G * fallen)) / G;
  return { speed, ke, pe, total: pe + ke, fallTime };
}

/** Speed at equilibrium when a stretched spring launches a mass:
 *  ½kx² = ½mv² → v = x·√(k/m). Mirror of spring_launch_speed_ms. */
export const springLaunchSpeedMs = (k: number, xM: number, massKg: number) =>
  xM * Math.sqrt(k / massKg);

/** Spring–mass period T = 2π√(m/k) — no g in it. Mirror of spring_period_s. */
export const springPeriodS = (massKg: number, k: number) =>
  2 * Math.PI * Math.sqrt(massKg / k);

/** PE stored in a spring stretched by a hanging load (practical 5.11):
 *  the pull is the weight, F = mg, so U = ½Fl = ½mgl.
 *  Mirror of spring_pe_from_hanging_load_j. */
export const springPeFromHangingLoadJ = (massKg: number, extensionM: number) =>
  0.5 * massKg * G * extensionM;

export interface ShmState {
  omega: number;
  total: number;
  pe: number;
  ke: number;
  speed: number;
}

/** Energy state of a spring–mass oscillator at displacement x from the
 *  mean position (book 5.12.2.3): E = ½kA² constant, PE = ½kx²,
 *  KE = E − PE, v = ω√(A²−x²) with ω = √(k/m). Mirror of shm_state. */
export const shmState = (
  k: number,
  massKg: number,
  amplitudeM: number,
  displacementM: number,
): ShmState => {
  const omega = Math.sqrt(k / massKg);
  const x = Math.max(-amplitudeM, Math.min(amplitudeM, displacementM));
  const total = springPotentialEnergyJ(k, amplitudeM);
  const pe = springPotentialEnergyJ(k, x);
  const ke = total - pe;
  const speed = omega * Math.sqrt(Math.max(amplitudeM * amplitudeM - x * x, 0));
  return { omega, total, pe, ke, speed };
};

/** Reverse pump problem: mass a motor can raise, m = η·P·t/(g·h).
 *  Mirror of mass_from_power_kg. */
export const massFromPowerKg = (
  powerWatts: number,
  efficiencyPct: number,
  timeS: number,
  heightM: number,
) => (outputPowerW(powerWatts, efficiencyPct) * timeS) / (G * heightM);

/** Height at which KE = n × PE in free fall: y = H / (n + 1). */
export const heightWhereKeIsMultipleOfPe = (dropHeightM: number, n: number) =>
  dropHeightM / (n + 1);

export const keFromMomentumJ = (momentum: number, massKg: number) =>
  (momentum * momentum) / (2 * massKg);

export const speedAfterWork = (
  massKg: number,
  vInitial: number,
  work: number,
) => Math.sqrt(vInitial * vInitial + (2 * work) / massKg);

export const powerFromForceVelocityW = (forceN: number, velocityMs: number) =>
  forceN * velocityMs;

export const wattsToHp = (watts: number) => watts / 746;

export const outputPowerW = (inputPower: number, efficiencyPct: number) =>
  (inputPower * efficiencyPct) / 100;

export const requiredInputPowerW = (
  usefulPower: number,
  efficiencyPct: number,
) => usefulPower / (efficiencyPct / 100);

export interface PumpPower {
  usefulPower: number;
  requiredPower: number;
  requiredHp: number;
}

/* ---- Chapter 3: Kinematics (mirror of python/kinematics.py) ---- */

export const velocityAt = (u: number, a: number, t: number) => u + a * t;

export const displacementAt = (u: number, a: number, t: number) =>
  u * t + 0.5 * a * t * t;

/** Area under the v–t line from 0 to t — must equal displacementAt. */
export const vtGraphDisplacement = (u: number, a: number, t: number) =>
  0.5 * (u + velocityAt(u, a, t)) * t;

export const freeFallTimeS = (h: number) => Math.sqrt((2 * h) / G);

export const freeFallSpeedMs = (h: number) => Math.sqrt(2 * G * h);

export interface RiverCrossing {
  crossingTimeS: number;
  driftM: number;
  resultantMs: number;
  acrossMs: number;
  alongMs: number;
}

/** River crossing: heading 0 = bow straight across; positive = upstream. */
export function riverCrossing(
  widthM: number,
  boatMs: number,
  currentMs: number,
  headingDeg: number,
): RiverCrossing {
  const th = rad(headingDeg);
  const across = boatMs * Math.cos(th);
  const along = currentMs - boatMs * Math.sin(th);
  const t = widthM / across;
  return {
    crossingTimeS: t,
    driftM: along * t,
    resultantMs: Math.hypot(across, along),
    acrossMs: across,
    alongMs: along,
  };
}

/** Heading that cancels drift: sinθ = vr/vb (needs vb > vr). */
export const shortestPathHeadingDeg = (boatMs: number, currentMs: number) =>
  (Math.asin(currentMs / boatMs) * 180) / Math.PI;

export const centripetalAccelMs2 = (v: number, r: number) => (v * v) / r;

/** Frictionless banked curve: v = √(r·g·tanθ).
 *  Mirror of python banked_curve_speed_ms (bank E-40). */
export const bankedCurveSpeedMs = (radiusM: number, angleDeg: number) =>
  Math.sqrt(radiusM * G * Math.tan(rad(angleDeg)));

export const circularPeriodS = (v: number, r: number) =>
  (2 * Math.PI * r) / v;

/* ---- Chapter 2: Vectors (mirror of python/vectors.py) ---- */

export interface Vec {
  x: number;
  y: number;
}

export const vecComponents = (magnitude: number, angleDeg: number): Vec => ({
  x: magnitude * Math.cos(rad(angleDeg)),
  y: magnitude * Math.sin(rad(angleDeg)),
});

export const vecMagnitude = (v: Vec) => Math.hypot(v.x, v.y);

export const vecDirectionDeg = (v: Vec) =>
  (Math.atan2(v.y, v.x) * 180) / Math.PI;

export const vecAdd = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });

export const vecSubtract = (a: Vec, b: Vec): Vec => ({
  x: a.x - b.x,
  y: a.y - b.y,
});

export interface Resultant {
  magnitude: number;
  directionFromADeg: number;
}

/** Parallelogram law: R = √(A² + B² + 2AB·cosθ); φ from A. */
export function vecResultant(
  aMag: number,
  bMag: number,
  angleBetweenDeg: number,
): Resultant {
  const t = rad(angleBetweenDeg);
  return {
    magnitude: Math.sqrt(
      aMag * aMag + bMag * bMag + 2 * aMag * bMag * Math.cos(t),
    ),
    directionFromADeg:
      (Math.atan2(bMag * Math.sin(t), aMag + bMag * Math.cos(t)) * 180) /
      Math.PI,
  };
}

/** (min, max) a resultant can ever take: (|A−B|, A+B). */
export const vecResultantBounds = (aMag: number, bMag: number): [number, number] => [
  Math.abs(aMag - bMag),
  aMag + bMag,
];

export const vecUnit = (v: Vec): Vec => {
  const m = vecMagnitude(v);
  return { x: v.x / m, y: v.y / m };
};

export const vecDot = (a: Vec, b: Vec) => a.x * b.x + a.y * b.y;

export function vecAngleBetweenDeg(a: Vec, b: Vec): number {
  const c = Math.max(
    -1,
    Math.min(1, vecDot(a, b) / (vecMagnitude(a) * vecMagnitude(b))),
  );
  return (Math.acos(c) * 180) / Math.PI;
}

/** z-component of A × B in the plane: Ax·By − Ay·Bx (= parallelogram area). */
export const vecCrossZ = (a: Vec, b: Vec) => a.x * b.y - a.y * b.x;

/** Velocity of the object as seen by the observer: v_obj − v_obs. */
export const vecRelativeVelocity = (vObject: Vec, vObserver: Vec): Vec =>
  vecSubtract(vObject, vObserver);

export interface RiverResultant extends RiverCrossing {
  resultantDirFromAcrossDeg: number;
}

/** Chapter 2 framing of the river model: v_resultant = v_boat + v_current. */
export function riverResultant(
  widthM: number,
  boatMs: number,
  currentMs: number,
  headingDeg: number,
): RiverResultant {
  const base = riverCrossing(widthM, boatMs, currentMs, headingDeg);
  return {
    ...base,
    resultantDirFromAcrossDeg:
      (Math.atan2(base.alongMs, base.acrossMs) * 180) / Math.PI,
  };
}

export interface RainRelative {
  tiltFromVerticalDeg: number;
  relativeSpeedMs: number;
}

/** Rain falls vertically; the walker sees it tilted by atan(vm/vr). */
export function rainRelative(rainMs: number, personMs: number): RainRelative {
  return {
    tiltFromVerticalDeg: (Math.atan2(personMs, rainMs) * 180) / Math.PI,
    relativeSpeedMs: Math.hypot(rainMs, personMs),
  };
}

export interface Displacement {
  vector: Vec;
  magnitude: number;
  directionDeg: number;
}

export function vecDisplacement(r1: Vec, r2: Vec): Displacement {
  const d = vecSubtract(r2, r1);
  return { vector: d, magnitude: vecMagnitude(d), directionDeg: vecDirectionDeg(d) };
}

export function pumpPowerW(
  massKg: number,
  heightM: number,
  timeS: number,
  efficiencyPct = 100,
): PumpPower {
  const usefulPower = powerW(potentialEnergyJ(massKg, heightM), timeS);
  const requiredPower = requiredInputPowerW(usefulPower, efficiencyPct);
  return { usefulPower, requiredPower, requiredHp: wattsToHp(requiredPower) };
}

/** Planks a bullet penetrates when each plank absorbs a fixed amount of
 *  energy: planks = KE / E_plank (decimal — the fraction is how far into
 *  the last plank it gets). Mirror of python bullet_planks. */
export const bulletPlanks = (
  massKg: number,
  speedMs: number,
  energyPerPlankJ: number,
) => kineticEnergyJ(massKg, speedMs) / energyPerPlankJ;
