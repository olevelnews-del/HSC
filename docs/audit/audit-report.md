# Kinetics — Adversarial Self-Audit Report

Date: 2026-12-04 · Scope: `~/workspace/kinetics-github-site/` (all 12 routes, chapter notes, Python models, built output)
Method: four modes — Expose, Autopsy, Devil's Advocate, Red Team — then fixes, then a full second QC pass.
Founder's protected instructions were NOT treated as mistakes and were not changed: brand "Kinetics", repo "HSC", price ৳১,২০০ → ৳১৯৯ with the "স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর" framing, WhatsApp 01616200174, Gmail-only login for now, Python-first structure, guidebook design in DESIGN.md.

**Counts:** Expose — 6 findings (0 critical, 2 major, 4 minor; 1 was a false alarm). Autopsy — 14 findings (1 critical, 4 major, 9 minor). Devil's Advocate — 7 arguments (3 led to fixes, 4 answered with rebuttals). Red Team — 7 attacks (1 critical-class display bug shared with Autopsy, 2 major, rest passed/minor). **Total fixes applied: 19.** Second QC: all routes 200, Python 57/57, build passes.

---

## MODE 1 — EXPOSE

### E1 — MAJOR · REAL · FIXED — Login form implied data was "received" when nothing is stored
- Evidence: `src/app/login/page.tsx` step 2 said "তোমার তথ্য পাওয়া গেছে" after a purely client-side step change. No backend, no storage, no send — yet the wording told a student (a minor) that we had received their name, school and district.
- Fix: step 1 now carries an explicit honesty note ("লগইন এখনো সক্রিয় হয়নি, তাই এই তথ্য আপাতত কোথাও পাঠানো বা সংরক্ষণ করা হচ্ছে না — পেজটা বন্ধ করলেই মুছে যাবে"); step 2 wording changed to state the data is only shown on this page and was not sent or stored anywhere.

### E2 — MAJOR · REAL · FIXED — Membership CTA led to a dead end
- Evidence: `src/app/membership/page.tsx` — the "মেম্বারশিপ নাও" button linked to `/login`, where login is disabled. A paying-intent visitor hit a wall with no explanation on the membership page itself.
- Fix: CTA now reads "মেম্বারশিপ নিতে যোগাযোগ করো" and links to `/contact`, with a line under it: "অনলাইন পেমেন্ট এখনো সক্রিয় হয়নি — আপাতত WhatsApp-এ যোগাযোগ করলেই মেম্বারশিপ নেওয়া যাবে।" (Founder may prefer restoring the login link once Supabase/payment is live — flagged for parent.)

### E3 — FALSE ALARM (already fixed before this audit) — support@kinetics.com.bd
- Evidence: grep of all source, docs and the built output finds **no** `support@kinetics.com.bd` anywhere; `src/app/contact/page.tsx` shows only WhatsApp 01616200174. The email existed on the older live deployment (pre-redesign code) but the redesign already removed it from this codebase. Verified again in the production build's served HTML during QC-2 (0 matches).
- Verdict: not present in the code the parent is about to push; pushing this build removes it from live too.

### E4 — MINOR · REAL · FIXED — .gitignore did not cover a plain `.env`
- Evidence: `.gitignore` had `.env*.local`, which matches `.env.local` but not `.env` itself — a future Supabase key file named `.env` would have been committed to a **public** repo.
- Fix: replaced with `.env*` + `!.env.example`.

### E5 — MINOR · REAL · CHECKED, LEFT — Public repo contains internal docs
- Evidence: `docs/chapter5/question-analysis.md` and `page-log.md` ship in the public repo. Content check: pattern analysis in our own words, no book text copied, no personal data, no credentials (grep for phone/email/token patterns: clean). The README also mentions the founder's chapter PDF.
- Verdict: safe to be public; arguably good (shows the work). Left as is, noted for the founder's awareness.

### E6 — PASS — Secrets / placeholders / dead links sweep
- Grep over source + built output for `ghp_`, `sk-`, API keys, passwords, private keys: **none** (only the word "token" in DESIGN.md/CSS comments about design tokens).
- No lorem/TODO/FIXME; the only `placeholder=` strings are the two legitimate form hints on the login page.
- Every internal href resolves to a real route or an on-page anchor (`#s1`–`#s8`, `#cq`, `#mcq` all exist as ids on the chapter page). The WhatsApp link `https://wa.me/8801616200174` is correctly formed (country code 880 + number without the leading 0).
- Payment badges: the membership page already stated details are coming soon; E2's added line makes the not-yet-active state unmissable. Disabled Gmail button is visibly disabled and labelled "শীঘ্রই আসছে" — honest.

---

## MODE 2 — AUTOPSY

### A1 — CRITICAL · REAL · FIXED — Linked CQ printed an impossible negative ball height
- Evidence: `src/components/ProjectileSim.tsx` (ঘ solution). The CQ formula extrapolates past the landing point. At the slider extremes a student can actually reach (angle 10°, speed 5 m/s), range R = 0.87 m, yet the solution printed "বলের উচ্চতা y = **−176.6 m**" at the 30 m post (verified numerically against `heightAtX`). A competitor screenshot of "height −176 m" would be genuinely embarrassing, and it teaches wrong physics.
- Fix: when the computed height at the post is negative, the solution now says the ball lands at R metres — before reaching the post — so no height at the post exists to compute. The verdict line already handled this case; the displayed number now matches it.

### A2 — MAJOR · REAL · FIXED — Membership sold benefits that don't exist yet
- Evidence: `src/app/membership/page.tsx` listed "Board question-এর সমাধান" and "অধ্যায়ভিত্তিক notes ও কনটেন্ট" as membership benefits. Reality today: one full chapter (Ch. 5), CQ practice in board *patterns* (rewritten, not actual board papers with solutions), no board-question library.
- Fix: feature list rewritten to reality — "বর্তমানে লাইভ: পদার্থবিজ্ঞান অধ্যায় ৫-এর পূর্ণাঙ্গ notes, Formula Lab ও সিমুলেশন", "বোর্ড-প্যাটার্ন প্রশ্নের সমাধান ও অনুশীলন", and future content framed honestly: "নতুন অধ্যায় ও বিষয় যুক্ত হলে সেগুলোও এই একই মেম্বারশিপে পাওয়া যাবে". Price and offer framing untouched (founder's).

### A3 — MAJOR · REAL · FIXED — Subjects index promised simulations that don't exist
- Evidence: `src/components/Sections.tsx` Physics description said students can test "গতিবিদ্যা, ভেক্টর, বল, বিদ্যুৎ, চুম্বকত্বসহ বিভিন্ন অধ্যায়" in simulation. Only projectile motion + Chapter 5 exist.
- Fix: description now reads "আপাতত প্রাসের গতির সিমুলেশন ও অধ্যায় ৫ (কাজ, শক্তি ও ক্ষমতা)-এর পূর্ণাঙ্গ ডেমো লাইভ আছে। বাকি অধ্যায়ের সিমুলেশন পর্যায়ক্রমে আসছে।" (This component feeds both home and /subjects.)

### A4 — MAJOR · REAL · FIXED — MCQ score could be gamed to 8/8
- Evidence: `McqQuiz` in `src/components/chapter5.tsx` let students re-click options after feedback revealed the correct answer (the right option highlights as soon as any answer is picked), then change to it — the displayed score counted the *final* picks, so anyone could reach "সব ঠিক!" dishonestly.
- Fix: first answer is final — buttons disable after a question is answered, the state setter ignores later clicks, and the MCQ intro now says "প্রথম উত্তরটাই চূড়ান্ত".

### A5 — MAJOR · REAL · FIXED — mustard-deep text failed contrast
- Evidence: `mustard-deep #A8740A` on paper `#F7F3EA` = **3.67:1** (computed), below WCAG AA 4.5:1 for the small bold labels/links it is used for site-wide.
- Fix: darkened to `#8A5E06` = **5.15:1** on paper, and 5.15:1 for paper text on it (button hovers). Updated in `globals.css` (both tokens) and documented in DESIGN.md. (For comparison: redpen on paper = 4.59:1 ✓, mustard on ink = 6.94:1 ✓ — both left.)

### A6 — MINOR · REAL · FIXED — Wrong chapter name in the Physics index
- Evidence: `src/app/physics/page.tsx` listed chapter 9 as "তাপ ও গতিবিদ্যা". The NCTB chapter is "তাপ ও গতিতত্ত্ব" (heat & kinetic theory). A visible terminology error in a list students will compare against their own book.
- Fix: corrected to "তাপ ও গতিতত্ত্ব".

### A7 — MINOR · REAL · FIXED — "যেকোনো প্রশ্ন সমাধান করতে পারো" (solve-any-question) claims
- Evidence: `src/app/physics/page.tsx` demo panel and `src/app/about/page.tsx` both promised that after one chapter a student "যেকোনো প্রশ্ন নিজে সমাধান করতে পারো" — a results-guarantee flavour the brand rules forbid.
- Fix: both softened to method/confidence language ("বোর্ড-ধাঁচের প্রশ্ন নিজে সমাধান করার আত্মবিশ্বাস ও পদ্ধতি" / "সমাধান করার পদ্ধতিটা আয়ত্ত করতে পারো"). The chapter page's closing "এবার নিজে যেকোনো প্রশ্ন ধরে দেখো" was **left** — it is an invitation to *try*, not a promise of outcome.

### A8 — MINOR · REAL · FIXED — Three more overclaiming lines
- FAQ (`src/app/faq/page.tsx`): "প্রতিটি CQ-এর উদ্দীপক সিমুলেশন আকারে দেওয়া থাকে" → scoped to "ডেমো অধ্যায় ও সিমুলেশন পেজের CQ গুলোর…".
- Demo page: "প্রতিটি ধারণার পাশে simulation" → "প্রধান ধারণাগুলোর পাশে simulation" (4 sims serve 8 notes — true as "main concepts", false as "every concept").
- Physics page intro: "প্রতিটি অধ্যায়ে একই অভিজ্ঞতা" (present tense) → framed as the goal ("আমাদের লক্ষ্য…") plus a sentence stating what is actually live today.

### A9 — MINOR · REAL · FIXED — Stale "coming soon" entry for sims that already exist
- Evidence: `src/app/simulations/page.tsx` listed "কাজ ও শক্তি (Work & Energy)" under "আরও সিমুলেশন আসছে — অধ্যায়ের ডেমোর সঙ্গে আসছে", but those four simulations have been live inside the chapter demo since the chapter build.
- Fix: removed from the coming list; added a line linking to the live chapter sims. Vector and Newtonian mechanics remain honestly marked as coming.

### A10 — MINOR · REAL · FIXED — Two shaky wordings inside the notes
- Note 3 warning claimed the percentage trap "প্রতি বছর থাকে" (appears every year). The question analysis supports the trap recurring (scaling family, ~12 items incl. the exact 300% spring item) but not a literal every-year claim. → changed to "বারবার আসে".
- Note 8's gravitation line "বহুদূরে নিতে W = GMm(1/rf − 1/ri)" mixed two things: that formula is the work done **by gravity** moving ri→rf; the work an external agent needs to *take* a body far away has the opposite sign. → reworded to name the direction explicitly, with a parenthetical that an external puller's work has the opposite sign.

### A11 — PASS (verified, no change) — Every other printed number in the notes
Recomputed against `python/` models; the suite was extended from 51 → **57 checks** so the CQ-practice numbers are now under test too:
- Formula Lab verification (2 kg, 5 m/s, 11 J → v = 6 m/s) ✓ = Ex 5.18.
- WorkSim defaults = Ex 5.6 (173.21 / −40 / 133.21 J) ✓. SpringSim, EnergySim (KE=2PE at H/3), PowerSim crane text (2450 N × 0.1 m/s = 245 W = Ex 5.25) ✓.
- CQ-1 pump (live): mass 37,699 kg, W = 2,216,708 J, P = 1,539.38 W ≈ 2.06 HP, second pump saves ≈ 7.83 min — formulas and arithmetic ✓ (now test-locked).
- CQ-2 incline: h = 5 m, v = 9.90 m/s, E_top = E_mid = 24.5 J ✓. CQ-3: v = 24.25 m/s, y = H/3 = 10 m ✓.
- All 8 MCQ answers independently re-derived: 0°, 20 J, 4×, lighter body, +300%, h/2, friction, 140 J — **all correct**, including the two deliberate traps (300%-increase and h/2-vs-h/3), whose explanations are also correct.
- Projectile/hero numbers (35.35 / 5.10 / 2.04; 40.82 / 10.20 / 2.89; football CQ 2.62 m → no goal) ✓ under the original tests.

### A12 — PASS — Notes vs question-analysis coverage
Mapped notes to the analysis frequency table (Power ~70, Work ~65, PE+conservation ~55, KE ~45, Spring ~42, Efficiency ~30, Work–energy theorem ~25, Incline ~22, Conservative ~20, Pendulum ~14, Rotation ~9, Variable force ~7, Spring combinations ~4, Gravitational work ~4): all 16 analysed sections are covered by notes 1–8, including the low-frequency ones in Note 8, per the founder's rule. Red-pen frequency claims spot-checked: "পাম্প বোর্ডে বারবার" ✓ (Pattern B inside the ~70-item power family), "হেলানো তল = বোর্ড CQ-এর সবচেয়ে প্রিয় সেটিং" ✓ (Pattern A is the analysis's most frequent CQ family), "চিহ্নের খেলা MCQ-তে সবচেয়ে বেশি" ✓ (angle-game is the analysis's #1 MCQ pattern), CQ-2's "সবচেয়ে ঘন ঘন আসা CQ" label ✓. Only A10's "প্রতি বছর" failed this check.

### A13 — MINOR · REAL · FIXED — Code hygiene in chapter5.tsx
- √(2gh) was re-implemented inline three times in the CQ practice instead of using the shared model. CQ-2/CQ-3 speeds now come from `fallingBodyState` in `src/lib/physics.ts`.
- Dead imports removed (`G`, `workJ`, `keFromMomentumJ` — imported, never used).
- Python/TS parity: Python's `falling_body_state` lacked the TS mirror's `max(…, 0)` guard for y > H; added, with a regression test.

### A14 — MINOR · REAL · FIXED — Missing favicon; login page had no title
- No `public/` folder and no icon existed — browsers showed the default globe. Added `src/app/icon.svg` (flat atom mark in the site palette; served as `/icon.svg`, 200 in QC-2).
- `/login` is a client component so it could not export metadata and fell back to the generic site title. Added `src/app/login/layout.tsx` with its own title/description (verified: served title is now "লগইন — Kinetics").
- Left as is: per-page *descriptions* on other routes (unique titles exist everywhere; the global description is accurate). Meaningful low-opacity text ("আসছে" labels at navy/45) was bumped to /65.

---

## MODE 3 — DEVIL'S ADVOCATE

### D1 — "One-time ৳199 for everything, when only one demo chapter exists, is overpromising." → UPHELD, fixed via A2 + E2.
The membership panel now sells what exists today plus a clearly-labelled future-inclusion promise, and the buy path is honest about payment not being active.

### D2 — "The guidebook look could read as a school project, not a startup." → REBUTTED, no change.
The direction is specific and systematic (DESIGN.md: one type scale, one elevation rule, rationed accent) — the amateur risk comes from inconsistency, not from the paper aesthetic, and the audit found the system applied consistently across all 12 routes. The live simulations, linked CQ and verified physics are the startup substance; the guidebook skin is the differentiator in a market of generic course sites. Changing it would also contradict the founder's approved direction.

### D3 — "A visitor won't get Kinetics in 10 seconds." → PARTIALLY UPHELD, one fix.
Hero headline + sub explain the problem and the product, and the working sim is on the right — that passes. But the CQ section's "উদ্দীপকটা বোঝা মানেই অর্ধেক নম্বর নিশ্চিতের পথে" flirted with a marks guarantee. → softened to "অর্ধেক কাজ এগিয়ে যাওয়া" (`src/app/page.tsx`). The hero's "পদার্থবিজ্ঞানসহ বিজ্ঞানের বিভিন্ন বিষয়ের সিমুলেশন" line is the founder's own approved v2 copy and the Subjects page/FAQ state plainly that only Physics is available — left, flagged here for the founder to revisit if he wishes.

### D4 — "CQ-focus is a claim the content doesn't cash." → REBUTTED.
CQ is structurally the centre: linked CQ on home, CQ-pattern teaching in the chapter intro, 3 fully worked CQ practices, CQ = ১০ নম্বর framing, MCQ explicitly secondary. The claim matches the build.

### D5 — "HSC 2027-only targeting shrinks the market and will date the site." → REBUTTED (founder's decision), noted.
2027 is the founder's explicit current target; the login form already accepts 2026–2028, and the copy says "একাদশ ও দ্বাদশ শ্রেণি" alongside. No change — and per instructions, not ours to change.

### D6 — "Collecting minors' name/school/district on a page that stores nothing is the worst of both worlds." → UPHELD, fixed via E1.
The form now tells the truth up front. When Supabase lands, the same form becomes functional and the honesty note must be replaced with a real storage notice — flagged for that future build.

### D7 — "Free demo gives away the only chapter — why would anyone pay?" → REBUTTED, no change.
The demo *is* the funnel (founder's model: Demo button → chapter). Membership's value is future chapters/subjects, which the rewritten feature list now states explicitly instead of implying a library that doesn't exist yet.

---

## MODE 4 — RED TEAM

### R1 — Slider/input extremes → PASS after A1.
All sim inputs are native range sliders with hard min/max (Work θ 0–180°, spring x 0–30 cm, pump η 30–100% so no division by zero, energy y clamped to H, projectile angle 10–80° / speed 5–40). No NaN paths found; every extreme produces finite, sane numbers. The one garbage *display* the extremes could produce was the CQ's negative height — fixed in A1 and confirmed present in the built chunk during QC-2.

### R2 — Login form abuse → PASS with hardening.
Empty submit is blocked by native `required`. Script-like input is rendered back through React JSX (auto-escaped; **no `dangerouslySetInnerHTML`/`innerHTML`/`eval` anywhere in `src` — grep clean**), so `<script>` in the name field shows as inert text. Added `maxLength` (80/120) to the two text inputs as belt-and-braces. No fake "account created" state exists — step 2 shows a disabled, clearly-labelled not-yet-active button.

### R3 — MCQ state abuse → was FAIL, fixed in A4 (first answer locks; score can no longer be farmed).

### R4 — XSS surface → PASS. No HTML-injection sinks; all user input flows through React state → JSX text. External links (`wa.me`) use `target="_blank"` with `rel="noopener noreferrer"` (contact page).

### R5 — JS-disabled → PASS. All routes are static-prerendered; core copy (hero, notes, CQ text, prices) is in the served HTML (verified by curl: hero headline and note content present without JS). Sims and MCQ need JS, which is inherent and acceptable; their surrounding teaching text does not.

### R6 — Embarrassment sweep → 3 found, all fixed: the −176.6 m height (A1), the "তাপ ও গতিবিদ্যা" chapter-name error (A6), and the membership benefit list a competitor could screenshot against the actual site (A2). English UI strings re-read: "Projectile Motion", "Work, Energy & Power", form labels — no errors found. The chapter Formula Lab header "W = m g s · sinα · a = g·sinα" packs two formulas into one line; the symbol rows below separate them correctly — judged readable, left, noted here.

### R7 — Availability of the truth → PASS. The three places a hostile reviewer would check first — membership (what do I get?), login (where does my data go?), contact (how do I reach a human?) — now all state the current reality in plain Bangla on the page itself.

---

## SECOND QUALITY CHECK (after all fixes)

| Check | Result |
|---|---|
| `python3 python/test_physics.py` | **PASS — 57/57** (51 original + 6 audit-added: CQ-1 pump work/power, CQ-2 speed & total energy, CQ-3 ground speed, falling-body guard) |
| `npm run build` | **PASS** — 14 routes static incl. new `/icon.svg` |
| Route sweep on production serve | **PASS — 12/12 return 200**: `/` `/about` `/contact` `/demo` `/faq` `/login` `/membership` `/physics` `/physics/work-power-energy` `/simulations` `/subjects` `/icon.svg` |
| support@kinetics.com.bd in served HTML | **0 matches** (contact + home checked) |
| Login page title + honesty note in served HTML | ✓ "লগইন — Kinetics"; honesty line present |
| Membership fixes in served HTML | ✓ new feature wording + new CTA present |
| Subjects honesty fix in served HTML | ✓ new Physics description present |
| "প্রতি বছর থাকে" removed from chapter | ✓ 0 matches |
| Negative-height fix in built JS chunk | ✓ fix string present in the ProjectileSim chunk |
| SSR content without JS | ✓ hero + notes text present in raw HTML |
| Secrets in built output | ✓ none |

### Deliberately left, and why
1. Hero line about "বিভিন্ন বিষয়ের সিমুলেশন" — founder's approved v2 copy; transparency is provided by Subjects/FAQ (D3).
2. Chapter closing "যেকোনো প্রশ্ন ধরে দেখো" — an invitation to practise, not an outcome promise (A7).
3. S6 Formula Lab's two-formula header line — rows disambiguate; cosmetic only (R6).
4. `docs/chapter5/` in the public repo — analysis in our own words, no sensitive content (E5).
5. Per-page meta descriptions beyond login — unique titles everywhere; global description is accurate (A14).
6. DESIGN.md palette values other than mustard-deep — contrast-verified (A5).

**Not pushed to GitHub** — ready for the parent to review and push.
