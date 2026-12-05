# Kinetics

**পড়ো বুঝে, পরীক্ষা করো নিজে।**

Kinetics is a learning platform for Bangladesh HSC (Classes 11–12, science
stream) students. Its core idea: interactive simulations live *inside* the
textbook learning content — a student reads a concept and immediately
experiments with that same concept, without leaving the page. The main
focus is CQ (সৃজনশীল প্রশ্ন): the stimulus (উদ্দীপক) comes alive as a
simulation, and changing a slider updates the simulation, the CQ numbers
and the worked solution together. MCQ practice is secondary.

## Tech stack

- **Next.js (App Router) + TypeScript** — pages are TSX components in
  `src/app/`, shared UI in `src/components/`.
- **Tailwind CSS v4** — palette: deep navy, warm cream, mustard yellow.
- **Python physics models** — see below.

## Python-first physics (source of truth)

The physics is written **first in Python**, in `python/`:

| File | Contents |
| --- | --- |
| `python/projectile.py` | Projectile motion (প্রাসের গতি): range, max height, flight time, height at a given x, and the football CQ model |
| `python/work_energy.py` | Work, Power & Energy (কাজ, ক্ষমতা ও শক্তি): work, KE, PE, spring PE, power, efficiency, work–energy theorem |
| `python/test_physics.py` | Verification tests with independently known values |

Run the tests:

```bash
python3 python/test_physics.py     # or: npm run test:physics
```

The live simulations in the browser are TypeScript (`src/lib/physics.ts`)
— honestly, because browsers cannot run Python natively and students are
mostly on phones, the interactive layer has to be JavaScript/TypeScript.
That TypeScript is a **line-for-line mirror of the Python equations**
(same formulas, same `g = 9.8`), and it must reproduce the Python-verified
numbers. Verified reference values (30°, 20 m/s): range ≈ 35.35 m,
max height ≈ 5.10 m, flight time ≈ 2.04 s; football CQ: ball height at
the 30 m post ≈ 2.62 m vs the 2.44 m crossbar → no goal.

If a formula ever changes, change the Python first, re-run the tests,
then update the TypeScript mirror to match.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Pages

`/` home · `/subjects` · `/physics` (chapter list) ·
`/physics/work-power-energy` (the full Demo chapter: handwritten-style
notes, a Formula Lab per section, four live simulations, CQ practice with
linked numbers and an MCQ quick-check — built from the founder's
Chapter 5 PDF) · `/simulations` (projectile sim + linked CQ) · `/demo`
(lands on the chapter demo) ·
`/membership` (one-time ৳1,200, December offer ৳199; payment activation
pending) · `/login` (two-step UI; Gmail login via Supabase to be added) ·
`/about` · `/faq` · `/contact`

## Deployment

Intended host: Vercel (import the GitHub repo; no environment variables
needed yet). Domain `kinetics.com.bd` is planned for the future.
