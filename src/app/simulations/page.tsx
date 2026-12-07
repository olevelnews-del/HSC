import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";
import { LockMark } from "@/components/LockedContent";
import { chapters1stPaper, bnDigits } from "@/lib/chapters";

export const metadata: Metadata = { title: "সিমুলেশন লাইব্রেরি — Kinetics" };

const CH5 = "/physics/work-power-energy";
const CH3 = "/physics/dynamics";
const CH2 = "/physics/vector";

/* Chapter 2's real simulations — anchors on the (premium) chapter page. */
const chapter2Sims = [
  {
    name: "লব্ধি — দুই ভেক্টরের যোগ চোখে দেখো",
    teaches:
      "দুটি ভেক্টর A আর B-এর মান আর মাঝের কোণ θ বদলাও — লব্ধি R আর তার দিক φ সামান্তরিক ও ত্রিভুজ, দুই ছবিতেই সঙ্গে সঙ্গে বদলায়। θ = 0° আর θ = 180°-তে R-এর সীমা (|A−B| থেকে A+B) নিজে যাচাই করা যায় — ভেক্টর যোগের সবচেয়ে চেনা বোর্ড-ফাঁদ এখানেই ধরা পড়ে।",
    formula: "R = √(A² + B² + 2AB·cosθ)",
    href: `${CH2}#c2-sim-resultant`,
    note: "নোট ৩-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "নদী-নৌকা — দুই বেগের ভেক্টর যোগ",
    teaches:
      "নৌকার বেগ, স্রোতের বেগ আর উজানে মুখের কোণ বদলাও — পার হওয়ার সময়, drift আর লব্ধি বেগের পথ তিনটেই লাইভ বদলায়। মুখ সোজা রাখলে সময় সবচেয়ে কম কিন্তু drift সবচেয়ে বেশি; মুখ ঘোরালে উল্টোটা — এই trade-off-টাই অধ্যায়ের স্বাক্ষর CQ।",
    formula: "t = প্রস্থ/(vb·cosθ)",
    href: `${CH2}#c2-sim-river`,
    note: "নোট ৫-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "বৃষ্টি-ছাতা — আপেক্ষিক বেগ যেদিকে, ছাতা সেদিকে",
    teaches:
      "বৃষ্টির বেগ আর হাঁটার বেগ বদলাও — আপেক্ষিক বৃষ্টি কোন দিক থেকে আসছে আর ছাতা কতটা হেলাতে হবে, ছবিতেই দেখা যায়। দাঁড়িয়ে থাকলে কোণ শূন্য, দৌড়ালে কোণ বাড়ে — tanθ = vm/vr সম্পর্কটা রিডআউটে মিলিয়ে নেওয়া যায়।",
    formula: "tanθ = vm/vr",
    href: `${CH2}#c2-sim-rain`,
    note: "নোট ৬-এর পাশে · মেম্বারশিপে খুলবে",
  },
];

/* Chapter 3's real simulations — anchors on the (premium) chapter page.
   The page's intro + first note are a free preview; the sims sit in the
   locked part, so these entries say so honestly. */
const chapter3Sims = [
  {
    name: "v–t লেখ ↔ গতি — ক্ষেত্রফলই সরণ",
    teaches:
      "আদি বেগ u আর ত্বরণ a বদলাও — নিচে বস্তুটা চলতে থাকে, ওপরে v–t লেখটা নিজে নিজে আঁকা হয়, আর ছায়া-করা ক্ষেত্রফলটা ঠিক সরণের সমান থাকে। ব্রেকের প্রিসেটে (a ঋণাত্মক) বস্তু থেমে গেলে লেখটা কী করে, সেটাও দেখা যায় — লেখ-ভিত্তিক MCQ-র মূল ধারণা এটাই।",
    formula: "ক্ষেত্রফল = (u + v)/2 × t = s",
    href: `${CH3}#c3-sim-graph`,
    note: "নোট ৪-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "প্রাসের গতি — কোণ বদলালে পাল্লা বদলায়",
    teaches:
      "কোণ আর বেগ বদলে বল ছোঁড়ো — পাল্লা, সর্বোচ্চ উচ্চতা আর বিচরণকাল লাইভ বদলায়। পাশের ফুটবল CQ-তে স্লাইডার বদলালেই উদ্দীপকের সংখ্যা আর গ/ঘ-এর উত্তরও বদলে যায়; 45°-তে পাল্লা কেন সর্বোচ্চ, সেটা 30°/60°-র জোড়া কোণ দিয়ে যাচাই করা যায়।",
    formula: "R = u² · sin2θ / g",
    href: `${CH3}#c3-sim-projectile`,
    note: "নোট ৬-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "নদী-নৌকা — সময় বনাম পথের লড়াই",
    teaches:
      "নৌকার মুখের কোণ বদলাও — একদিকে সময়, অন্যদিকে drift: দুটো একসঙ্গে কমানো যায় না। ন্যূনতম সময়ের প্রিসেট (θ = 0°) আর সোজা পথের প্রিসেট (drift = 0) পাশাপাশি চালালেই CQ-এর ঘ অংশের যুক্তিটা চোখে পড়ে।",
    formula: "t = প্রস্থ/(vb·cosθ)",
    href: `${CH3}#c3-sim-river`,
    note: "নোট ৯-এর পাশে · মেম্বারশিপে খুলবে",
  },
];

/* Chapter 5's real simulations — each entry lands on the sim's own anchor
   on the chapter page (ids live in SimShell in components/chapter5.tsx). */
const chapter5Sims = [
  {
    name: "কোণে টানা ব্লক — কাজ কত হবে?",
    teaches:
      "বল, কোণ, সরণ আর ঘর্ষণ বদলে দেখো টানা ব্লকের ওপর প্রতিটি বল কত কাজ করে, আর নিট কাজ থেকে শেষ বেগ কীভাবে বের হয়। পাশের ‘গুলি ও তক্তা’ মোডে বেগ বদলালে ভেদ করা তক্তার সংখ্যা KE ∝ v² হারে বদলায়। বইয়ের উদাহরণ ৫.৬ আর ব্যাংকের তক্তা-ভেদের প্রশ্নগুলো এই সিমের প্রিসেটেই বসানো আছে।",
    formula: "W = F · s · cosθ",
    href: `${CH5}#sim-work`,
    note: "নোট ১–২-এর পাশে",
  },
  {
    name: "স্প্রিং টানলে কত শক্তি জমে?",
    teaches:
      "স্প্রিং ধ্রুবক k আর প্রসারণ x বদলাও — টান বল, সঞ্চিত শক্তি, ছেড়ে দিলে বেগ আর দোলনকাল সঙ্গে সঙ্গে বদলায়। x দ্বিগুণ করলে শক্তি কেন চার গুণ হয়, সেটা রিডআউটেই ধরা পড়ে — বোর্ডের সবচেয়ে চেনা স্প্রিং-ফাঁদ। প্রিসেটে বোর্ড MCQ আর বইয়ের উদাহরণ ৫.৯-এর মান বসানো আছে।",
    formula: "U = ½ k x²",
    href: `${CH5}#sim-spring`,
    note: "নোট ৪-এর পাশে",
  },
  {
    name: "পড়ন্ত বস্তু — শক্তি রূপ বদলায়, হারায় না",
    teaches:
      "ছাদ থেকে বস্তু ছেড়ে দাও, তারপর যেকোনো উচ্চতায় থামিয়ে বিভব আর গতিশক্তির বার দুটো দেখো — মোট বার কখনো বদলায় না। KE কখন PE-এর ঠিক n গুণ হয়, সেই উচ্চতাটা লাল রেখা দিয়ে চিহ্নিত; আদি বেগ v₀ দিলে হিসাবটা কীভাবে বদলায় তাও দেখা যায়। CQ ৩-এর উদ্দীপকটাই এই সিম।",
    formula: "E = mgh + ½mv² = ধ্রুব",
    href: `${CH5}#sim-energy`,
    note: "নোট ৫-এর পাশে",
  },
  {
    name: "দোলনে শক্তি রূপ বদলায় — যোগফল বদলায় না",
    teaches:
      "স্প্রিংয়ে ঝোলানো ভর দুলতে থাকে — বিভব আর গতিশক্তির বার দুটো পালাক্রমে ভরে আর খালি হয়, যোগফল সবসময় E = ½kA²। k, m আর বিস্তার A বদলে দেখো কোনটা মোট শক্তি বদলায় আর কোনটা শুধু দোলনের গতি বদলায়।",
    formula: "E = ½kA²",
    href: `${CH5}#sim-shm`,
    note: "নোট ৫-এর পাশে",
  },
  {
    name: "ক্ষমতা — একই কাজ, কম সময়ে মানে বেশি ক্ষমতা",
    teaches:
      "পাম্প মোডে ভর, উচ্চতা, সময় আর দক্ষতা বদলে ক্ষমতা বের করো; উল্টো হিসাবে মোটরের ক্ষমতা থেকে তোলা যায় এমন ভর বের হয়। ক্রেন মোডে ধ্রুব বেগে বোঝা উঠলে P = F·v সরাসরি মিলিয়ে দেখা যায়। ব্যাংকের পাম্প-প্রশ্নগুলোর প্রিসেট দেওয়া আছে।",
    formula: "P = W / t",
    href: `${CH5}#sim-power`,
    note: "নোট ৭-এর পাশে",
  },
];

/* The two home-page demo sims. They belong to the HOME DEMO, not to any
   chapter — listing the projectile under অধ্যায় ৩ made it look as if that
   chapter were open too. Only Chapter 5 is an open chapter. */
const homeDemoSims = [
  {
    no: "ক",
    name: "প্রাসের গতি — কোণ বদলালে পাল্লা বদলায়",
    teaches:
      "বল ছুড়ে দাও — কোণ আর বেগ বদলালেই পাল্লা, সর্বোচ্চ উচ্চতা আর বিচরণকাল সঙ্গে সঙ্গে বদলায়। অধ্যায় ৩-এর নোটের পাশে ফুটবল CQ-সহ বসানো আছে।",
    formula: "R = u² · sin2θ / g",
    href: "/physics/dynamics#c3-sim-projectile",
    note: "অধ্যায় ৩-এর নোটের পাশে",
  },
  {
    no: "খ",
    name: "দুটো স্প্রিং — জুড়লে প্রসারণ কত?",
    teaches:
      "দুটো স্প্রিং একটার নিচে আরেকটা (series) বা পাশাপাশি (parallel) জুড়ে ভর ঝোলাও — কোন জোড়ায় প্রসারণ বেড়ে যায়, কোনটায় বল ভাগ হয়ে যায়, সূত্র আর মান-বসানো হিসাবসহ লাইভ দেখা যায়। বোর্ডের স্প্রিং-জোড়া অঙ্কগুলো এই সিমের ধরনেই আসে।",
    formula: "series: 1/k = 1/k₁ + 1/k₂ · parallel: k = k₁ + k₂",
    href: "/#spring-sim",
    note: "হোম পেজের লাইভ সিমুলেশন অংশে",
  },
];

export default function SimulationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="সিমুলেশন লাইব্রেরি"
        title="সিমুলেশন লাইব্রেরি — অধ্যায় ধরে সাজানো"
        sub="ছাত্ররা যেভাবে পড়ে — অধ্যায় ধরে। অধ্যায় ৫ পূর্ণাঙ্গ খোলা আছে — সেখান থেকে সরাসরি সেই অধ্যায়ের সিমুলেশনগুলোতে পৌঁছে যাবে। অধ্যায় ২ (ভেক্টর) ও অধ্যায় ৩ (গতিবিদ্যা) তৈরি — সেগুলোর সিমুলেশন প্রিমিয়াম অংশে, মেম্বারশিপে খুলবে। বাকি অধ্যায়গুলো পর্যায়ক্রমে আসছে। আর হোম পেজে দুটি ডেমো সিমুলেশন লাইভ আছে — আলাদা করে নিচে দেওয়া হলো।"
      />
      <p className="annot mt-6 text-lg">
        অধ্যায় ৫-এর পাঁচটে সিমুলেশনই এখন লাইভ — যেকোনো একটায় ক্লিক করলেই ঠিক
        সেই সিমুলেশনের কাছে পৌঁছে যাবে →
      </p>

      {/* Home demo sims — NOT part of any chapter */}
      <div className="mt-8 max-w-4xl border-t-2 border-ink">
        <div className="border-b border-line py-5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="mono shrink-0 text-sm text-navy/50">ডেমো</span>
            <h3 className="flex-1 font-display text-lg">হোম ডেমো</h3>
            <span className="shrink-0 text-sm font-medium text-navy/65">
              হোম পেজে লাইভ
            </span>
          </div>
          <div className="mt-3 border-t border-line">
            {homeDemoSims.map((s) => (
              <div
                key={s.href}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4 pl-4 sm:pl-8"
              >
                <span className="mono shrink-0 text-sm text-navy/50">
                  {s.no}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold">{s.name}</h4>
                  <p className="mt-0.5 text-sm leading-relaxed text-navy/70">
                    {s.teaches}{" "}
                    <span className="text-navy/50">({s.note})</span>
                  </p>
                  <p className="mono mt-1 text-sm text-mustard-deep">
                    {s.formula}
                  </p>
                </div>
                <Link
                  href={s.href}
                  className="shrink-0 font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                >
                  সিমুলেশনটি চালাও →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contents-style index, organised by chapter */}
      <div className="mt-8 max-w-4xl border-t-2 border-ink">
        {chapters1stPaper.map((c) => (
          <div key={c.no} className="border-b border-line py-5">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="mono shrink-0 text-sm text-navy/50">
                অধ্যায় {bnDigits(c.no)}
              </span>
              <h3 className="flex-1 font-display text-lg">{c.name}</h3>
              {c.status === "live" ? (
                <Link
                  href={c.href!}
                  className="shrink-0 font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                >
                  পুরো অধ্যায়টি পড়ো →
                </Link>
              ) : c.status === "premium" ? (
                <span className="flex shrink-0 items-center gap-2">
                  <LockMark className="h-4 w-4 text-redpen" />
                  <Link
                    href={c.href!}
                    className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                  >
                    প্রিভিউ দেখো →
                  </Link>
                </span>
              ) : (
                <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-navy/65">
                  <LockMark className="h-4 w-4 text-redpen" />
                  শীঘ্রই আসছে · মেম্বারশিপে খুলবে
                </span>
              )}
            </div>

            {c.no === 2 && (
              <div className="mt-3 border-t border-line">
                {chapter2Sims.map((s, i) => (
                  <div
                    key={s.href}
                    className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4 pl-4 sm:pl-8"
                  >
                    <span className="mono shrink-0 text-sm text-navy/50">
                      ২.{bnDigits(i + 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold">{s.name}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-navy/70">
                        {s.teaches}{" "}
                        <span className="text-navy/50">({s.note})</span>
                      </p>
                      <p className="mono mt-1 text-sm text-mustard-deep">
                        {s.formula}
                      </p>
                    </div>
                    <Link
                      href={s.href}
                      className="shrink-0 font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                    >
                      সিমুলেশনটি চালাও →
                    </Link>
                  </div>
                ))}
              </div>
            )}

            {c.no === 3 && (
              <div className="mt-3 border-t border-line">
                {chapter3Sims.map((s, i) => (
                  <div
                    key={s.href}
                    className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4 pl-4 sm:pl-8"
                  >
                    <span className="mono shrink-0 text-sm text-navy/50">
                      ৩.{bnDigits(i + 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold">{s.name}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-navy/70">
                        {s.teaches}{" "}
                        <span className="text-navy/50">({s.note})</span>
                      </p>
                      <p className="mono mt-1 text-sm text-mustard-deep">
                        {s.formula}
                      </p>
                    </div>
                    <Link
                      href={s.href}
                      className="shrink-0 font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                    >
                      সিমুলেশনটি চালাও →
                    </Link>
                  </div>
                ))}
              </div>
            )}

            {c.no === 5 && (
              <div className="mt-3 border-t border-line">
                {chapter5Sims.map((s, i) => (
                  <div
                    key={s.href}
                    className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4 pl-4 sm:pl-8"
                  >
                    <span className="mono shrink-0 text-sm text-navy/50">
                      ৫.{bnDigits(i + 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold">{s.name}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-navy/70">
                        {s.teaches}{" "}
                        <span className="text-navy/50">({s.note})</span>
                      </p>
                      <p className="mono mt-1 text-sm text-mustard-deep">
                        {s.formula}
                      </p>
                    </div>
                    <Link
                      href={s.href}
                      className="shrink-0 font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                    >
                      সিমুলেশনটি চালাও →
                    </Link>
                  </div>
                ))}
              </div>
            )}

          </div>
        ))}
      </div>

      <p className="mt-10 max-w-3xl leading-relaxed text-navy/75">
        নতুন অধ্যায়গুলো তৈরি হলে সেগুলোর নোট, সিমুলেশন আর প্রশ্ন ব্যাংক
        মেম্বারশিপে খুলবে — অধ্যায় ৫ (পুরোটা ফ্রি) সবসময় সবার জন্য খোলা থাকবে।
        মেম্বারশিপের বিস্তারিত{" "}
        <Link
          href="/membership"
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          এখানে দেখো
        </Link>
        ।
      </p>
      <p className="mt-10 max-w-3xl leading-relaxed text-navy/75">
        অধ্যায় ৫-এর সব প্রশ্ন একসঙ্গে অনুশীলন করতে চাইলে{" "}
        <Link
          href={`${CH5}/questions`}
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          প্রশ্ন ব্যাংক — বোর্ড CQ, MCQ ও গাণিতিক সমস্যা
        </Link>{" "}
        দেখো — প্রতিটি প্রশ্নের সঙ্গে সংশ্লিষ্ট সিমুলেশন/নোটের লিংক দেওয়া
        আছে।
      </p>
      <p className="mt-4 max-w-3xl leading-relaxed text-navy/75">
        সিমুলেশনগুলো নোটের পাশাপাশি বসানো — পড়তে পড়তেই নিজে বদলে দেখা যায়।
        অধ্যায় ৫ দিয়ে শুরু করো:{" "}
        <Link
          href={CH5}
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          কাজ, শক্তি ও ক্ষমতা — পূর্ণাঙ্গ অধ্যায়
        </Link>
        ।
      </p>
    </section>
  );
}
