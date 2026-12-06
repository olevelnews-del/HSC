# Kinetics — Design System

**Direction: "Science lab."**
Kinetics sells textbook learning to Bangladeshi HSC students through interactive
simulations, so the site looks like a bright, well-run science lab: a pale
blue-white ground, clean white panels, one clear science-blue accent, sans-led
type, and the simulations themselves as the imagery. One direction, applied
everywhere. If a new page does not look like it belongs in the same lab, it is
wrong.

> **History.** This system supersedes the "printed guidebook / student's khata"
> direction of 2026-12-04. The lab style was first built for the home page
> (from the 27-site simulation study), and on **2026-12-06 the founder
> decided to take it site-wide** ("হ্যাঁ, পুরো সাইটে এই style নাও"). The
> guidebook tokens were remapped onto the lab palette in `globals.css`, so
> token names are historical: `--color-mustard` is now the science blue and
> `--color-cream` the lab ground. Rename tokens only with a full sweep.

## Colors (flat only — no gradients, ever)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F4F8FE` | Main page ground — pale lab blue-white |
| `paper-deep` | `#E1EDFB` | Recessed panels, chart beds |
| `card` / `white` | `#FFFFFF` | Raised surfaces (note cards, sim panels, lab cards) |
| `ink` | `#17233B` | All text and the one full-bleed dark section background. Never pure black |
| `ink-2` | `#22304F` | Inner rows/panels on ink sections only |
| `line` | `#D9E6F5` | Every border and rule. The only border color on paper |
| `mustard` (accent) | `#2563EB` | **The accent — science blue.** Primary buttons, links' hover, active marks, at most one highlighted word/phrase per view |
| `mustard-deep` | `#1D4ED8` | The accent when it must be *text* on paper (small labels, links): 6.3:1 on paper, 6.7:1 on white |
| `redpen` | `#C93A2E` | **Functional only.** Red always means a teacher's mark: the AnswerSim "উত্তর" readout, corrections, misconception fixes, margin annotations, and the result/answer markers inside sim scenes (resultant vector, landing point, target line). Never decoration, never a primary button, never body text |

Home-born lab tints used by the home components (hex utilities, lab family):
`#102A43` deep lab ink, `#33506E` secondary text, `#5B7A99` muted text,
`#EAF2FD` chip fill, `#B9D2F2` ghost-button border, `#93C5FD` pale accent.

Physical scene colours stay physical inside sim SVGs: water `#7FB3D5`,
wood `#B08968`, sky/grass tones as drawn. They are not chrome and do not
follow the palette.

## Dark mode (the lab at night)

A `.dark` class on `<html>` (set before first paint from localStorage /
`prefers-color-scheme`, toggled by the text button "অন্ধকার মোড / আলো মোড"
in nav + footer) redefines the same tokens in `globals.css` — every
token-based utility flips with them. Inline SVG sim scenes carry literal
hex attributes, so their colours are remapped by CSS attribute rules in
the same block (CSS fill/stroke beats a presentation attribute). Photo-card
PNGs are exported images in the light lab style by design.

| Token | Light | Dark | Note |
|---|---|---|---|
| `paper` | `#F4F8FE` | `#0A1628` | page ground |
| `paper-deep` / `cream-2` | `#E1EDFB` / `#EAF2FD` | `#060F1E` | recessed = darker than the page |
| `card` / `white` | `#FFFFFF` | `#122540` | raised surfaces |
| `ink` (text) | `#17233B` | `#EAF2FD` | **16.1:1 on dark paper, 13.7:1 on dark card** |
| `ink-2` | `#22304F` | `#1B3560` | inner panels on ink sections |
| `line` | `#D9E6F5` | `#274A73` | blue rule |
| `navy` / `navy-2` (surfaces) | `#17233B` / `#22304F` | `#16294A` / `#1E3A66` | dark sections stay dark, raised one step so panels read on the dark page. `text-navy` (the muted-text role) is separately re-based on `#EAF2FD` in `globals.css` |
| `cream` | `#F4F8FE` | `#F4F8FE` | **unchanged** — it is the light text on navy surfaces, which stay dark |
| `mustard` (accent) | `#2563EB` | `#60A5FA` | brightened for dark grounds: **7.1:1 on dark paper, 6.1:1 on dark card** |
| `mustard-deep` | `#1D4ED8` | `#93C5FD` | it is mostly *text*: **10.1:1 on dark paper, 8.5:1 on dark card** (its hover-background role is pinned to `#1D4ED8` by a dedicated rule) |
| `redpen` | `#C93A2E` | `#EE7462` | brightened for contrast: **6.3:1 on dark paper, 5.4:1 on dark card** |
| progress blue | `#2563EB` | `#2563EB` | the accent itself; its track stays cream in both modes so the fill keeps ≥5:1 |
| SVG scene ink / secondary | `#17233B` / `#22304F` | `#EAF2FD` / `#7FA6D9` | lab-at-night mapping; accent `#2563EB` → `#60A5FA`, deep `#1D4ED8` → `#93C5FD`, white surfaces → `#122540`, beds `#EAF2FD`/`#D9E6F5` → `#274A73`; physical colours (wood, water) unchanged |

Light-mode contrast (for reference): body ink `#17233B` on paper 14.7:1;
accent `#2563EB` on white 5.2:1; accent-deep `#1D4ED8` on paper 6.3:1;
redpen `#C93A2E` on white 5.1:1.

Rules:
- Flat fills only. No `bg-gradient-*`, no glass/blur, no colored glows.
- The blue is rationed: one primary action per view, one highlight per view.
  If everything is blue, nothing is.
- Red is a meaning, not a colour choice: a teacher's mark or a sim's
  answer/result marker. If it doesn't mean that, it must be blue or ink.

## Typography

Two families, each with one job:

- **Headlines and body — "Hind Siliguri"**. Headlines (`h1`/`h2` and
  `.font-display`) are Hind Siliguri **bold**; body is regular Hind Siliguri.
- **"IBM Plex Mono"** — *functional only*: formulas, live numeric readouts,
  marks, page numbers, prices. Never as a decorative kicker/label.

(Tiro Bangla, the guidebook serif, was removed site-wide with this system —
headlines, annotations and photo cards all set in Hind Siliguri now.)

Type scale (ratio ≈ 1.25, set as Tailwind `--text-*` tokens in `globals.css` —
do not invent sizes outside it):

`11 · 13 · 16 (body) · 20 · 25 · 31 · 39 · 49`

Body copy is left-aligned. Centered text is reserved for the formula inside a
Formula Lab.

## Spacing & shape

- Spacing unit: **8px** (Tailwind's default scale, used in 8/16/24/40/64 steps).
  Sections breathe at `py-16` on desktop; don't mix random paddings.
- Radius scale is deliberately flat: `2px / 4px / 6px / 8px` max
  (Tailwind `--radius-*` tokens are capped in `globals.css`).
  No pill shapes except where a tag carries real information (price/offer,
  status chips on chapter/sim cards).
- **One elevation rule:** surfaces are flat with a `1px solid line` border.
  The single exception is the chapter note cards, which keep a paper-stack
  offset: `box-shadow: 5px 5px 0 0 #D9E6F5`. No other shadows anywhere —
  no `shadow-sm/md/lg`, no rings-as-decoration.

## Layout

- The simulation is the hero: pages lead with the interactive or the
  content itself, not with paragraphs about it (PhET pattern).
- Browse like a lab catalogue: chapters and books as clean cards/rows with
  real counts and one-paragraph descriptions — students choose by
  description, not just title (oPhysics pattern).
- Sections are separated by **1px rules**; chapter pages open with a
  contents-page index (numbered, ruled rows), not a row of pill links.
- Rhythm: mostly paper, **one** full-bleed ink section per page at most.

## The lab components (born on home, now shared)

Defined in `globals.css` and used across pages:

- `.lab-card` — the one flat surface: white, `1px` lab line border, `8px` radius.
- `.lab-btn` — primary action: solid science blue, white text.
- `.lab-btn-ghost` — secondary action: white panel, blue text and border.
- `.lab-chip` / `.lab-chip-muted` — small status chips with real information
  (পুরোটা ফ্রি, শীঘ্রই আসছে …).
- `.lab-label` — small blue section label.
- `.annot` — the teacher's margin note: red pen, italic, ≤ 2° rotation.
  The one surviving guidebook gesture, kept because red *means* the teacher.
- `.red-underline` — hand-drawn SVG rough stroke in red pen, under key
  words only — never a CSS gradient, never under body text.
- Student's own marks in chapter notes: blue highlighter (`.hl-user`) and
  the red underline (`.ul-user`), applied by the student, persisted on-device.
- Chapter note panels keep faint ruled lines and a blue margin rule
  (a line pattern, never a colour wash).

## The human details (use real, specific ones)

- Red-pen margin annotations: "এখানেই সবাই ভুল করে →", "বোর্ডে বারবার এসেছে".
- Real references: `অধ্যায় ৫ · পৃষ্ঠা ৩৩৭–৪০৮`, `প্রতিটি CQ = ১০ নম্বর`.
- Footer carries `সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬` and the real WhatsApp
  number `01616200174` in mono.
- Icons: none from emoji. Use typographic marks (`→`, `✓`, `✗`, `✎`) or a
  simple inline SVG. `✓`/`✗` in quiz feedback are text glyphs, not emoji.

## Do-not list (the AI tells we removed — keep them out)

- ✗ Gradients, glassmorphism, blur, glow shadows
- ✗ Equal card grids without information, cards inside cards, pill badges without information
- ✗ Emoji as icons (✅ 🚀 ✍️ ⚠️ 🎉 🔗)
- ✗ Centered-everything layouts, decorative mono/uppercase kickers
- ✗ Invented stats, generic buzzwords, placeholder lorem details
- ✗ Pure black `#000` surfaces
- ✗ Ad-hoc font sizes or one-off hex colors — tokens only
- ✗ The retired guidebook palette (`#F7F3EA`, `#E3A008`, `#8A5E06`,
  `#FFFCF6`, `#EFE8D8`, `#E3DCC8`) and the Tiro Bangla serif — do not
  reintroduce them
