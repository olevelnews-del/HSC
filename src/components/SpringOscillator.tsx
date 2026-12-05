/**
 * A small spring–mass oscillator for the chapter header — decorative,
 * flat ink + mustard. Spring physics is Chapter 5 (spring work & energy),
 * so the living mark belongs to this chapter.
 *
 * The motion is real SHM: x(t) = A·cos(2πt/T) with T = 2π√(m/k).
 * Drawn for m = 0.5 kg, k = 5 N/m, so T = 2π√(0.5/5) ≈ 2.0 s — each
 * one-way travel takes T/2 ≈ 1.0 s with an ease-in-out curve, which
 * mirrors SHM (stationary at the extremes, fastest through the middle).
 * The coil group scales non-uniformly from its fixed (wall) end, so the
 * coil spacing genuinely compresses and stretches; the mass block is
 * translated by the matching amount: end displacement = coil length ×
 * (scale − 1) = 51 × (±0.3) = ±15.3 px.
 * Animation lives in globals.css (.spring-coil / .spring-mass) and holds
 * a static slightly-extended pose under prefers-reduced-motion.
 */
export default function SpringOscillator() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <svg width="110" height="28" viewBox="0 0 110 28" className="block">
        {/* fixed wall */}
        <rect x="0" y="4" width="3" height="20" className="fill-ink" />
        {/* coil: zigzag from the wall (x=3) to the mass (x=54 at rest) */}
        <g className="spring-coil">
          <polyline
            points="3,14 9,6 15,22 21,6 27,22 33,6 39,22 45,6 51,22 54,14"
            fill="none"
            className="stroke-ink/70"
            strokeWidth="2"
          />
        </g>
        {/* mass block, translated in sync with the coil's free end */}
        <g className="spring-mass">
          <rect
            x="54"
            y="5"
            width="18"
            height="18"
            className="fill-mustard stroke-ink/25"
            strokeWidth="1"
          />
        </g>
      </svg>
      <span className="mono mt-2 text-xs text-navy/50">T = 2π√(m/k)</span>
    </div>
  );
}
