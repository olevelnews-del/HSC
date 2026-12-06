/**
 * Atom mark beside the Kinetics wordmark — flat SVG orbits (mustard and
 * red pen on ink) with electrons travelling the same elliptical paths via
 * CSS offset-path. Slow on purpose: one orbit takes 6–9 seconds.
 * Purely decorative; animation is defined in globals.css and stops under
 * prefers-reduced-motion, leaving the electrons resting on their orbits.
 */
export default function AtomMark() {
  return (
    <span className="atom" aria-hidden="true">
      <svg viewBox="0 0 30 30" className="block h-full w-full" fill="none">
        <ellipse
          cx="15"
          cy="15"
          rx="13"
          ry="5"
          stroke="#2563EB"
          strokeOpacity="0.85"
        />
        <ellipse
          cx="15"
          cy="15"
          rx="13"
          ry="5"
          transform="rotate(60 15 15)"
          stroke="#C93A2E"
          strokeOpacity="0.85"
        />
        <ellipse
          cx="15"
          cy="15"
          rx="13"
          ry="5"
          transform="rotate(120 15 15)"
          stroke="#F4F8FE"
          strokeOpacity="0.5"
        />
        <circle cx="15" cy="15" r="2.6" fill="#2563EB" />
      </svg>
      <span className="atom-electron atom-electron-1" />
      <span className="atom-electron atom-electron-2" />
      <span className="atom-electron atom-electron-3" />
    </span>
  );
}
