"""
Work, Power & Energy (কাজ, ক্ষমতা ও শক্তি) — Physics 1st Paper.

SOURCE OF TRUTH for the upcoming Demo chapter on the Kinetics website
(the founder will supply the full chapter PDF; this module implements the
chapter's core equations so the chapter simulations can be built on
verified numbers). The TypeScript mirror lives in src/lib/physics.ts.

Equations:
    Work            W = F * s * cos(theta)
    Kinetic energy  KE = 1/2 * m * v^2
    Potential energy PE = m * g * h          (gravitational, near Earth's surface)
    Spring PE       PE_s = 1/2 * k * x^2
    Power           P = W / t
    Efficiency      eta = (useful output / total input) * 100%
    Work-energy theorem: W_net = KE_final - KE_initial
"""

import math

G = 9.8  # gravitational acceleration, m/s^2


def work_j(force_n: float, displacement_m: float, angle_deg: float = 0.0) -> float:
    import math
    return force_n * displacement_m * math.cos(math.radians(angle_deg))


def kinetic_energy_j(mass_kg: float, speed_ms: float) -> float:
    return 0.5 * mass_kg * speed_ms ** 2


def potential_energy_j(mass_kg: float, height_m: float) -> float:
    return mass_kg * G * height_m


def spring_potential_energy_j(spring_constant: float, extension_m: float) -> float:
    return 0.5 * spring_constant * extension_m ** 2


def power_w(work: float, time_s: float) -> float:
    return work / time_s


def efficiency_percent(useful_output: float, total_input: float) -> float:
    return (useful_output / total_input) * 100.0


def net_work_from_speed_change_j(mass_kg: float, v_initial: float, v_final: float) -> float:
    """Work-energy theorem."""
    return kinetic_energy_j(mass_kg, v_final) - kinetic_energy_j(mass_kg, v_initial)


# ---------------------------------------------------------------------------
# Chapter 5 full model set (added for the /physics/work-power-energy demo
# chapter; every function below is verified in test_physics.py against a
# worked example or CQ-style problem from the chapter).
# ---------------------------------------------------------------------------

def work_dot_product_j(force_vec, disp_vec) -> float:
    """W = F . s for vectors given as (x, y, z) tuples (book ex. 5.2)."""
    return sum(f * d for f, d in zip(force_vec, disp_vec))


def work_with_friction_j(force_n: float, angle_deg: float, displacement_m: float,
                         friction_n: float) -> dict:
    """Block pulled at an angle over a rough surface (book ex. 5.6).

    Returns the applied work, the (negative) work by friction and the net
    work. Friction always acts opposite to the displacement.
    """
    applied = work_j(force_n, displacement_m, angle_deg)
    friction_work = -friction_n * displacement_m
    return {
        "applied_work": applied,
        "friction_work": friction_work,
        "net_work": applied + friction_work,
    }


def spring_force_n(spring_constant: float, extension_m: float) -> float:
    """Magnitude of the restoring / applied force for a spring, F = k x."""
    return spring_constant * extension_m


def spring_constant_from_load_npm(mass_kg: float, extension_m: float) -> float:
    """k = mg / x for a vertically hanging mass (book ex. 5.22)."""
    return mass_kg * G / extension_m


def work_on_incline_j(mass_kg: float, slope_length_m: float, angle_deg: float) -> float:
    """Work to push a body slowly up a frictionless incline: W = m g s sin(a).

    Only the vertical rise s*sin(a) matters (book ex. 5.7).
    """
    import math
    return mass_kg * G * slope_length_m * math.sin(math.radians(angle_deg))


def accel_on_incline_ms2(angle_deg: float, mass_kg: float = 1.0,
                         friction_n: float = 0.0) -> float:
    """Acceleration down an incline: a = g sin(a) - f/m (CQ pattern A)."""
    import math
    return G * math.sin(math.radians(angle_deg)) - friction_n / mass_kg


def falling_body_state(mass_kg: float, drop_height_m: float, height_m: float) -> dict:
    """Free fall from rest at drop_height_m, evaluated at height_m.

    Returns speed, KE, PE and total mechanical energy there. The total is
    always m g H — the conservation law the CQ 'gha' verdict checks.
    """
    import math
    fallen = max(drop_height_m - height_m, 0.0)
    speed = math.sqrt(2 * G * fallen)
    pe = potential_energy_j(mass_kg, height_m)
    ke = kinetic_energy_j(mass_kg, speed)
    return {"speed": speed, "ke": ke, "pe": pe, "total": pe + ke}


def height_where_ke_is_multiple_of_pe(drop_height_m: float, n: float) -> float:
    """Height at which KE = n * PE during free fall: y = H / (n + 1).

    Book ex. 5.23: KE = 2 * PE for a 30 m drop happens at y = 10 m.
    """
    return drop_height_m / (n + 1.0)


def ke_from_momentum_j(momentum: float, mass_kg: float) -> float:
    """K = P^2 / (2m) (section 5.7.2)."""
    return momentum ** 2 / (2 * mass_kg)


def speed_after_work_ms(mass_kg: float, v_initial: float, work: float) -> float:
    """Work-energy theorem solved for the final speed (book ex. 5.18)."""
    import math
    return math.sqrt(v_initial ** 2 + 2 * work / mass_kg)


def rotational_work_j(torque_nm: float, angle_rad: float) -> float:
    """W = tau * dtheta for rotational motion."""
    return torque_nm * angle_rad


def torque_from_work_nm(work: float, angle_rad: float) -> float:
    """tau = W / dtheta (book ex. 5.3)."""
    return work / angle_rad


def rotational_ke_j(moment_of_inertia: float, omega: float) -> float:
    """K_rot = 1/2 I omega^2."""
    return 0.5 * moment_of_inertia * omega ** 2


def rolling_ke_j(mass_kg: float, v_cm: float, i_cm: float, omega: float) -> float:
    """Total KE of a rolling body: 1/2 M v_cm^2 + 1/2 I_cm omega^2 (ex. 5.19)."""
    return kinetic_energy_j(mass_kg, v_cm) + rotational_ke_j(i_cm, omega)


def power_from_force_velocity_w(force_n: float, velocity_ms: float) -> float:
    """P = F v for a force acting along the motion (book ex. 5.25: crane)."""
    return force_n * velocity_ms


def watts_to_hp(watts: float) -> float:
    return watts / 746.0


def output_power_w(input_power: float, efficiency_pct: float) -> float:
    """Useful (output) power of a machine: P_out = eta * P_in (ex. 5.29)."""
    return input_power * efficiency_pct / 100.0


def required_input_power_w(useful_power: float, efficiency_pct: float) -> float:
    """Input power needed for a wanted useful power: P_in = P_out / eta."""
    return useful_power / (efficiency_pct / 100.0)


def falling_body_state_v0(mass_kg: float, drop_height_m: float, height_m: float,
                          v0_ms: float) -> dict:
    """Thrown body (initial speed v0 at the drop height): energy still
    conserved, so total = mgH + 1/2 m v0^2 and the speed at height y is
    sqrt(v0^2 + 2g(H - y)). fall_time solves 1/2 g t^2 + v0 t = H - y —
    the time-form of the same conservation law (note 5's time bridge)."""
    fallen = max(drop_height_m - height_m, 0.0)
    speed = math.sqrt(v0_ms * v0_ms + 2 * G * fallen)
    pe = potential_energy_j(mass_kg, height_m)
    ke = kinetic_energy_j(mass_kg, speed)
    if G > 0:
        fall_time = (-v0_ms + math.sqrt(v0_ms * v0_ms + 2 * G * fallen)) / G
    else:
        fall_time = 0.0
    return {"speed": speed, "ke": ke, "pe": pe, "total": pe + ke,
            "fall_time": fall_time}


def spring_launch_speed_ms(spring_constant: float, extension_m: float,
                           mass_kg: float) -> float:
    """Speed at the equilibrium point when a stretched spring launches a
    mass: 1/2 k x^2 = 1/2 m v^2, so v = x * sqrt(k / m) (CQ family D)."""
    return extension_m * math.sqrt(spring_constant / mass_kg)


def spring_period_s(mass_kg: float, spring_constant: float) -> float:
    """Period of a spring-mass oscillator: T = 2 pi sqrt(m / k).
    Note there is no g in it — the period does not change with place."""
    return 2 * math.pi * math.sqrt(mass_kg / spring_constant)


def mass_from_power_kg(power_w_val: float, efficiency_pct: float,
                       time_s: float, height_m: float) -> float:
    """Reverse pump problem: given a motor's rated power, efficiency, time
    and lift height, the mass it can raise is m = eta * P * t / (g * h)
    (bank F-118 family). Water: 1 kg ~ 1 litre."""
    useful_work = output_power_w(power_w_val, efficiency_pct) * time_s
    return useful_work / (G * height_m)


def hanging_spring_extension_m(mass_kg: float, spring_constant: float) -> float:
    """Equilibrium stretch of a spring hanging vertically with a mass on
    it: at rest the spring force balances the weight, kx = mg, so
    x = mg/k. This is the home page's hanging-spring (স্প্রিং নিক্তি)
    simulation's core equation."""
    return mass_kg * G / spring_constant


def bullet_planks(mass_kg: float, speed_ms: float,
                  energy_per_plank_j: float) -> float:
    """Planks a bullet penetrates when every plank absorbs the same
    amount of energy: planks = KE / E_plank. The result is a decimal —
    the fractional part is how far into the last plank the bullet gets
    (bank F-106/F-107/F-108 family: penetration scales with v^2)."""
    return kinetic_energy_j(mass_kg, speed_ms) / energy_per_plank_j


def pump_power_w(mass_kg: float, height_m: float, time_s: float,
                 efficiency_pct: float = 100.0) -> dict:
    """Lifting water: useful power = mgh/t; the motor must supply more when
    efficiency < 100% (book ex. 5.28). For a well, height_m should be the
    rise of the centre of mass (half the depth) — the classic CQ trap.
    """
    useful = power_w(potential_energy_j(mass_kg, height_m), time_s)
    required = required_input_power_w(useful, efficiency_pct)
    return {"useful_power": useful, "required_power": required,
            "required_hp": watts_to_hp(required)}


# ---------------------------------------------------------------------------
# Question-side answer-sim additions (bank items whose stimulus states a
# different g, or a formula the chapter model set did not cover yet).
# ---------------------------------------------------------------------------

def falling_body_state_g(mass_kg: float, drop_height_m: float, height_m: float,
                         g: float) -> dict:
    """falling_body_state with an explicit g — several bank stimuli state
    g = 10 m/s^2 outright (E-16, E-18, D-22, D-30), and their printed
    answers only match with that g."""
    fallen = max(drop_height_m - height_m, 0.0)
    speed = math.sqrt(2 * g * fallen)
    pe = mass_kg * g * height_m
    ke = kinetic_energy_j(mass_kg, speed)
    return {"speed": speed, "ke": ke, "pe": pe, "total": pe + ke}


def free_fall_time_g(height_m: float, g: float) -> float:
    """Time to fall height_m from rest with an explicit g: t = sqrt(2h/g)."""
    return math.sqrt(2 * height_m / g)


def gravitational_work_j(mass_earth_kg: float, mass_kg: float,
                         r1_m: float, r2_m: float,
                         big_g: float = 6.673e-11) -> float:
    """Work to move a mass from r1 to r2 in Earth's gravity when g is NOT
    constant: W = GMm (1/r1 - 1/r2). Bank A-14 uses G = 6.673e-11."""
    return big_g * mass_earth_kg * mass_kg * (1.0 / r1_m - 1.0 / r2_m)


# ---------------------------------------------------------------------------
# Recheck additions (2026-12-06): the spring practical (ব্যবহারিক ৫.১১) and
# SHM energy (book section 5.12.2.3), which the first build missed.
# ---------------------------------------------------------------------------

def spring_pe_from_hanging_load_j(mass_kg: float, extension_m: float) -> float:
    """PE stored in a spring stretched by a hanging load (practical 5.11):
    the pull is the weight, F = mg, so U = 1/2 F l = 1/2 m g l. Identical
    to spring_potential_energy_j with k from spring_constant_from_load_npm
    -- the practical measures l, never k directly."""
    return 0.5 * mass_kg * G * extension_m


def shm_angular_frequency_rad_s(spring_constant: float, mass_kg: float) -> float:
    """Angular frequency of a spring-mass oscillator: omega = sqrt(k / m)."""
    return math.sqrt(spring_constant / mass_kg)


def two_springs_series(mass_kg: float, k1: float, k2: float) -> dict:
    """Two springs joined end to end (series — একের নিচে আরেকটা) with a
    mass hanging from the bottom one. The tension is the same in both
    springs — the full weight mg — so each stretches by mg / its own k:
    x1 = mg/k1, x2 = mg/k2, and the total stretch is the sum. The pair
    behaves like one spring with 1/k = 1/k1 + 1/k2, i.e.
    k = k1*k2 / (k1 + k2) — always softer than either spring alone.
    This is the home page's two-spring simulation, series mode."""
    weight = mass_kg * G
    x1 = weight / k1
    x2 = weight / k2
    return {"k_eq": k1 * k2 / (k1 + k2), "x1": x1, "x2": x2,
            "x_total": x1 + x2, "force_each": weight}


def two_springs_parallel(mass_kg: float, k1: float, k2: float) -> dict:
    """Two springs side by side (parallel — পাশাপাশি) sharing one hanging
    mass. Both stretch by the SAME amount x, and the forces add:
    (k1 + k2) * x = mg, so x = mg / (k1 + k2) and the weight splits as
    F1 = k1 * x, F2 = k2 * x with F1 + F2 = mg — the stiffer spring
    carries the bigger share. The pair behaves like one spring with
    k = k1 + k2. Home page two-spring simulation, parallel mode."""
    k_eq = k1 + k2
    x = mass_kg * G / k_eq
    f1 = k1 * x
    f2 = k2 * x
    return {"k_eq": k_eq, "x": x, "f1": f1, "f2": f2,
            "force_total": f1 + f2}


def shm_state(spring_constant: float, mass_kg: float, amplitude_m: float,
              displacement_m: float) -> dict:
    """Energy state of a spring-mass oscillator at displacement x from the
    mean position (book 5.12.2.3): total E = 1/2 k A^2 is constant,
    PE = 1/2 k x^2, KE = E - PE, and v = omega * sqrt(A^2 - x^2).
    |x| is clamped to A so a slider can never produce an imaginary speed."""
    omega = shm_angular_frequency_rad_s(spring_constant, mass_kg)
    x = max(-amplitude_m, min(amplitude_m, displacement_m))
    total = spring_potential_energy_j(spring_constant, amplitude_m)
    pe = spring_potential_energy_j(spring_constant, x)
    ke = total - pe
    speed = omega * math.sqrt(max(amplitude_m ** 2 - x ** 2, 0.0))
    return {"omega": omega, "total": total, "pe": pe, "ke": ke,
            "speed": speed}
