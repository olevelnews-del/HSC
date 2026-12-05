/**
 * A small pendulum for the chapter header — decorative, flat ink + mustard.
 * The swing follows the real period relation T = 2π√(L/g): drawn as a
 * 1 m pendulum (T ≈ 2.0 s), so each one-way swing takes T/2 ≈ 1.0 s with
 * an ease-in-out curve, which matches the pendulum's sinusoidal motion
 * (slow at the ends, fastest at the bottom). Small angle, ±13°.
 * Animation lives in globals.css (.pendulum-rod) and stops under
 * prefers-reduced-motion.
 */
export default function Pendulum() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="h-[2px] w-12 bg-ink" />
      <div className="pendulum-rod relative h-11 w-[2px] bg-ink/70">
        <span className="absolute -top-[3.5px] left-1/2 h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-redpen" />
        <span className="absolute -bottom-[5px] left-1/2 h-[11px] w-[11px] -translate-x-1/2 rounded-full border border-ink/25 bg-mustard" />
      </div>
      <span className="mono mt-2 text-xs text-navy/50">T = 2π√(L/g)</span>
    </div>
  );
}
