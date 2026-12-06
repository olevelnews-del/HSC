"""
Projectile motion (প্রাসের গতি) — Physics 1st Paper, Dynamics.

SOURCE OF TRUTH for the projectile simulation on the Kinetics website.
The TypeScript mirror lives in src/lib/physics.ts and must implement
exactly these equations with g = 9.8 m/s^2.

Equations (launch speed u, launch angle theta, no air resistance):
    Range            R = u^2 * sin(2*theta) / g
    Maximum height   H = (u * sin(theta))^2 / (2g)
    Time of flight   T = 2 * u * sin(theta) / g
    Height at x      y = x*tan(theta) - g*x^2 / (2 * u^2 * cos^2(theta))
"""

import math

G = 9.8  # gravitational acceleration, m/s^2


def range_m(u: float, angle_deg: float) -> float:
    theta = math.radians(angle_deg)
    return (u ** 2) * math.sin(2 * theta) / G


def max_height_m(u: float, angle_deg: float) -> float:
    theta = math.radians(angle_deg)
    return (u * math.sin(theta)) ** 2 / (2 * G)


def flight_time_s(u: float, angle_deg: float) -> float:
    theta = math.radians(angle_deg)
    return 2 * u * math.sin(theta) / G


def height_at_x(u: float, angle_deg: float, x: float) -> float:
    """Height of the projectile when its horizontal distance is x metres."""
    theta = math.radians(angle_deg)
    return x * math.tan(theta) - (G * x ** 2) / (2 * u ** 2 * math.cos(theta) ** 2)


def time_at_x(u: float, angle_deg: float, x: float) -> float:
    theta = math.radians(angle_deg)
    return x / (u * math.cos(theta))


def trajectory_points(u: float, angle_deg: float, n: int = 60):
    """(x, y) points along the trajectory, for plotting / verification."""
    r = range_m(u, angle_deg)
    pts = []
    for i in range(n + 1):
        x = r * i / n
        pts.append((x, max(height_at_x(u, angle_deg, x), 0.0)))
    return pts


def football_cq(u: float, angle_deg: float, post_distance: float = 30.0,
                post_height: float = 2.44) -> dict:
    """
    The football CQ (সৃজনশীল প্রশ্ন) used on the site:
    a ball is kicked towards a goal post `post_distance` metres away whose
    crossbar is `post_height` metres high. Goal only if the ball passes
    under the crossbar at the post.
    """
    y = height_at_x(u, angle_deg, post_distance)
    return {
        "height_at_post": y,
        "time_at_post": time_at_x(u, angle_deg, post_distance),
        "is_goal": 0 <= y <= post_height,
        "max_height": max_height_m(u, angle_deg),
        "flight_time": flight_time_s(u, angle_deg),
        "range": range_m(u, angle_deg),
    }


def height_at_time(u: float, angle_deg: float, t: float) -> float:
    """Height at time t after launch: y = u sin(theta) t - 1/2 g t^2.
    Used by the question-side sims (bank F-115 / G-38 family)."""
    theta = math.radians(angle_deg)
    return u * math.sin(theta) * t - 0.5 * G * t * t


def vy_at_time(u: float, angle_deg: float, t: float) -> float:
    """Vertical velocity component at time t: vy = u sin(theta) - g t."""
    theta = math.radians(angle_deg)
    return u * math.sin(theta) - G * t
