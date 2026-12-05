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
  postHeight = 2.44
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
