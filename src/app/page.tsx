import Link from "next/link";
import PhysicsBg from "@/components/PhysicsBg";
import TwoSpringSim from "@/components/TwoSpringSim";
import HomeHeroPredict from "@/components/HomeHeroPredict";
import HomeProgress from "@/components/HomeProgress";
import HomeMcqTry from "@/components/HomeMcqTry";
import SimArt, { type SimArtKind } from "@/components/SimArt";
import { fears, fearAnswers, moreFears, faqs } from "@/components/Sections";
import {
  chapters1stPaper,
  chapter2Contents,
  chapter3Contents,
  chapter5Contents,
  bnDigits,
} from "@/lib/chapters";

/**
 * Home, rebuilt 2026-12-06 in the "science lab" style of the studied
 * simulation sites (founder's instruction: design AND words from the
 * 27-site study). Patterns, by source:
 *  - PhET: the interactive itself is the hero; browse by subject/chapter.
 *  - topo.science: chapters as plain rows, topic first.
 *  - oPhysics / LivePhysics: featured sims as cards whose description
 *    says what you change and what you see (descriptions reused from
 *    the /simulations library).
 *  - SciSim: the sim-page anatomy shown as a 4-step strip; a real
 *    question layer on the page; misconceptions in the student's voice.
 *  - Physics Aviary: predict before you run.
 * The lab look began on this page and is now the site-wide system
 * (base tokens in globals.css, founder's decision 2026-12-06).
 * Hard rules hold: no
 * "প্রিমিয়াম" word, exactly one pricing element, no invented counts,
 * no testimonials, no result guarantees.
 */

const CH5 = "/physics/work-power-energy";
const CH3 = "/physics/dynamics";
const CH2 = "/physics/vector";

const chapterContents: Record<number, string> = {
  2: chapter2Contents,
  3: chapter3Contents,
  5: chapter5Contents,
};

/* All HSC science books — only Physics 1st Paper is built; the rest are
   honestly marked "শীঘ্রই আসছে" (the founder's plan: finish Physics
   first, then the other books one by one). */
const allBooks: {
  subject: string;
  name: string;
  detail: string;
  status: "live" | "coming";
  href?: string;
}[] = [
  {
    subject: "পদার্থবিজ্ঞান",
    name: "পদার্থবিজ্ঞান ১ম পত্র",
    detail: "৩টি অধ্যায় তৈরি — নোট, সিমুলেশন আর প্রশ্নব্যাংকসহ। অধ্যায় ৫ পুরোটা ফ্রি।",
    status: "live",
    href: "#chapters",
  },
  {
    subject: "পদার্থবিজ্ঞান",
    name: "পদার্থবিজ্ঞান ২য় পত্র",
    detail: "১ম পত্রের সব অধ্যায় শেষ হলে এই বইয়ের কাজ শুরু হবে।",
    status: "coming",
  },
  {
    subject: "রসায়ন",
    name: "রসায়ন ১ম পত্র",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
  {
    subject: "রসায়ন",
    name: "রসায়ন ২য় পত্র",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
  {
    subject: "উচ্চতর গণিত",
    name: "উচ্চতর গণিত ১ম পত্র",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
  {
    subject: "উচ্চতর গণিত",
    name: "উচ্চতর গণিত ২য় পত্র",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
  {
    subject: "জীববিজ্ঞান",
    name: "জীববিজ্ঞান ১ম পত্র",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
  {
    subject: "জীববিজ্ঞান",
    name: "জীববিজ্ঞান ২য় পত্র",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
  {
    subject: "আইসিটি",
    name: "তথ্য ও যোগাযোগ প্রযুক্তি",
    detail: "পরিকল্পনায় আছে — পদার্থবিজ্ঞানের পরের ধাপে আসবে।",
    status: "coming",
  },
];

/* Featured simulations — the site's real sims. Name, description and
   formula are the /simulations library's own entries; `art` picks the
   schematic preview drawn by SimArt. */
const featuredSims: {
  name: string;
  teaches: string;
  formula: string;
  href: string;
  note: string;
  art: SimArtKind;
}[] = [
  {
    name: "কোণে টানা ব্লক — কাজ কত হবে?",
    teaches:
      "বল, কোণ, সরণ আর ঘর্ষণ বদলে দেখো টানা ব্লকের ওপর প্রতিটি বল কত কাজ করে, আর নিট কাজ থেকে শেষ বেগ কীভাবে বের হয়। পাশের ‘গুলি ও তক্তা’ মোডে বেগ বদলালে ভেদ করা তক্তার সংখ্যা KE ∝ v² হারে বদলায়। বইয়ের উদাহরণ ৫.৬ আর ব্যাংকের তক্তা-ভেদের প্রশ্নগুলো এই সিমের প্রিসেটেই বসানো আছে।",
    formula: "W = F · s · cosθ",
    href: `${CH5}#sim-work`,
    note: "অধ্যায় ৫ · নোট ১–২-এর পাশে · পুরোটা ফ্রি",
    art: "work",
  },
  {
    name: "স্প্রিং টানলে কত শক্তি জমে?",
    teaches:
      "স্প্রিং ধ্রুবক k আর প্রসারণ x বদলাও — টান বল, সঞ্চিত শক্তি, ছেড়ে দিলে বেগ আর দোলনকাল সঙ্গে সঙ্গে বদলায়। x দ্বিগুণ করলে শক্তি কেন চার গুণ হয়, সেটা রিডআউটেই ধরা পড়ে — বোর্ডের সবচেয়ে চেনা স্প্রিং-ফাঁদ। প্রিসেটে বোর্ড MCQ আর বইয়ের উদাহরণ ৫.৯-এর মান বসানো আছে।",
    formula: "U = ½ k x²",
    href: `${CH5}#sim-spring`,
    note: "অধ্যায় ৫ · নোট ৪-এর পাশে · পুরোটা ফ্রি",
    art: "spring",
  },
  {
    name: "পড়ন্ত বস্তু — শক্তি রূপ বদলায়, হারায় না",
    teaches:
      "ছাদ থেকে বস্তু ছেড়ে দাও, তারপর যেকোনো উচ্চতায় থামিয়ে বিভব আর গতিশক্তির বার দুটো দেখো — মোট বার কখনো বদলায় না। KE কখন PE-এর ঠিক n গুণ হয়, সেই উচ্চতাটা লাল রেখা দিয়ে চিহ্নিত; আদি বেগ v₀ দিলে হিসাবটা কীভাবে বদলায় তাও দেখা যায়। CQ ৩-এর উদ্দীপকটাই এই সিম।",
    formula: "E = mgh + ½mv² = ধ্রুব",
    href: `${CH5}#sim-energy`,
    note: "অধ্যায় ৫ · নোট ৫-এর পাশে · পুরোটা ফ্রি",
    art: "energy",
  },
  {
    name: "দোলনে শক্তি রূপ বদলায় — যোগফল বদলায় না",
    teaches:
      "স্প্রিংয়ে ঝোলানো ভর দুলতে থাকে — বিভব আর গতিশক্তির বার দুটো পালাক্রমে ভরে আর খালি হয়, যোগফল সবসময় E = ½kA²। k, m আর বিস্তার A বদলে দেখো কোনটা মোট শক্তি বদলায় আর কোনটা শুধু দোলনের গতি বদলায়।",
    formula: "E = ½kA²",
    href: `${CH5}#sim-shm`,
    note: "অধ্যায় ৫ · নোট ৫-এর পাশে · পুরোটা ফ্রি",
    art: "shm",
  },
  {
    name: "ক্ষমতা — একই কাজ, কম সময়ে মানে বেশি ক্ষমতা",
    teaches:
      "পাম্প মোডে ভর, উচ্চতা, সময় আর দক্ষতা বদলে ক্ষমতা বের করো; উল্টো হিসাবে মোটরের ক্ষমতা থেকে তোলা যায় এমন ভর বের হয়। ক্রেন মোডে ধ্রুব বেগে বোঝা উঠলে P = F·v সরাসরি মিলিয়ে দেখা যায়। ব্যাংকের পাম্প-প্রশ্নগুলোর প্রিসেট দেওয়া আছে।",
    formula: "P = W / t",
    href: `${CH5}#sim-power`,
    note: "অধ্যায় ৫ · নোট ৭-এর পাশে · পুরোটা ফ্রি",
    art: "power",
  },
  {
    name: "v–t লেখ ↔ গতি — ক্ষেত্রফলই সরণ",
    teaches:
      "আদি বেগ u আর ত্বরণ a বদলাও — নিচে বস্তুটা চলতে থাকে, ওপরে v–t লেখটা নিজে নিজে আঁকা হয়, আর ছায়া-করা ক্ষেত্রফলটা ঠিক সরণের সমান থাকে। ব্রেকের প্রিসেটে (a ঋণাত্মক) বস্তু থেমে গেলে লেখটা কী করে, সেটাও দেখা যায় — লেখ-ভিত্তিক MCQ-র মূল ধারণা এটাই।",
    formula: "ক্ষেত্রফল = (u + v)/2 × t = s",
    href: `${CH3}#c3-sim-graph`,
    note: "অধ্যায় ৩ · নোট ৪-এর পাশে · মেম্বারশিপে খুলবে",
    art: "graph",
  },
  {
    name: "প্রাসের গতি — কোণ বদলালে পাল্লা বদলায়",
    teaches:
      "কোণ আর বেগ বদলে বল ছোঁড়ো — পাল্লা, সর্বোচ্চ উচ্চতা আর বিচরণকাল লাইভ বদলায়। পাশের ফুটবল CQ-তে স্লাইডার বদলালেই উদ্দীপকের সংখ্যা আর গ/ঘ-এর উত্তরও বদলে যায়; 45°-তে পাল্লা কেন সর্বোচ্চ, সেটা 30°/60°-র জোড়া কোণ দিয়ে যাচাই করা যায়।",
    formula: "R = u² · sin2θ / g",
    href: `${CH3}#c3-sim-projectile`,
    note: "অধ্যায় ৩ · নোট ৬-এর পাশে · মেম্বারশিপে খুলবে",
    art: "projectile",
  },
  {
    name: "নদী-নৌকা — সময় বনাম পথের লড়াই",
    teaches:
      "নৌকার মুখের কোণ বদলাও — একদিকে সময়, অন্যদিকে drift: দুটো একসঙ্গে কমানো যায় না। ন্যূনতম সময়ের প্রিসেট (θ = 0°) আর সোজা পথের প্রিসেট (drift = 0) পাশাপাশি চালালেই CQ-এর ঘ অংশের যুক্তিটা চোখে পড়ে।",
    formula: "t = প্রস্থ/(vb·cosθ)",
    href: `${CH3}#c3-sim-river`,
    note: "অধ্যায় ৩ · নোট ৯-এর পাশে · মেম্বারশিপে খুলবে",
    art: "river",
  },
  {
    name: "লব্ধি — দুই ভেক্টরের যোগ চোখে দেখো",
    teaches:
      "দুটি ভেক্টর A আর B-এর মান আর মাঝের কোণ θ বদলাও — লব্ধি R আর তার দিক φ সামান্তরিক ও ত্রিভুজ, দুই ছবিতেই সঙ্গে সঙ্গে বদলায়। θ = 0° আর θ = 180°-তে R-এর সীমা (|A−B| থেকে A+B) নিজে যাচাই করা যায় — ভেক্টর যোগের সবচেয়ে চেনা বোর্ড-ফাঁদ এখানেই ধরা পড়ে।",
    formula: "R = √(A² + B² + 2AB·cosθ)",
    href: `${CH2}#c2-sim-resultant`,
    note: "অধ্যায় ২ · নোট ৩-এর পাশে · মেম্বারশিপে খুলবে",
    art: "resultant",
  },
  {
    name: "নদী-নৌকা — দুই বেগের ভেক্টর যোগ",
    teaches:
      "নৌকার বেগ, স্রোতের বেগ আর উজানে মুখের কোণ বদলাও — পার হওয়ার সময়, drift আর লব্ধি বেগের পথ তিনটেই লাইভ বদলায়। মুখ সোজা রাখলে সময় সবচেয়ে কম কিন্তু drift সবচেয়ে বেশি; মুখ ঘোরালে উল্টোটা — এই trade-off-টাই অধ্যায়ের স্বাক্ষর CQ।",
    formula: "t = প্রস্থ/(vb·cosθ)",
    href: `${CH2}#c2-sim-river`,
    note: "অধ্যায় ২ · নোট ৫-এর পাশে · মেম্বারশিপে খুলবে",
    art: "river",
  },
  {
    name: "বৃষ্টি-ছাতা — আপেক্ষিক বেগ যেদিকে, ছাতা সেদিকে",
    teaches:
      "বৃষ্টির বেগ আর হাঁটার বেগ বদলাও — আপেক্ষিক বৃষ্টি কোন দিক থেকে আসছে আর ছাতা কতটা হেলাতে হবে, ছবিতেই দেখা যায়। দাঁড়িয়ে থাকলে কোণ শূন্য, দৌড়ালে কোণ বাড়ে — tanθ = vm/vr সম্পর্কটা রিডআউটে মিলিয়ে নেওয়া যায়।",
    formula: "tanθ = vm/vr",
    href: `${CH2}#c2-sim-rain`,
    note: "অধ্যায় ২ · নোট ৬-এর পাশে · মেম্বারশিপে খুলবে",
    art: "rain",
  },
];

/* Roadmap — the real build order for the remaining 1st Paper chapters
   (names taken from chapters1stPaper so they can never drift), then
   Physics 2nd Paper. Order only: no dates, no promises beyond it. */
const roadmapNos = [4, 8, 10, 7, 6, 9, 1];
const roadmap = roadmapNos
  .map((no) => chapters1stPaper.find((c) => c.no === no))
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

/* The 4-step anatomy of every sim page (SciSim pattern), one line each. */
const howSteps = [
  {
    name: "অনুমান করো",
    text: "চালানোর আগে ফলটা আন্দাজ করো — ভুল হলেও সেই অনুমানটাই মনে থাকে।",
  },
  {
    name: "সিম চালাও",
    text: "একবারে একটা মান বদলাও আর রিডআউটে চোখ রাখো — কী বদলাল, কতটা বদলাল।",
  },
  {
    name: "সূত্রে মান বসিয়ে দেখো",
    text: "তোমার বসানো সংখ্যাই সূত্রে বসে হিসাব হয় — সিমের উত্তরের সঙ্গে মিলল কিনা দেখো।",
  },
  {
    name: "প্রশ্নে প্রয়োগ করো",
    text: "একই ধারণার বোর্ড প্রশ্নে নিজে চেষ্টা করো, তারপর উত্তর আর সমাধান মেলাও।",
  },
];

/* Three of Chapter 5's misconceptions, in the student's own voice —
   the full set lives on the chapter page at #misconceptions. */
const misconceptionTeasers = [
  {
    belief: "স্প্রিং দ্বিগুণ টানলে শক্তিও দ্বিগুণ জমে।",
    fix: "U = ½kx² — প্রসারণ দ্বিগুণ মানে শক্তি চার গুণ। স্প্রিং সিমে x = 10 cm থেকে 20 cm করে রিডআউটটা মেলাও।",
  },
  {
    belief: "ভারী বস্তু হালকা বস্তুর চেয়ে দ্রুত পড়ে।",
    fix: "পড়ন্ত বস্তুর বেগ v = √(2g(H−y)) — সূত্রে ভরই নেই। শক্তির সিমে m বদলেও বেগ একই থাকে।",
  },
  {
    belief: "বস্তু পড়তে পড়তে শক্তি খরচ হয়ে যায়।",
    fix: "শক্তি খরচ হয় না, রূপ বদলায় — PE যত কমে, KE ঠিক তত বাড়ে; মোট শক্তির বারটা পুরো পতনে একই থাকে।",
  },
];

const homeFaqs = [faqs[0], faqs[1], faqs[3], faqs[4]];

export default function Home() {
  return (
    <div>
      {/* 1 — HERO = THE SIM ITSELF (PhET pattern). Short descriptive
          headline, one line of sub-copy, then the compact two-spring
          sim with its prediction prompt, usable immediately. */}
      <section className="relative mx-auto max-w-6xl overflow-hidden px-4 pb-14 pt-10 sm:pt-14">
        {/* Pointer-reactive physics field behind the hero content —
            fingertouch / mouse cursor pushes the particles around.
            pointer-events: none; the sim below stays fully usable. */}
        <PhysicsBg />
        <div className="relative">
        <p className="lab-label">HSC 2027 · পদার্থবিজ্ঞান ১ম পত্র</p>
        <h1 className="mt-3 max-w-3xl text-3xl leading-tight sm:text-4xl">
          পদার্থবিজ্ঞান শেখো সিমুলেশন চালিয়ে
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-[#33506e]">
          নোটের ঠিক পাশে লাইভ সিমুলেশন — মান বদলাও, রিডআউট দেখো, সূত্রে
          মিলিয়ে নাও। নিচের দুই-স্প্রিং সিমটা এখনই চালানো যাচ্ছে।
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href={CH5} className="lab-btn">
            অধ্যায় ৫ খোলো
          </Link>
          <a href="#chapters" className="lab-btn-ghost">
            অধ্যায়ের তালিকা ↓
          </a>
        </div>
        <p className="mt-3 text-sm text-[#5b7a99]">
          অধ্যায় ৫ পুরোটা ফ্রি — প্রথমবার শুধু নাম, স্কুল আর মোবাইল
          নম্বর।
        </p>
        <div
          id="spring-sim"
          className="mt-10 grid max-w-4xl scroll-mt-24 gap-4"
        >
          <HomeHeroPredict />
          <TwoSpringSim />
        </div>
        </div>
      </section>

      {/* 1B — YOUR PROGRESS (renders only when this device has real
          Chapter 5 progress saved by the chapter's own tracker) */}
      <HomeProgress />

      {/* 2 — BROWSE BY CHAPTER (PhET browse + topo.science rows) */}
      <section
        id="chapters"
        className="border-y border-[#d9e6f5] bg-white"
      >
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14">
          <p className="lab-label">অধ্যায়</p>
          <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
            পদার্থবিজ্ঞান ১ম পত্র — অধ্যায় ধরে সাজানো
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-[#33506e]">
            তৈরি অধ্যায়গুলোর পাশে নোট, সিমুলেশন আর প্রশ্নের হিসাব দেওয়া
            আছে — লিংকে গিয়ে নিজে গুনে যাচাই করা যাবে।
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {chapters1stPaper.map((c) => (
              <div
                key={c.no}
                className="lab-card flex flex-col gap-2 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="lab-chip">অধ্যায় {bnDigits(c.no)}</span>
                  {c.status === "live" && (
                    <span className="lab-chip">পুরোটা ফ্রি · সম্পূর্ণ খোলা</span>
                  )}
                  {c.status === "premium" && (
                    <span className="lab-chip">প্রিভিউ খোলা</span>
                  )}
                  {c.status === "coming" && (
                    <span className="lab-chip lab-chip-muted">
                      শীঘ্রই আসছে
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold leading-snug">{c.name}</h3>
                {chapterContents[c.no] && (
                  <p className="leading-relaxed text-[#33506e]">
                    {chapterContents[c.no]}
                  </p>
                )}
                {c.href && (
                  <p className="mt-auto pt-1">
                    <Link
                      href={c.href}
                      className="font-semibold text-[#1d4ed8] underline underline-offset-4"
                    >
                      {c.status === "live"
                        ? "অধ্যায়টা খোলো →"
                        : "প্রিভিউ দেখো →"}
                    </Link>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2B — ALL BOOKS (the full HSC science shelf; only Physics 1st
          Paper is built, the rest honestly marked coming) */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="lab-label">বই</p>
        <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
          সব বই এক জায়গায়
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#33506e]">
          এখন তৈরি শুধু পদার্থবিজ্ঞান ১ম পত্র। বাকি বইগুলো ধাপে ধাপে
          আসবে — যেটা তৈরি হয়নি, সেটা পরিষ্কার করে লেখা আছে।
        </p>
        {/* Book index in the muktijuddho.org manner (founder, 2026-12-12):
            one connected hairline grid, flat cells, small subject eyebrow,
            large title, muted detail, status line pinned to the bottom,
            hover wash + underlined title. No covers, no shadows. */}
        <div className="book-index mt-8 grid sm:grid-cols-2 lg:grid-cols-3">
          {allBooks.map((b) => {
            const inner = (
              <>
                <p className="text-sm font-bold text-[#1d4ed8]">{b.subject}</p>
                <h3 className="book-index-title mt-1 text-xl font-bold leading-snug">
                  {b.name}
                </h3>
                <p className="mt-2 leading-relaxed text-[#33506e]">{b.detail}</p>
                <p className="mt-auto pt-4 text-sm text-[#5b7a99]">
                  {b.status === "live" ? (
                    <span className="font-semibold text-[#1d4ed8]">
                      তৈরি আছে — অধ্যায়গুলো দেখো ↓
                    </span>
                  ) : (
                    "শীঘ্রই আসছে"
                  )}
                </p>
              </>
            );
            return b.href ? (
              <a key={b.name} href={b.href} className="book-index-cell">
                {inner}
              </a>
            ) : (
              <div key={b.name} className="book-index-cell">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2C — ROADMAP: what comes next, in the planned build order.
          No dates — just the order the work will actually happen in. */}
      <section className="border-y border-[#d9e6f5] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="lab-label">রোডম্যাপ</p>
          <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
            এরপর যা আসছে
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-[#33506e]">
            বাকি অধ্যায়গুলো এই ক্রমে তৈরি হচ্ছে — এটা আমাদের কাজের
            পরিকল্পিত ক্রম, কোনো তারিখের প্রতিশ্রুতি নয়।
          </p>
          <ol className="mt-8 max-w-4xl border-t border-[#d9e6f5]">
            {roadmap.map((c, i) => (
              <li
                key={c.no}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-[#d9e6f5] py-3"
              >
                <span className="mono font-semibold text-[#2563eb]">
                  {bnDigits(i + 1)}
                </span>
                <span className="font-semibold">
                  অধ্যায় {bnDigits(c.no)} · {c.name}
                </span>
                {i === 0 && (
                  <span className="lab-chip">এরপরই আসছে</span>
                )}
              </li>
            ))}
            <li className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-[#d9e6f5] py-3">
              <span className="mono font-semibold text-[#2563eb]">
                {bnDigits(roadmap.length + 1)}
              </span>
              <span className="font-semibold">পদার্থবিজ্ঞান ২য় পত্র</span>
              <span className="text-sm text-[#5b7a99]">
                ১ম পত্রের সব অধ্যায় শেষ হলে
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* 3 — FEATURED SIMULATIONS (oPhysics pattern: choose by
          description, not just title) */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="lab-label">সিমুলেশন</p>
        <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
          তৈরি সিমুলেশনগুলো
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#33506e]">
          প্রতিটা সিম একটা ধারণা নিয়ে। কার্ডে লেখা আছে কী বদলাবে আর কী
          দেখবে — পড়ে বেছে নাও।
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredSims.map((s) => (
            <article
              key={s.href}
              className="lab-card flex flex-col overflow-hidden"
            >
              <div className="h-32 shrink-0 border-b border-[#d9e6f5] bg-[#eaf2fd] p-2">
                <SimArt kind={s.art} />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="font-bold leading-snug">{s.name}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#33506e]">
                  {s.teaches}
                </p>
                <p className="mono mt-3 text-sm font-semibold text-[#1d4ed8]">
                  {s.formula}
                </p>
                <p className="mt-1 text-sm text-[#5b7a99]">{s.note}</p>
                <p className="mt-3">
                  <Link
                    href={s.href}
                    className="font-semibold text-[#1d4ed8] underline underline-offset-4"
                  >
                    সিমুলেশনটি চালাও →
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6">
          <Link
            href="/simulations"
            className="font-semibold text-[#1d4ed8] underline underline-offset-4"
          >
            সিমুলেশন লাইব্রেরিতে সবগুলো দেখো →
          </Link>
        </p>
      </section>

      {/* 4 — HOW A SIM PAGE WORKS (SciSim anatomy, shown as steps) */}
      <section className="border-y border-[#d9e6f5] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="lab-label">কীভাবে কাজ করে</p>
          <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
            প্রতিটা সিম পেজে যা যা থাকে
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {howSteps.map((s, i) => (
              <div key={s.name} className="lab-card p-4 sm:p-5">
                <p className="mono text-xl font-semibold text-[#2563eb]">
                  {bnDigits(i + 1)}
                </p>
                <h3 className="mt-2 font-bold">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#33506e]">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — TRY A REAL QUESTION (the question layer, on the page) */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="lab-label">প্রশ্ন ব্যাংক থেকে</p>
        <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
          একটা আসল বোর্ড প্রশ্ন — নিজে চেষ্টা করো
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#33506e]">
          অধ্যায় ৫-এর ব্যাংকে ৩৯১টি প্রশ্ন আছে — বোর্ড CQ, MCQ আর গাণিতিক
          সমস্যা, প্রতিটার সঙ্গে নিজের ভাষায় সমাধান। এটা তারই একটা:
        </p>
        <div className="mt-8 max-w-4xl">
          <HomeMcqTry />
        </div>
      </section>

      {/* 6 — MISCONCEPTION TEASER (student's voice, SciSim style) */}
      <section className="border-y border-[#d9e6f5] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="lab-label">ভুল ধারণা</p>
          <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
            যে ভুলগুলো প্রায় সবাই করে
          </h2>
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {misconceptionTeasers.map((m) => (
              <div key={m.belief} className="lab-card p-4 sm:p-5">
                <p className="font-semibold leading-relaxed">
                  “{m.belief}”
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#33506e]">
                  <span className="font-bold text-[#1d4ed8]">আসলে → </span>
                  {m.fix}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6">
            <Link
              href={`${CH5}#misconceptions`}
              className="font-semibold text-[#1d4ed8] underline underline-offset-4"
            >
              অধ্যায় ৫-এর সব ভুল ধারণা দেখো →
            </Link>
          </p>
        </div>
      </section>

      {/* 7a — EXAM FEARS, as student questions with the answer beside
          each (founder's brief: fears stay on home; studied style:
          question-led, compact). */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="lab-label">পরীক্ষার হল</p>
        <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
          পরীক্ষার হলে যেখানে আটকাও
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#33506e]">
          প্রতিটা সমস্যার পাশে এই সাইটে তার উত্তরটা কোথায় আছে, সেটাও
          দেওয়া হলো।
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {fears.map((f, i) => (
            <div key={f} className="lab-card p-4 sm:p-5">
              <p className="font-semibold leading-relaxed">{f}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#33506e]">
                {fearAnswers[i].answer}{" "}
                <Link
                  href={fearAnswers[i].href}
                  className="font-semibold whitespace-nowrap text-[#1d4ed8] underline underline-offset-4"
                >
                  {fearAnswers[i].link} →
                </Link>
              </p>
            </div>
          ))}
          {moreFears.map((f) => (
            <div key={f.fear} className="lab-card p-4 sm:p-5">
              <p className="font-semibold leading-relaxed">{f.fear}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#33506e]">
                {f.answer}{" "}
                <Link
                  href={f.href}
                  className="font-semibold whitespace-nowrap text-[#1d4ed8] underline underline-offset-4"
                >
                  {f.link} →
                </Link>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7b — THE ONE PRICING ELEMENT on home. All membership selling
          lives on /membership; home carries only this compact band. */}
      <section className="border-y border-[#d9e6f5] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-3 px-4 py-8">
          <span className="mono text-lg text-[#5b7a99] line-through">
            ৳১,২০০
          </span>
          <span className="mono text-4xl font-semibold text-[#102a43]">
            ৳১৯৯
          </span>
          <span className="font-semibold">
            স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর জুড়ে এই অফার
          </span>
          <Link href="/membership" className="lab-btn">
            প্রাইসিং
          </Link>
        </div>
      </section>

      {/* 7c — FAQ (short) */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="lab-label">জিজ্ঞাসা</p>
        <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">
          সাধারণ জিজ্ঞাসা
        </h2>
        <div className="mt-8 grid max-w-4xl gap-3">
          {homeFaqs.map((f) => (
            <div key={f.q} className="lab-card p-4 sm:p-5">
              <h3 className="font-bold leading-snug">{f.q}</h3>
              <p className="mt-1.5 leading-relaxed text-[#33506e]">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link
            href="/faq"
            className="font-semibold text-[#1d4ed8] underline underline-offset-4"
          >
            সব প্রশ্ন দেখো →
          </Link>
        </p>
      </section>

      {/* 7d — FINAL CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-lg bg-[#2563eb] px-5 py-10 text-white sm:px-8">
          <h2 className="max-w-2xl text-2xl leading-snug sm:text-3xl">
            প্রথম সিমটা চালাতে লগইন লাগে না
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/85">
            অধ্যায় ৫ পুরোটাই ফ্রি — নোট, পাঁচটি সিমুলেশন আর ৩৯১টি
            প্রশ্নের ব্যাংকসহ। চালিয়ে দেখো, তারপর সিদ্ধান্ত নাও।
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href={CH5}
              className="inline-flex items-center rounded-md bg-white px-6 py-3 font-bold text-[#1d4ed8] hover:bg-[#eaf2fd]"
            >
              অধ্যায় ৫ খোলো
            </Link>
            <p className="text-white/85">
              প্রশ্ন থাকলে WhatsApp:{" "}
              <a
                href="https://wa.me/8801616200174"
                className="mono font-semibold text-white underline underline-offset-4"
                dir="ltr"
              >
                01616200174
              </a>
              {" · "}
              <a
                href="https://www.facebook.com/KineticsEducationBD"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21.9v-7.2h2.42l.36-2.8H13.5V10.1c0-.81.23-1.36 1.39-1.36h1.49V6.23c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7v2.08H8.2v2.8h2.42v7.2a10 10 0 0 0 2.88 0Z" />
                </svg>
                Facebook পেজ
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
