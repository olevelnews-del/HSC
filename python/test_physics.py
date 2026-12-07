"""
Verification tests for the Kinetics physics models.

Run:  python3 python/test_physics.py

Every expected value below is an independently known result. The
TypeScript simulations on the website must reproduce these numbers.
"""

import math
import sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from projectile import (range_m, max_height_m, flight_time_s,
                        height_at_x, football_cq, trajectory_points,
                        height_at_time, vy_at_time)
from work_energy import (work_j, kinetic_energy_j, potential_energy_j,
                         spring_potential_energy_j, power_w,
                         efficiency_percent, net_work_from_speed_change_j,
                         work_dot_product_j, work_with_friction_j,
                         spring_force_n, spring_constant_from_load_npm,
                         work_on_incline_j, accel_on_incline_ms2,
                         falling_body_state, falling_body_state_v0,
                         height_where_ke_is_multiple_of_pe,
                         ke_from_momentum_j, speed_after_work_ms,
                         rotational_work_j, torque_from_work_nm,
                         rotational_ke_j, rolling_ke_j,
                         power_from_force_velocity_w, watts_to_hp,
                         output_power_w, required_input_power_w, pump_power_w,
                         spring_launch_speed_ms, spring_period_s,
                         mass_from_power_kg, hanging_spring_extension_m,
                         bullet_planks, falling_body_state_g,
                         free_fall_time_g, gravitational_work_j,
                         spring_pe_from_hanging_load_j,
                         shm_angular_frequency_rad_s, shm_state,
                         two_springs_series, two_springs_parallel)
from kinematics import banked_curve_speed_ms

passed = 0

def check(name, got, expected, tol=0.15):
    global passed
    ok = abs(got - expected) <= tol
    print(f"{'PASS' if ok else 'FAIL'}  {name}: got {got:.2f}, expected ~{expected}")
    assert ok, f"{name} failed"
    passed += 1

# --- Projectile: the standard check, 30 degrees, 20 m/s ---
check("Range  (30°, 20 m/s)", range_m(20, 30), 35.35)
check("Height (30°, 20 m/s)", max_height_m(20, 30), 5.10)
check("Time   (30°, 20 m/s)", flight_time_s(20, 30), 2.04, tol=0.02)

# --- Projectile: hero defaults, 45 degrees, 20 m/s ---
check("Range  (45°, 20 m/s)", range_m(20, 45), 40.82)
check("Height (45°, 20 m/s)", max_height_m(20, 45), 10.20)
check("Time   (45°, 20 m/s)", flight_time_s(20, 45), 2.89, tol=0.02)

# --- Football CQ: kick at 30°, 20 m/s, post 30 m away, crossbar 2.44 m ---
cq = football_cq(20, 30)
check("CQ ball height at post (30 m)", cq["height_at_post"], 2.62, tol=0.05)
print(f"{'PASS' if not cq['is_goal'] else 'FAIL'}  CQ verdict: height "
      f"{cq['height_at_post']:.2f} m > crossbar 2.44 m -> NO GOAL (গোল হয়নি)")
assert not cq["is_goal"]
passed += 1
check("CQ max height (গ)", cq["max_height"], 5.10)
check("CQ flight time (গ)", cq["flight_time"], 2.04, tol=0.02)

# Trajectory sanity: starts and ends at ground level, peaks near H
pts = trajectory_points(20, 45)
assert abs(pts[0][1]) < 1e-9 and abs(pts[-1][1]) < 1e-6
assert abs(max(y for _, y in pts) - max_height_m(20, 45)) < 0.1
print("PASS  Trajectory starts/ends at y=0 and peaks at H")
passed += 1

# --- Work, Power & Energy ---
check("Work (50 N, 4 m, 0°)", work_j(50, 4, 0), 200.0)
check("Work (50 N, 4 m, 60°)", work_j(50, 4, 60), 100.0)
check("Kinetic energy (2 kg, 10 m/s)", kinetic_energy_j(2, 10), 100.0)
check("Potential energy (2 kg, 10 m)", potential_energy_j(2, 10), 196.0)
check("Spring PE (k=200, x=0.1 m)", spring_potential_energy_j(200, 0.1), 1.0, tol=0.01)
check("Power (1000 J, 20 s)", power_w(1000, 20), 50.0)
check("Efficiency (80 / 100)", efficiency_percent(80, 100), 80.0)
check("Work-energy theorem (2 kg, 0->10 m/s)", net_work_from_speed_change_j(2, 0, 10), 100.0)

# --- Chapter 5 worked examples (values from the chapter's own examples) ---
check("Ex 5.1 work (10 N, 6 m, 60°)", work_j(10, 6, 60), 30.0)
check("Ex 5.2 dot product work", work_dot_product_j((6, -3, 2), (2, 2, -1)), 4.0, tol=0.01)

wf = work_with_friction_j(40, 30, 5, 8)  # Ex 5.6
check("Ex 5.6 applied work (40 N, 30°, 5 m)", wf["applied_work"], 173.21, tol=0.05)
check("Ex 5.6 friction work (8 N, 5 m)", wf["friction_work"], -40.0, tol=0.01)
check("Ex 5.6 net work", wf["net_work"], 133.21, tol=0.05)

check("Ex 5.7 incline work (10 kg, 5 m, 60°)", work_on_incline_j(10, 5, 60), 424.35, tol=0.1)
check("Incline accel (30°, frictionless)", accel_on_incline_ms2(30), 4.9, tol=0.01)

check("Ex 5.9 spring k from 30 N / 0.10 m", 30 / 0.10, 300.0, tol=0.01)
check("Ex 5.9 spring work to 0.12 m", spring_potential_energy_j(300, 0.12), 2.16, tol=0.01)
check("Ex 5.10 spring PE (k=60, x=0.5)", spring_potential_energy_j(60, 0.5), 7.5, tol=0.01)
check("Spring force (k=200, x=0.1)", spring_force_n(200, 0.1), 20.0, tol=0.01)
check("Ex 5.22 k from hanging 0.5 kg / 0.2 m", spring_constant_from_load_npm(0.5, 0.2), 24.5, tol=0.01)
check("Ex 5.22 spring PE at 0.5 m", spring_potential_energy_j(24.5, 0.5), 3.0625, tol=0.001)

check("Ex 5.14 KE (6 kg at 50 m/s)", kinetic_energy_j(6, 50), 7500.0, tol=0.5)
check("KE from momentum (P=10, m=2)", ke_from_momentum_j(10, 2), 25.0, tol=0.01)
check("Ex 5.18 final speed (2 kg, 5 m/s, W=11 J)", speed_after_work_ms(2, 5, 11), 6.0, tol=0.01)

fb = falling_body_state(1, 30, 10)  # Ex 5.23 setup: at y=10 m, KE = 2 x PE
check("Ex 5.23 PE at y=10 m (m=1)", fb["pe"], 98.0, tol=0.1)
check("Ex 5.23 KE at y=10 m (m=1)", fb["ke"], 196.0, tol=0.1)
check("Ex 5.23 total = mgH (m=1)", fb["total"], 294.0, tol=0.1)
check("Ex 5.23 height where KE=2PE (H=30)", height_where_ke_is_multiple_of_pe(30, 2), 10.0, tol=0.01)
check("Height where KE=PE (H=30)", height_where_ke_is_multiple_of_pe(30, 1), 15.0, tol=0.01)

check("Ex 5.3 torque from 50 J over 2π rad", torque_from_work_nm(50, 2 * math.pi), 7.958, tol=0.01)
check("Rotational work (tau=10, 3 rad)", rotational_work_j(10, 3), 30.0, tol=0.01)
check("Ex 5.19 rolling KE (wheel 20 kg)", rolling_ke_j(20, 15, 2.5, 30), 3375.0, tol=0.5)

check("Ex 5.25 crane power (2450 N x 0.1 m/s)", power_from_force_velocity_w(2450, 0.1), 245.0, tol=0.1)
check("Ex 5.26 lift cable force (6.3 kW / 1.5)", 6300 / 1.5, 4200.0, tol=0.5)

pump = pump_power_w(1000, 100, 60, 80)  # Ex 5.28: well pump, eta = 80%
check("Ex 5.28 pump useful power", pump["useful_power"], 16333.33, tol=1.0)
check("Ex 5.28 pump required power", pump["required_power"], 20416.67, tol=1.0)
check("Ex 5.28 pump required HP", pump["required_hp"], 27.37, tol=0.02)
check("Ex 5.29 motor output (200 W, 70%)", output_power_w(200, 70), 140.0, tol=0.01)
check("Required input (140 W out, 70%)", required_input_power_w(140, 70), 200.0, tol=0.01)
check("746 W in HP", watts_to_hp(746), 1.0, tol=0.001)

# Audit additions: printed-number coverage for the chapter CQ practice and
# guard parity with the TypeScript mirror (height above the drop point)
fb2 = falling_body_state(0.5, 5, 0)  # CQ-2 incline: h_top = 5 m, m = 0.5 kg
check("CQ-2 speed at foot of incline", fb2["speed"], 9.90, tol=0.01)
check("CQ-2 total energy at top", fb2["total"], 24.50, tol=0.01)
check("CQ-3 ground speed (H=30)", falling_body_state(1, 30, 0)["speed"], 24.25, tol=0.01)
cq1_mass = 1000 * math.pi * 1 * 12
cq1_w = potential_energy_j(cq1_mass, 6)
check("CQ-1 pump work (depth 12 m)", cq1_w, 2216708.0, tol=5.0)
check("CQ-1 pump power (24 min)", cq1_w / 1440, 1539.38, tol=0.5)
check("Falling-body guard (y > H)", falling_body_state(1, 10, 15)["speed"], 0.0, tol=0.001)

# --- Question bank spot checks (Chapter 5 bank CQ/math answers, recomputed) ---
check("Bank A-02 motor power (1200 kg, 100 m, 60 s)",
      power_w(potential_energy_j(1200, 100), 60), 19600.0, tol=1.0)
fb3 = falling_body_state(18, 50, 20)  # Bank B-02: 18 kg bag from 50 m, at y=20 m
check("Bank B-02 PE at y=20 m", fb3["pe"], 3528.0, tol=0.5)
check("Bank B-02 KE at y=20 m", fb3["ke"], 5292.0, tol=0.5)
cqB4_mass = 1000 * math.pi * 1 * 10  # Bank B-04: well dia 2 m, depth 10 m
check("Bank B-04 well work (centre of mass h=5 m)",
      potential_energy_j(cqB4_mass, 5), 1539380.0, tol=5.0)
check("Bank B-05 cube stack fall speed (2.5 m)",
      falling_body_state(1, 2.5, 0)["speed"], 7.0, tol=0.01)
check("Bank G-01 pendulum speed (dh=0.2 m)",
      falling_body_state(1, 0.2, 0)["speed"], 1.98, tol=0.01)
check("Bank G-04 pendulum max speed (l=1.5 m, 45 deg)",
      falling_body_state(1, 1.5 * (1 - math.cos(math.radians(45))), 0)["speed"],
      2.934, tol=0.01)
check("Bank E-41 nut PE gain (45 g, 10 mm)",
      potential_energy_j(0.045, 0.01), 0.00441, tol=0.00001)

# --- Simulation preset checks (slider setups taken from real questions) ---
# WorkSim preset "বোর্ড ধাঁচের MCQ": 20 N at 60° over 2 m (bank B-09)
check("Preset WorkSim W (20 N, 2 m, 60 deg)", work_j(20, 2, 60), 20.0, tol=0.01)
# SpringSim preset "বোর্ড MCQ": 5 N stretches 10 cm -> k = 50 N/m (bank C-31)
check("Preset SpringSim F (k=50, x=0.10 m)", spring_force_n(50, 0.10), 5.0, tol=0.01)
check("Preset SpringSim U (k=50, x=0.10 m)", spring_potential_energy_j(50, 0.10), 0.25, tol=0.001)
# SpringSim preset "বইয়ের উদাহরণ ৫.৯": k = 300 N/m at x = 12 cm
check("Preset SpringSim F (k=300, x=0.12 m)", spring_force_n(300, 0.12), 36.0, tol=0.01)
# EnergySim preset "বোর্ড MCQ (আমের প্রশ্ন)": H = 15 m, at y = 5 m PE = 2 x KE
fbp = falling_body_state(2, 15, 5)
check("Preset EnergySim PE at y=5 (H=15)", fbp["pe"], 98.0, tol=0.1)
check("Preset EnergySim KE at y=5 (H=15)", fbp["ke"], 196.0, tol=0.1)
# PowerSim preset "ব্যাংক A-02": 1200 kg of water, 100 m, per minute
pA02 = pump_power_w(1200, 100, 60, 100)
check("Preset PowerSim A-02 power", pA02["useful_power"], 19600.0, tol=1.0)
check("Preset PowerSim A-02 HP", pA02["required_hp"], 26.27, tol=0.02)
# PowerSim preset "ব্যাংক F-118": 1000 kg, avg height 10 m, eta = 60%
pF118 = pump_power_w(1000, 10, 60, 60)
check("Preset PowerSim F-118 required power", pF118["required_power"], 2722.22, tol=1.0)
check("Preset PowerSim F-118 HP", pF118["required_hp"], 3.65, tol=0.02)

# --- Sim readout additions (topic-matched readouts, WS3) ---
# WorkSim theorem readout: final speed after net work (Ex 5.18 numbers)
check("WorkSim v after work (2 kg, 5 m/s, net 11 J)",
      speed_after_work_ms(2, 5, net_work_from_speed_change_j(2, 5, 6)), 6.0, tol=0.01)
# SpringSim launch readout: bank CQ E-19 (k=1200, 100 N pull -> x=1/12 m, m=0.1 kg)
check("SpringSim launch speed E-19 (k=1200, x=1/12, m=0.1)",
      spring_launch_speed_ms(1200, 1 / 12, 0.1), 9.13, tol=0.01)
# SpringSim period readout: ambient oscillator values m=0.5 kg, k=5 N/m
check("SpringSim period (m=0.5, k=5)", spring_period_s(0.5, 5), 1.99, tol=0.01)
check("SpringSim period (m=2, k=200)", spring_period_s(2, 200), 0.63, tol=0.01)
# EnergySim thrown-body readout: v0=5 m/s from H=20 m, ground speed & total
fbv = falling_body_state_v0(1, 20, 0, 5)
check("EnergySim thrown ground speed (v0=5, H=20)", fbv["speed"], 20.42, tol=0.01)
check("EnergySim thrown total E (v0=5, H=20)", fbv["total"], 208.5, tol=0.1)
# EnergySim fall-time readout: free fall H=30 down to y=10 -> t = sqrt(2*20/g)
check("EnergySim fall time (H=30, y=10, v0=0)",
      falling_body_state_v0(1, 30, 10, 0)["fall_time"], 2.02, tol=0.01)
# PowerSim reverse readout: F-118 inverted (2722.22 W motor, eta 60%, 60 s, 10 m)
check("PowerSim reverse mass (P=2722.22, eta=60, t=60, h=10)",
      mass_from_power_kg(2722.22, 60, 60, 10), 1000.0, tol=1.0)
# PowerSim reverse readout: A-02 inverted (19600 W, eta 100%, 60 s, 100 m)
check("PowerSim reverse mass (P=19600, eta=100, t=60, h=100)",
      mass_from_power_kg(19600, 100, 60, 100), 1200.0, tol=1.0)

# --- Chapter 3 (Kinematics): equations of motion ---
from kinematics import (velocity_at, displacement_at, vt_graph_displacement,
                        free_fall_time_s, free_fall_speed_ms, river_crossing,
                        shortest_path_heading_deg, centripetal_accel_ms2,
                        circular_period_s)

check("Ch3 v = u+at (0, 2, 5s)", velocity_at(0, 2, 5), 10.0)
check("Ch3 s = ut+at^2/2 (0, 2, 5s)", displacement_at(0, 2, 5), 25.0)
check("Ch3 v = u+at (10, -2, 3s)", velocity_at(10, -2, 3), 4.0)
check("Ch3 s (10, -2, 3s)", displacement_at(10, -2, 3), 21.0)
check("Ch3 s from rest (0, 2, 3s)", displacement_at(0, 2, 3), 9.0)

# --- Chapter 3: v-t graph area == displacement (the graph sim's identity) ---
check("Ch3 v-t area (2, 1.5, 4s)", vt_graph_displacement(2, 1.5, 4), 20.0)
check("Ch3 v-t area == s (5, -1, 6s)",
      vt_graph_displacement(5, -1, 6), displacement_at(5, -1, 6), tol=0.01)

# --- Chapter 3: free fall from 20 m ---
check("Ch3 free-fall time (20 m)", free_fall_time_s(20), 2.02, tol=0.02)
check("Ch3 free-fall speed (20 m)", free_fall_speed_ms(20), 19.80)

# --- Chapter 3: river crossing, width 120 m, boat 5 m/s, current 3 m/s ---
rc = river_crossing(120, 5, 3, 0)
check("Ch3 river min-time crossing (head 0)", rc["crossing_time_s"], 24.0)
check("Ch3 river drift at head 0", rc["drift_m"], 72.0)
check("Ch3 river resultant at head 0", rc["resultant_ms"], 5.83)
check("Ch3 shortest-path heading (5 vs 3)",
      shortest_path_heading_deg(5, 3), 36.87, tol=0.02)
rc2 = river_crossing(120, 5, 3, shortest_path_heading_deg(5, 3))
check("Ch3 river zero-drift crossing time", rc2["crossing_time_s"], 30.0)
check("Ch3 river zero drift", rc2["drift_m"], 0.0, tol=0.01)
check("Ch3 river resultant on shortest path", rc2["resultant_ms"], 4.0)

# --- Chapter 3: circular motion, v = 10 m/s, r = 20 m ---
check("Ch3 centripetal accel (10, 20)", centripetal_accel_ms2(10, 20), 5.0)
check("Ch3 circular period (10, 20)", circular_period_s(10, 20), 12.57, tol=0.02)

# --- Chapter 3 CQ-1 (wall verdict): 18 m/s at 35 deg, wall at 30 m ---
check("Ch3 CQ1 ball height at wall (30 m)", height_at_x(18, 35, 30), 0.72, tol=0.05)
check("Ch3 CQ1 max height", max_height_m(18, 35), 5.44)
check("Ch3 CQ1 flight time", flight_time_s(18, 35), 2.11, tol=0.02)

# --- Home hanging-spring sim (স্প্রিং নিক্তি): x = mg/k at equilibrium ---
check("Hanging spring x (0.6 kg, k=50)", hanging_spring_extension_m(0.6, 50), 0.1176, tol=0.001)
check("Hanging spring x (1.0 kg, k=20)", hanging_spring_extension_m(1.0, 20), 0.49, tol=0.001)
check("Hanging spring x (0.2 kg, k=100)", hanging_spring_extension_m(0.2, 100), 0.0196, tol=0.001)
check("A-12 k from hanging 1.2 kg / 0.08 m", spring_constant_from_load_npm(1.2, 0.08), 147.0, tol=0.01)
check("A-12 spring U (k=147, x=0.08)", spring_potential_energy_j(147, 0.08), 0.4704, tol=0.001)
check("C-31 spring force (k=50, x=0.10)", spring_force_n(50, 0.10), 5.0, tol=0.01)
check("C-31 spring U (k=50, x=0.10)", spring_potential_energy_j(50, 0.10), 0.25, tol=0.001)
check("F-102 spring force (k=5000, x=0.10)", spring_force_n(5000, 0.10), 500.0, tol=0.1)
check("F-102 work to stretch 0.20 m (k=5000)", spring_potential_energy_j(5000, 0.20), 100.0, tol=0.1)

check("F-108 bullet KE (10 g, 400 m/s)", kinetic_energy_j(0.01, 400), 800.0, tol=0.1)
check("F-108 planks at 400 m/s", bullet_planks(0.01, 400, 400), 2.0, tol=0.01)
check("F-108 planks at 1200 m/s", bullet_planks(0.01, 1200, 400), 18.0, tol=0.01)
check("F-107 planks at half speed (200 m/s)", bullet_planks(0.01, 200, 400), 0.5, tol=0.01)
check("A-02 pump work (1200 kg, 100 m)", potential_energy_j(1200, 100), 1176000.0, tol=1.0)
check("A-02 pump power (per minute)", power_w(1176000.0, 60), 19600.0, tol=1.0)
check("A-02 pump power in HP", watts_to_hp(19600.0), 26.27, tol=0.01)
check("Energy example PE (2 kg at 10 m)", falling_body_state(2, 30, 10)["pe"], 196.0, tol=0.1)
check("Energy example KE (2 kg, H=30, y=10)", falling_body_state(2, 30, 10)["ke"], 392.0, tol=0.1)

# --- Chapter 2 (Vectors) ---
from vectors import (components, magnitude, direction_deg, add, subtract,
                     resultant, resultant_bounds, unit_vector, dot,
                     angle_between_deg, cross_z, relative_velocity,
                     river_resultant, rain_relative, displacement)

# Components: the 3-4-5 triangle, both ways
cx, cy = components(5, 53.13)
check("Ch2 components of 5 at 53.13 deg (x)", cx, 3.0, tol=0.01)
check("Ch2 components of 5 at 53.13 deg (y)", cy, 4.0, tol=0.01)
check("Ch2 magnitude of (3, 4)", magnitude((3, 4)), 5.0, tol=0.01)
check("Ch2 direction of (3, 4)", direction_deg((3, 4)), 53.13, tol=0.02)
check("Ch2 magnitude of (6, 8)", magnitude((6, 8)), 10.0, tol=0.01)

# Unit vector of (3, 4) is (0.6, 0.8) and has magnitude 1
ux, uy = unit_vector((3, 4))
check("Ch2 unit vector x of (3,4)", ux, 0.6, tol=0.01)
check("Ch2 unit vector y of (3,4)", uy, 0.8, tol=0.01)
check("Ch2 unit vector magnitude", magnitude((ux, uy)), 1.0, tol=0.001)

# Addition/subtraction sanity: (3,4) + (1,-1) = (4,3); relative velocity
s = add((3, 4), (1, -1))
check("Ch2 add x", s[0], 4.0, tol=0.01)
check("Ch2 add y", s[1], 3.0, tol=0.01)
check("Ch2 relative speed, same direction (20 vs 14)",
      magnitude(relative_velocity((20, 0), (14, 0))), 6.0, tol=0.01)
check("Ch2 relative speed, opposite (20 vs -14)",
      magnitude(relative_velocity((20, 0), (-14, 0))), 34.0, tol=0.01)

# Resultant sim worked example: A=8, B=6, theta=60 -> R=12.17, phi=25.28
r1 = resultant(8, 6, 60)
check("Ch2 resultant R (8, 6, 60 deg)", r1["magnitude"], 12.17, tol=0.01)
check("Ch2 resultant phi (8, 6, 60 deg)", r1["direction_from_a_deg"], 25.28, tol=0.02)
# CQ-1 verdict case: same vectors at 120 deg -> R drops to 7.21, phi 46.10
r2 = resultant(8, 6, 120)
check("Ch2 CQ1 resultant R (8, 6, 120 deg)", r2["magnitude"], 7.21, tol=0.01)
check("Ch2 CQ1 resultant phi (8, 6, 120 deg)", r2["direction_from_a_deg"], 46.10, tol=0.02)
# Perpendicular case: 3 and 4 at 90 deg -> R = 5
check("Ch2 resultant R (3, 4, 90 deg)", resultant(3, 4, 90)["magnitude"], 5.0, tol=0.01)
# Resultant sim default: A=10, B=7, theta=50 -> R=15.46, phi=20.30
r3 = resultant(10, 7, 50)
check("Ch2 sim default R (10, 7, 50 deg)", r3["magnitude"], 15.46, tol=0.01)
check("Ch2 sim default phi (10, 7, 50 deg)", r3["direction_from_a_deg"], 20.30, tol=0.02)

# Verification CQ (CQ-3): A=10, B=6 at 60 deg -> true R=14.00, phi=21.79;
# the stimulus claims R=18, which the bounds (4, 16) prove impossible.
r4 = resultant(10, 6, 60)
check("Ch2 CQ3 true R (10, 6, 60 deg)", r4["magnitude"], 14.0, tol=0.01)
check("Ch2 CQ3 true phi (10, 6, 60 deg)", r4["direction_from_a_deg"], 21.79, tol=0.02)
bmin, bmax = resultant_bounds(10, 6)
check("Ch2 CQ3 resultant lower bound", bmin, 4.0, tol=0.01)
check("Ch2 CQ3 resultant upper bound", bmax, 16.0, tol=0.01)
print(f"{'PASS' if 18 > bmax else 'FAIL'}  Ch2 CQ3 claim R=18 exceeds A+B=16 -> inconsistent")
assert 18 > bmax
passed += 1

# Dot product: A=(2,3), B=(1,-1) -> -1, angle 101.31 deg (obtuse)
check("Ch2 dot (2,3).(1,-1)", dot((2, 3), (1, -1)), -1.0, tol=0.01)
check("Ch2 angle between (2,3) and (1,-1)",
      angle_between_deg((2, 3), (1, -1)), 101.31, tol=0.02)
# Perpendicular vectors: dot = 0 exactly
check("Ch2 dot of perpendicular (1,2).(2,-1)", dot((1, 2), (2, -1)), 0.0, tol=0.001)

# Cross product: A=(2,3), B=(1,4) -> z = 5 (parallelogram area)
check("Ch2 cross z (2,3)x(1,4)", cross_z((2, 3), (1, 4)), 5.0, tol=0.01)
check("Ch2 cross of parallel (2,3)x(4,6)", cross_z((2, 3), (4, 6)), 0.0, tol=0.001)

# River (Ch2 framing of the Ch3 model): width 200, boat 4, current 3
rr = river_resultant(200, 4, 3, 0)
check("Ch2 river min-time crossing", rr["crossing_time_s"], 50.0, tol=0.01)
check("Ch2 river drift at head 0", rr["drift_m"], 150.0, tol=0.01)
check("Ch2 river resultant at head 0", rr["resultant_ms"], 5.0, tol=0.01)
rr2 = river_resultant(200, 4, 3, 48.59)
check("Ch2 river shortest-path time", rr2["crossing_time_s"], 75.59)
check("Ch2 river shortest-path drift ~ 0", rr2["drift_m"], 0.0, tol=0.5)
check("Ch2 river shortest-path resultant", rr2["resultant_ms"], 2.65, tol=0.01)

# Rain-umbrella: worked example rain 10, person 4 -> tilt 21.80, speed 10.77
rain = rain_relative(10, 4)
check("Ch2 rain tilt (10, 4)", rain["tilt_from_vertical_deg"], 21.80, tol=0.02)
check("Ch2 rain relative speed (10, 4)", rain["relative_speed_ms"], 10.77, tol=0.01)
# Rain sim default: rain 12, person 6 -> tilt 26.57, speed 13.42
rain2 = rain_relative(12, 6)
check("Ch2 rain sim default tilt (12, 6)", rain2["tilt_from_vertical_deg"], 26.57, tol=0.02)
check("Ch2 rain sim default speed (12, 6)", rain2["relative_speed_ms"], 13.42, tol=0.01)

# Displacement: (2,3) -> (8,11) gives (6,8), magnitude 10
d = displacement((2, 3), (8, 11))
check("Ch2 displacement magnitude", d["magnitude"], 10.0, tol=0.01)
check("Ch2 displacement direction", d["direction_deg"], 53.13, tol=0.02)

# --- Question-sim additions: projectile state at time t (bank F-115) ---
# m = 2 kg, u = 30 m/s at 60 deg, t = 2 s -> KE 265.72 J, PE 634.29 J
_y115 = height_at_time(30, 60, 2)
_vy115 = vy_at_time(30, 60, 2)
_v115 = math.hypot(30 * math.cos(math.radians(60)), _vy115)
check("QSim F-115 height at 2 s", _y115, 32.36, tol=0.05)
check("QSim F-115 KE at 2 s", kinetic_energy_j(2, _v115), 265.72, tol=0.5)
check("QSim F-115 PE at 2 s", potential_energy_j(2, _y115), 634.29, tol=0.5)

# --- Question-sim additions: fall with the stimulus's own g = 10 ---
# Bank D-22: H = 20 m, g = 10 -> ground speed exactly 20 m/s
st_g = falling_body_state_g(1, 20, 0, 10)
check("QSim D-22 ground speed (g=10)", st_g["speed"], 20.0, tol=0.01)
check("QSim D-22 fall time (g=10)", free_fall_time_g(20, 10), 2.0, tol=0.01)
# Bank E-18: g = 10, h = 5 m -> free-fall time exactly 1 s
check("QSim E-18 fall time (g=10)", free_fall_time_g(5, 10), 1.0, tol=0.01)

# --- Question-sim additions: gravitational work, g not constant (A-14) ---
# Rocket 2000 kg to 200 km: W = GMm(1/r1 - 1/r2) ~ 3.79e9 J
check("QSim A-14 rocket work", gravitational_work_j(6e24, 2000, 6.4e6, 6.6e6),
      3.79e9, tol=3e7)

# --- Question-sim additions: banked curve (E-40) ---
# r = 50 m, theta = 45 deg -> v = sqrt(50 * 9.8 * 1) ~ 22.14 m/s
check("QSim E-40 banked speed", banked_curve_speed_ms(50, 45), 22.14, tol=0.02)

# --- Recheck additions: spring practical 5.11 (U = 1/2 m g l) ---
# Worked dataset in the note: a k = 49 N/m spring; l = mg/k for each load
# and U = 1/2 m g l must equal 1/2 k l^2 for the same row.
for _m, _l in [(0.05, 0.01), (0.10, 0.02), (0.15, 0.03), (0.20, 0.04),
               (0.25, 0.05)]:
    check(f"Practical 5.11 extension (m={_m} kg)",
          hanging_spring_extension_m(_m, 49), _l, tol=0.001)
    check(f"Practical 5.11 U = 1/2mgl (m={_m} kg)",
          spring_pe_from_hanging_load_j(_m, _l),
          spring_potential_energy_j(49, _l), tol=0.0001)
check("Practical 5.11 U (m=0.20 kg, l=4 cm)",
      spring_pe_from_hanging_load_j(0.20, 0.04), 0.0392, tol=0.0001)
check("Practical 5.11 k from load (0.20 kg, 4 cm)",
      spring_constant_from_load_npm(0.20, 0.04), 49.0, tol=0.01)

# --- Recheck additions: SHM energy (book 5.12.2.3), the note/sim example ---
# m = 0.5 kg, k = 20 N/m, A = 10 cm -> omega = sqrt(40), E = 0.10 J
check("SHM omega (k=20, m=0.5)", shm_angular_frequency_rad_s(20, 0.5),
      6.32, tol=0.01)
_shm = shm_state(20, 0.5, 0.10, 0.06)
check("SHM total E = 1/2 k A^2", _shm["total"], 0.10, tol=0.001)
check("SHM PE at x=6 cm", _shm["pe"], 0.036, tol=0.001)
check("SHM KE at x=6 cm", _shm["ke"], 0.064, tol=0.001)
check("SHM v at x=6 cm", _shm["speed"], 0.51, tol=0.01)
check("SHM KE = 1/2 m v^2 at x=6 cm", kinetic_energy_j(0.5, _shm["speed"]),
      _shm["ke"], tol=0.001)
_shm_end = shm_state(20, 0.5, 0.10, 0.10)
check("SHM v at extreme x=A", _shm_end["speed"], 0.0, tol=0.001)
check("SHM KE at extreme x=A", _shm_end["ke"], 0.0, tol=0.001)
_shm_mid = shm_state(20, 0.5, 0.10, 0.0)
check("SHM v at mean position = omega*A", _shm_mid["speed"], 0.63, tol=0.01)
check("SHM KE at mean position = E", _shm_mid["ke"], 0.10, tol=0.001)
_shm_eq = shm_state(20, 0.5, 0.10, 0.10 / math.sqrt(2))
check("SHM KE = PE at x = A/sqrt(2)", _shm_eq["ke"], _shm_eq["pe"], tol=0.001)

# --- Two springs (home hero sim): k1 = 100, k2 = 50 N/m, m = 2 kg ---
# By hand: mg = 19.6 N.
# Series: x1 = 19.6/100 = 0.196 m, x2 = 19.6/50 = 0.392 m,
# total = 0.588 m; k = 100*50/150 = 33.33 N/m.
_ser = two_springs_series(2, 100, 50)
check("Two springs series k_eq (100, 50)", _ser["k_eq"], 33.33, tol=0.01)
check("Two springs series x1 (m=2, k1=100)", _ser["x1"], 0.196, tol=0.001)
check("Two springs series x2 (m=2, k2=50)", _ser["x2"], 0.392, tol=0.001)
check("Two springs series total = x1 + x2", _ser["x_total"], 0.588, tol=0.001)
check("Two springs series total = mg/k_eq",
      _ser["x_total"], hanging_spring_extension_m(2, _ser["k_eq"]),
      tol=0.001)
# Equal springs in series: each stretches like the single spring, so the
# total is exactly double and k_eq is half of one spring.
_ser_eq = two_springs_series(1, 100, 100)
check("Two springs series x1 (equal k)", _ser_eq["x1"], 0.098, tol=0.001)
check("Two springs series x2 (equal k)", _ser_eq["x2"], 0.098, tol=0.001)
check("Two springs series total (equal k)", _ser_eq["x_total"], 0.196,
      tol=0.001)
check("Two springs series k_eq (equal k)", _ser_eq["k_eq"], 50.0, tol=0.01)
# Parallel: k = 150 N/m, x = 19.6/150 = 0.1307 m;
# F1 = 100x = 13.07 N, F2 = 50x = 6.53 N, and F1 + F2 = mg = 19.6 N.
_par = two_springs_parallel(2, 100, 50)
check("Two springs parallel k_eq (100, 50)", _par["k_eq"], 150.0, tol=0.01)
check("Two springs parallel x (m=2)", _par["x"], 0.1307, tol=0.001)
check("Two springs parallel F1", _par["f1"], 13.07, tol=0.01)
check("Two springs parallel F2", _par["f2"], 6.53, tol=0.01)
check("Two springs parallel F1 + F2 = mg", _par["f1"] + _par["f2"], 19.6,
      tol=0.001)
# Equal springs in parallel: half the single-spring stretch, load shared
# evenly — F1 = F2 = mg/2 = 4.9 N.
_par_eq = two_springs_parallel(1, 100, 100)
check("Two springs parallel x (equal k)", _par_eq["x"], 0.049, tol=0.001)
check("Two springs parallel F1 (equal k)", _par_eq["f1"], 4.9, tol=0.01)
check("Two springs parallel F2 (equal k)", _par_eq["f2"], 4.9, tol=0.01)

print(f"\nAll {passed} checks passed.")
