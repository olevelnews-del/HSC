"""
Kinematics (গতিবিদ্যা) — Physics 1st Paper, Chapter 3.

SOURCE OF TRUTH for the Chapter 3 simulations on the Kinetics website
(the v–t graph linker and the river-boat sim; the projectile functions
live in projectile.py). The TypeScript mirror lives in
src/lib/physics.ts and must implement exactly these equations with
g = 9.8 m/s^2.

Equations:
    v = u + at
    s = ut + (1/2) a t^2
    v^2 = u^2 + 2as
    Free fall from height h:  t = sqrt(2h/g),  v = sqrt(2gh)
    v–t graph: displacement = area under the line = (u + v)/2 * t
    River crossing (boat speed vb in still water, current vr, heading
    theta measured upstream from the straight-across direction):
        across component  = vb * cos(theta)
        crossing time     = width / (vb * cos(theta))
        drift             = (vr - vb * sin(theta)) * crossing time
        shortest path (zero drift) needs sin(theta) = vr / vb  (vb > vr)
    Circular motion:  a_c = v^2 / r,   T = 2 * pi * r / v
"""

import math

G = 9.8  # gravitational acceleration, m/s^2


def velocity_at(u: float, a: float, t: float) -> float:
    """v = u + at."""
    return u + a * t


def displacement_at(u: float, a: float, t: float) -> float:
    """s = ut + (1/2) a t^2."""
    return u * t + 0.5 * a * t * t


def vt_graph_displacement(u: float, a: float, t: float) -> float:
    """Area under the v–t line from 0 to t: trapezoid (u + v)/2 * t.
    Must always equal displacement_at(u, a, t) — that identity is the
    whole point of the graph sim."""
    v = velocity_at(u, a, t)
    return 0.5 * (u + v) * t


def free_fall_time_s(h: float) -> float:
    """Time to fall height h from rest: t = sqrt(2h/g)."""
    return math.sqrt(2 * h / G)


def free_fall_speed_ms(h: float) -> float:
    """Speed after falling height h from rest: v = sqrt(2gh)."""
    return math.sqrt(2 * G * h)


def river_crossing(width_m: float, boat_ms: float, current_ms: float,
                   heading_deg: float) -> dict:
    """
    Boat crossing a river. heading_deg = 0 means the boat points
    straight across; positive heading tilts the bow upstream.
    Returns crossing time, downstream drift and resultant speed.
    """
    theta = math.radians(heading_deg)
    across = boat_ms * math.cos(theta)
    along = current_ms - boat_ms * math.sin(theta)
    t = width_m / across
    return {
        "crossing_time_s": t,
        "drift_m": along * t,
        "resultant_ms": math.hypot(across, along),
        "across_ms": across,
        "along_ms": along,
    }


def shortest_path_heading_deg(boat_ms: float, current_ms: float) -> float:
    """Heading that cancels the drift: sin(theta) = vr / vb.
    Only exists when the boat is faster than the current (vb > vr)."""
    return math.degrees(math.asin(current_ms / boat_ms))


def centripetal_accel_ms2(v: float, r: float) -> float:
    """a_c = v^2 / r, directed toward the centre."""
    return v * v / r


def circular_period_s(v: float, r: float) -> float:
    """T = 2 * pi * r / v."""
    return 2 * math.pi * r / v


def banked_curve_speed_ms(radius_m: float, angle_deg: float) -> float:
    """Frictionless banked curve: tan(theta) = v^2/(r g), so
    v = sqrt(r g tan(theta)). Bank E-40: r = 50 m, theta = 45 deg."""
    import math
    return math.sqrt(radius_m * G * math.tan(math.radians(angle_deg)))
