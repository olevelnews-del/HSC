/**
 * Static mini-previews for the home page's featured-simulation cards.
 * Each is a small schematic of that sim's own scene (block and arrow,
 * coil and mass, trajectory…) drawn as flat SVG line art in the lab
 * palette — no images, no heavy assets, so the home page stays fast.
 * Decorative: the card's text link carries the meaning.
 */

const INK = "#102a43";
const BLUE = "#2563eb";
const SKY = "#93c5fd";
const RED = "#c93a2e";

export type SimArtKind =
  | "work"
  | "spring"
  | "energy"
  | "shm"
  | "power"
  | "graph"
  | "projectile"
  | "river"
  | "resultant"
  | "rain";

export default function SimArt({ kind }: { kind: SimArtKind }) {
  return (
    <svg
      viewBox="0 0 320 120"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {kind === "work" && (
        <>
          <line x1="20" y1="96" x2="300" y2="96" stroke={INK} strokeWidth="2" />
          <rect x="120" y="62" width="52" height="34" fill={SKY} stroke={INK} strokeWidth="2" />
          <line x1="146" y1="62" x2="196" y2="30" stroke={BLUE} strokeWidth="2.5" />
          <path d="M196 30 l-14 1 M196 30 l-4 13" stroke={BLUE} strokeWidth="2.5" fill="none" />
          <line x1="120" y1="106" x2="240" y2="106" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" />
          <path d="M240 106 l-10 -3.5 M240 106 l-10 3.5" stroke={INK} strokeWidth="1.5" fill="none" />
          <text x="188" y="22" fontSize="13" fill={BLUE} fontWeight="700">F</text>
          <text x="168" y="118" fontSize="11" fill={INK}>s</text>
        </>
      )}
      {kind === "spring" && (
        <>
          <line x1="60" y1="18" x2="200" y2="18" stroke={INK} strokeWidth="3" />
          <polyline
            points="130,18 130,28 116,36 144,44 116,52 144,60 116,68 130,76 130,84"
            fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinejoin="round"
          />
          <rect x="106" y="84" width="48" height="26" fill={SKY} stroke={INK} strokeWidth="2" />
          <line x1="238" y1="18" x2="238" y2="110" stroke={INK} strokeWidth="1.5" />
          <line x1="238" y1="46" x2="248" y2="46" stroke={INK} strokeWidth="1.5" />
          <line x1="238" y1="84" x2="248" y2="84" stroke={INK} strokeWidth="1.5" />
          <line x1="252" y1="46" x2="252" y2="84" stroke={RED} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="258" y="69" fontSize="12" fill={RED} fontWeight="700">x</text>
        </>
      )}
      {kind === "energy" && (
        <>
          <rect x="30" y="20" width="70" height="10" fill={INK} />
          <circle cx="65" cy="42" r="9" fill={BLUE} />
          <path d="M65 51 C 70 70, 78 84, 96 96" stroke={BLUE} strokeWidth="1.8" strokeDasharray="5 4" fill="none" />
          <line x1="20" y1="104" x2="180" y2="104" stroke={INK} strokeWidth="2" />
          <rect x="216" y="44" width="20" height="60" fill={SKY} stroke={INK} strokeWidth="1.5" />
          <rect x="248" y="74" width="20" height="30" fill={BLUE} stroke={INK} strokeWidth="1.5" />
          <text x="212" y="34" fontSize="11" fill={INK}>PE</text>
          <text x="246" y="64" fontSize="11" fill={INK}>KE</text>
        </>
      )}
      {kind === "shm" && (
        <>
          <rect x="26" y="26" width="8" height="62" fill={INK} />
          <polyline
            points="34,57 48,44 62,70 76,44 90,70 104,44 118,57"
            fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinejoin="round"
          />
          <rect x="118" y="38" width="38" height="38" fill={SKY} stroke={INK} strokeWidth="2" />
          <line x1="20" y1="96" x2="290" y2="96" stroke={INK} strokeWidth="2" />
          <line x1="196" y1="57" x2="262" y2="57" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" />
          <path d="M196 57 l10 -3.5 M196 57 l10 3.5 M262 57 l-10 -3.5 M262 57 l-10 3.5" stroke={INK} strokeWidth="1.5" fill="none" />
          <text x="216" y="46" fontSize="12" fill={INK}>A</text>
        </>
      )}
      {kind === "power" && (
        <>
          <line x1="70" y1="104" x2="70" y2="18" stroke={INK} strokeWidth="3" />
          <line x1="70" y1="18" x2="230" y2="18" stroke={INK} strokeWidth="3" />
          <line x1="70" y1="34" x2="120" y2="18" stroke={INK} strokeWidth="1.8" />
          <line x1="196" y1="18" x2="196" y2="58" stroke={INK} strokeWidth="1.8" />
          <rect x="176" y="58" width="40" height="26" fill={SKY} stroke={INK} strokeWidth="2" />
          <line x1="20" y1="104" x2="290" y2="104" stroke={INK} strokeWidth="2" />
          <line x1="238" y1="84" x2="238" y2="34" stroke={RED} strokeWidth="1.8" />
          <path d="M238 34 l-4 11 M238 34 l4 11" stroke={RED} strokeWidth="1.8" fill="none" />
          <text x="248" y="62" fontSize="12" fill={RED} fontWeight="700">v</text>
        </>
      )}
      {kind === "graph" && (
        <>
          <line x1="46" y1="100" x2="46" y2="16" stroke={INK} strokeWidth="2" />
          <line x1="46" y1="100" x2="280" y2="100" stroke={INK} strokeWidth="2" />
          <path d="M46 78 L240 26 L240 100 L46 100 Z" fill={SKY} opacity="0.55" />
          <line x1="46" y1="78" x2="240" y2="26" stroke={BLUE} strokeWidth="2.5" />
          <text x="30" y="26" fontSize="12" fill={INK} fontWeight="700">v</text>
          <text x="268" y="114" fontSize="12" fill={INK}>t</text>
          <text x="120" y="92" fontSize="11" fill={INK}>ক্ষেত্রফল = s</text>
        </>
      )}
      {kind === "projectile" && (
        <>
          <line x1="20" y1="102" x2="300" y2="102" stroke={INK} strokeWidth="2" />
          <path d="M44 102 Q 150 6 262 102" stroke={BLUE} strokeWidth="2.5" strokeDasharray="6 4" fill="none" />
          <circle cx="44" cy="102" r="5" fill={RED} />
          <line x1="44" y1="102" x2="86" y2="72" stroke={INK} strokeWidth="1.8" />
          <path d="M86 72 l-13 0 M86 72 l-3 12" stroke={INK} strokeWidth="1.8" fill="none" />
          <path d="M78 102 A 34 34 0 0 0 70 82" stroke={INK} strokeWidth="1.2" fill="none" />
          <text x="82" y="97" fontSize="11" fill={INK}>θ</text>
          <text x="146" y="20" fontSize="11" fill={INK}>H</text>
          <text x="252" y="116" fontSize="11" fill={INK}>R</text>
        </>
      )}
      {kind === "river" && (
        <>
          <rect x="20" y="14" width="280" height="16" fill={SKY} opacity="0.6" />
          <rect x="20" y="90" width="280" height="16" fill={SKY} opacity="0.6" />
          <path d="M30 52 q14 -7 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke={BLUE} strokeWidth="1.8" fill="none" />
          <path d="M30 72 q14 -7 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke={BLUE} strokeWidth="1.8" fill="none" />
          <line x1="70" y1="90" x2="170" y2="30" stroke={RED} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M60 78 l20 0 l-5 9 l-10 0 Z" fill={INK} />
          <text x="182" y="30" fontSize="11" fill={RED} fontWeight="700">drift</text>
        </>
      )}
      {kind === "resultant" && (
        <>
          <line x1="50" y1="92" x2="170" y2="92" stroke={BLUE} strokeWidth="2.5" />
          <path d="M170 92 l-13 -3.5 M170 92 l-3.5 10" stroke={BLUE} strokeWidth="2.5" fill="none" />
          <line x1="50" y1="92" x2="118" y2="34" stroke={BLUE} strokeWidth="2.5" />
          <path d="M118 34 l-2 13 M118 34 l12 6" stroke={BLUE} strokeWidth="2.5" fill="none" />
          <line x1="170" y1="92" x2="238" y2="34" stroke={SKY} strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="118" y1="34" x2="238" y2="34" stroke={SKY} strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="50" y1="92" x2="238" y2="34" stroke={RED} strokeWidth="2.8" />
          <path d="M238 34 l-14 1 M238 34 l-4 13" stroke={RED} strokeWidth="2.5" fill="none" />
          <text x="104" y="108" fontSize="12" fill={BLUE} fontWeight="700">A</text>
          <text x="66" y="52" fontSize="12" fill={BLUE} fontWeight="700">B</text>
          <text x="196" y="52" fontSize="12" fill={RED} fontWeight="700">R</text>
        </>
      )}
      {kind === "rain" && (
        <>
          <path d="M110 62 A 52 52 0 0 1 214 62" fill={SKY} stroke={INK} strokeWidth="2" />
          <line x1="162" y1="62" x2="162" y2="98" stroke={INK} strokeWidth="2.5" />
          <line x1="52" y1="22" x2="38" y2="52" stroke={BLUE} strokeWidth="2" />
          <line x1="82" y1="16" x2="68" y2="46" stroke={BLUE} strokeWidth="2" />
          <line x1="238" y1="18" x2="224" y2="48" stroke={BLUE} strokeWidth="2" />
          <line x1="268" y1="26" x2="254" y2="56" stroke={BLUE} strokeWidth="2" />
          <line x1="30" y1="104" x2="120" y2="104" stroke={INK} strokeWidth="1.8" />
          <path d="M120 104 l-11 -3.5 M120 104 l-11 3.5" stroke={INK} strokeWidth="1.8" fill="none" />
          <text x="36" y="112" fontSize="11" fill={INK}>হাঁটার দিক</text>
        </>
      )}
    </svg>
  );
}
