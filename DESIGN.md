# Kinetics — Design System

**Direction: "Printed guidebook / student's khata (খাতা) editorial."**
Kinetics sells textbook learning to Bangladeshi HSC students, so the site is typeset
like a well-made Bangla guidebook that a student has annotated by hand: flat paper,
ink text, thin rules, chapter numbering — and a teacher's red pen in the margins.
One direction, applied everywhere. If a new page does not look like it belongs in
the same book, it is wrong.

## Colors (flat only — no gradients, ever)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F7F3EA` | Main page ground |
| `paper-deep` | `#EFE8D8` | Recessed panels, chart beds, table stripes |
| `card` | `#FFFCF6` | Raised paper surfaces (note cards, sim panels) — warm paper-white, never pure white |
| `ink` | `#17233B` | All text and the one full-bleed dark section background. Never pure black |
| `ink-2` | `#22304F` | Inner rows/panels on ink sections only |
| `line` | `#E3DCC8` | Every border and rule. The only border color on paper |
| `mustard` | `#E3A008` | **The accent.** Primary buttons + at most one highlighted word/phrase per view |
| `mustard-deep` | `#8A5E06` | Mustard when it must be *text* on paper (small labels, links). Darkened from #A8740A after an audit found the old value only reached 3.67:1 contrast on paper; #8A5E06 reaches ≈5.2:1 |
| `redpen` | `#C93A2E` | The human element: margin annotations, hand underlines, correction marks, the projectile in the sim |

## Dark mode (same book, lamp off)

Additive: the light theme above is untouched. A `.dark` class on `<html>`
(set before first paint from localStorage / `prefers-color-scheme`,
toggled by the text button "অন্ধকার মোড / আলো মোড" in nav + footer)
redefines the same tokens in `globals.css` — every token-based utility
flips with them. Inline SVG sim scenes carry literal hex attributes, so
their colours are remapped by CSS attribute rules in the same block
(CSS fill/stroke beats a presentation attribute). Photo-card PNGs are
exported images and stay in the light guidebook style by design.

| Token | Light | Dark | Note |
|---|---|---|---|
| `paper` | `#F7F3EA` | `#141C2E` | page ground |
| `paper-deep` / `cream-2` | `#EFE8D8` | `#0C1220` | recessed = darker than the page |
| `card` / `white` | `#FFFCF6` | `#1B2740` | raised surfaces |
| `ink` (text) | `#17233B` | `#F3EFE3` | 14.8:1 on dark paper |
| `ink-2` | `#22304F` | `#3A4E7A` | navbar rule only |
| `line` | `#E3DCC8` | `#2E3A55` | |
| `navy` / `navy-2` (surfaces) | `#17233B` / `#22304F` | `#26355A` / `#31456F` | dark sections stay dark, raised one step so buttons/panels read on the dark page. `text-navy` (the muted-text role) is separately re-based on cream in `globals.css` |
| `cream` | `#F7F3EA` | `#F7F3EA` | **unchanged** — it is the light text on navy surfaces, which stay dark |
| `mustard` | `#E3A008` | `#E3A008` | **unchanged** (brand) |
| `mustard-deep` | `#8A5E06` | `#E3A008` | it is mostly *text*; the deep tone fails on dark paper (its hover-background role is pinned to `#8A5E06` by a dedicated rule) |
| `redpen` | `#C93A2E` | `#EE7462` | brightened for contrast: 5.9:1 on dark paper, 5.2:1 on dark card |
| progress blue | `#2563EB` | `#2563EB` | **unchanged** (founder's call); its track stays cream in both modes so the fill keeps ≥5:1 |
| SVG scene ink / secondary | `#17233B` / `#22304F` | `#F3EFE3` / `#6E87B8` | chalk-on-board mapping; mustard, wood `#B08968`, water `#7FB3D5` unchanged |

Rules:
- Flat fills only. No `bg-gradient-*`, no glass/blur, no colored glows.
- Mustard is rationed: one primary action per view, one highlight per view.
  If everything is mustard, nothing is.
- Red pen is for annotations and marks a teacher would make — never for body
  text blocks, never for primary buttons.

## Typography

Three families, each with one job:

- **Headlines — "Tiro Bangla"** (serif, printed-book feel). All `h1`/`h2`.
- **Body — "Hind Siliguri"**. Everything else, including `h3` subheads.
- **"IBM Plex Mono"** — *functional only*: formulas, live numeric readouts,
  marks, page numbers, prices. Never as a decorative kicker/label.

Type scale (ratio ≈ 1.25, set as Tailwind `--text-*` tokens in `globals.css` —
do not invent sizes outside it):

`11 · 13 · 16 (body) · 20 · 25 · 31 · 39 · 49`

Body copy is left-aligned. Centered text is reserved for the formula inside a
Formula Lab. Headlines use the serif at scale sizes with `line-height ≈ 1.3`.

## Spacing & shape

- Spacing unit: **8px** (Tailwind's default scale, used in 8/16/24/40/64 steps).
  Sections breathe at `py-16` on desktop; don't mix random paddings.
- Radius scale is deliberately flat: `2px / 4px / 6px / 8px` max
  (Tailwind `--radius-*` tokens are capped in `globals.css`).
  No pill shapes except where a tag carries real information (price/offer).
- **One elevation rule:** surfaces are flat with a `1px solid line` border.
  The single exception is the chapter page's handwritten note cards, which get
  a paper-stack offset: `box-shadow: 5px 5px 0 0 #E3DCC8`. No other shadows
  anywhere — no `shadow-sm/md/lg`, no rings-as-decoration.

## Layout

- Editorial and asymmetric. Left-aligned headlines; the home hero is a
  5/7 grid — text left, the live simulation panel filling the right column.
- Sections are separated by **1px rules** and numbered like a book's contents:
  `০১ — সমস্যা`, `০২ — পদ্ধতি`, `০৩ — CQ অনুশীলন` …
- No equal 3/4-column card grids. Use numbered prose rows (rule between rows),
  contents-style indexes, or asymmetric 2-column layouts.
- Rhythm: mostly paper, **one** full-bleed ink section per page at most.
- Chapter pages open with a contents-page index (numbered, ruled rows),
  not a row of pill links.

## The human details (use real, specific ones)

- Red-pen margin annotations, slightly rotated, serif italic:
  "এখানেই সবাই ভুল করে →", "বোর্ডে বারবার এসেছে".
- Real references: `অধ্যায় ৫ · পৃষ্ঠা ৩৩৭–৪০৮`, `প্রতিটি CQ = ১০ নম্বর`.
- Hand-drawn underline: an SVG rough stroke under the wordmark and key words —
  never a CSS gradient, never under body text.
- Footer carries `সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬` and the real WhatsApp
  number `01616200174` in mono.
- Icons: none from emoji. Use typographic marks (`→`, `✓`, `✗`, `✎`) or a
  simple inline SVG. `✓`/`✗` in quiz feedback are text glyphs, not emoji.

## Khata (notebook) pages — chapter notes only

- Ruled lines via `repeating-linear-gradient` (a *line pattern*, the one
  permitted use of the word gradient — never a color wash), 28px rhythm,
  very low contrast.
- A red margin line down the left edge of the note.
- Rotation is for annotation elements only (≤ 2°). Body text and cards
  themselves never rotate.

## Do-not list (the AI tells we removed — keep them out)

- ✗ Gradients, glassmorphism, blur, glow shadows
- ✗ Equal card grids, cards inside cards, pill badges without information
- ✗ Emoji as icons (✅ 🚀 ✍️ ⚠️ 🎉 🔗)
- ✗ Centered-everything layouts, decorative mono/uppercase kickers
- ✗ Invented stats, generic buzzwords, placeholder lorem details
- ✗ Pure black `#000` / pure white `#FFF` surfaces
- ✗ Ad-hoc font sizes or one-off hex colors — tokens only
