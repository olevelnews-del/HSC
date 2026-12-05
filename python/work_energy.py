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
