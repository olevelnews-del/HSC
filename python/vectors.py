"""
Vectors (ভেক্টর) — Physics 1st Paper, Chapter 2.

SOURCE OF TRUTH for the Chapter 2 simulations and worked numbers on the
Kinetics website (resultant sim, river-boat sim in vector framing, and
the rain–umbrella sim). The TypeScript mirror lives in src/lib/physics.ts
and must implement exactly these equations.

Conventions:
    * Angles are in degrees, measured counter-clockwise from the +x axis
      (or from the first vector, where stated).
    * A vector is a plain (x, y) tuple of components.
    * River crossing reuses the Chapter 3 model in kinematics.py; the
      wrapper here phrases it as vector addition of velocities
      (v_resultant = v_boat + v_current), which is how Chapter 2 teaches it.
    * Rain: rain falls vertically at vr; a person moves horizontally at
      vm. The rain's velocity relative to the person is
      v_rain - v_person, so the rain appears to come at an angle
      theta = atan(vm / vr) from the vertical — the umbrella tilt.
"""

import math


def components(magnitude: float, angle_deg: float) -> tuple:
    """Break a vector into (x, y) components: (A cosθ, A sinθ)."""
    t = math.radians(angle_deg)
    return (magnitude * math.cos(t), magnitude * math.sin(t))


def magnitude(v: tuple) -> float:
    """|v| = sqrt(x^2 + y^2)."""
    return math.hypot(v[0], v[1])


def direction_deg(v: tuple) -> float:
    """Angle of v from the +x axis, in degrees."""
    return math.degrees(math.atan2(v[1], v[0]))


def add(a: tuple, b: tuple) -> tuple:
    """Vector addition, component by component."""
    return (a[0] + b[0], a[1] + b[1])


def subtract(a: tuple, b: tuple) -> tuple:
    """a - b, component by component (the heart of relative velocity)."""
    return (a[0] - b[0], a[1] - b[1])


def resultant(a_mag: float, b_mag: float, angle_between_deg: float) -> dict:
    """
    Parallelogram law: two vectors of magnitudes A and B with the angle
    theta between them (when placed tail to tail).
        R       = sqrt(A^2 + B^2 + 2AB cosθ)
        phi     = angle of R from A = atan2(B sinθ, A + B cosθ)
    R always obeys |A - B| <= R <= A + B — the bounds the verification
    CQ (and the Sanity Check) rely on.
    """
    t = math.radians(angle_between_deg)
    r = math.sqrt(a_mag ** 2 + b_mag ** 2
                  + 2 * a_mag * b_mag * math.cos(t))
    phi = math.degrees(math.atan2(b_mag * math.sin(t),
                                  a_mag + b_mag * math.cos(t)))
    return {"magnitude": r, "direction_from_a_deg": phi}


def resultant_bounds(a_mag: float, b_mag: float) -> tuple:
    """(min, max) possible resultant: (|A-B|, A+B), at theta = 180 and 0."""
    return (abs(a_mag - b_mag), a_mag + b_mag)


def unit_vector(v: tuple) -> tuple:
    """v / |v| — magnitude exactly 1, direction of v."""
    m = magnitude(v)
    return (v[0] / m, v[1] / m)


def dot(a: tuple, b: tuple) -> float:
    """A . B = Ax Bx + Ay By = |A||B| cos(theta)."""
    return a[0] * b[0] + a[1] * b[1]


def angle_between_deg(a: tuple, b: tuple) -> float:
    """Angle between two vectors from the dot product."""
    c = dot(a, b) / (magnitude(a) * magnitude(b))
    c = max(-1.0, min(1.0, c))  # guard against float dust
    return math.degrees(math.acos(c))


def cross_z(a: tuple, b: tuple) -> float:
    """
    z-component of A x B for two vectors in the xy-plane:
    Ax By - Ay Bx. Its magnitude is |A||B| sin(theta) — the area of the
    parallelogram the two vectors span. Zero iff they are parallel.
    """
    return a[0] * b[1] - a[1] * b[0]


def relative_velocity(v_object: tuple, v_observer: tuple) -> tuple:
    """Velocity of the object as seen by the observer: v_obj - v_obs."""
    return subtract(v_object, v_observer)


def river_resultant(width_m: float, boat_ms: float, current_ms: float,
                    heading_deg: float) -> dict:
    """
    The boat's resultant velocity is the vector sum v_boat + v_current.
    heading_deg = 0 points the bow straight across; positive tilts the
    bow upstream. Same model as kinematics.river_crossing, returned here
    with the resultant's direction for the Chapter 2 framing.
    """
    theta = math.radians(heading_deg)
    across = boat_ms * math.cos(theta)
    along = current_ms - boat_ms * math.sin(theta)
    t = width_m / across
    return {
        "crossing_time_s": t,
        "drift_m": along * t,
        "resultant_ms": math.hypot(across, along),
        "resultant_dir_from_across_deg": math.degrees(
            math.atan2(along, across)),
        "across_ms": across,
        "along_ms": along,
    }


def rain_relative(rain_ms: float, person_ms: float) -> dict:
    """
    Rain falls straight down at rain_ms; the person walks at person_ms.
    Relative velocity of the rain w.r.t. the person:
        components ( -person_ms, -rain_ms )
        tilt from vertical = atan(person_ms / rain_ms)
        speed = sqrt(rain_ms^2 + person_ms^2)
    The umbrella must be tilted forward (into the walk direction) by
    exactly the tilt angle.
    """
    return {
        "tilt_from_vertical_deg": math.degrees(
            math.atan2(person_ms, rain_ms)),
        "relative_speed_ms": math.hypot(rain_ms, person_ms),
    }


def displacement(r1: tuple, r2: tuple) -> dict:
    """Displacement vector r2 - r1 and its magnitude/direction."""
    d = subtract(r2, r1)
    return {"vector": d, "magnitude": magnitude(d),
            "direction_deg": direction_deg(d)}
