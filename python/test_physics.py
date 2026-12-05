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
                        height_at_x, football_cq, trajectory_points)
from work_energy import (work_j, kinetic_energy_j, potential_energy_j,
                         spring_potential_energy_j, power_w,
                         efficiency_percent, net_work_from_speed_change_j)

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

print(f"\nAll {passed} checks passed.")
