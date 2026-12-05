import type { Metadata } from "next";
import Link from "next/link";
import SpringOscillator from "@/components/SpringOscillator";
import LivePanel from "@/components/LivePanel";
import { chapters1stPaper, chapter5Contents, bnDigits } from "@/lib/chapters";
import {
  NotePanel,
  FormulaLab,
  Mark,
  Tip,
  Warn,
  WorkSim,
  SpringSim,
  EnergySim,
  PowerSim,
  CqPractice,
  CqTimePlan,
  SanityCheck,
  McqQuiz,
  QuestionJump,
} from "@/components/chapter5";

export const metadata: Metadata = {
  title: "কাজ, শক্তি ও ক্ষমতা — পূর্ণাঙ্গ ডেমো অধ্যায় — Kinetics",
  description:
    "HSC পদার্থবিজ্ঞান ১ম পত্র, অধ্যায় ৫: হাতে-লেখা ধাঁচের সহজ নোট, প্রতিটি সূত্রের Formula Lab, পাশাপাশি লাইভ simulation, CQ অনুশীলন ও MCQ কুইজ।",
};

const toc = [
  { href: "#s1", label: "১ · কাজ (Work)" },
  { href: "#s2", label: "২ · নিট কাজ ও কাজ-শক্তি উপপাদ্য" },
  { href: "#s3", label: "৩ · গতিশক্তি (Kinetic Energy)" },
  { href: "#s4", label: "৪ · স্প্রিং (Spring)" },
  { href: "#s5", label: "৫ · বিভব শক্তি ও নিত্যতা" },
  { href: "#s6", label: "৬ · হেলানো তল" },
  { href: "#s7", label: "৭ · ক্ষমতা ও দক্ষতা" },
  { href: "#s8", label: "৮ · সংরক্ষণশীল বল + বাকিরা" },
  { href: "#cq", label: "CQ অনুশীলন" },
  { href: "#cq-time-plan", label: "পরীক্ষার হলের সময়-পরিকল্পনা" },
  { href: "#sanity-check", label: "উত্তর যাচাই (Sanity Check)" },
  { href: "#mcq", label: "MCQ কুইক-চেক" },
  {
    href: "/physics/work-power-energy/questions",
    label: "প্রশ্ন ব্যাংক — অধ্যায়ের সব প্রশ্ন",
  },
];

function SectionGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">{children}</div>
  );
}

export default function WorkPowerEnergyPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      {/* Header */}
      <p className="flex flex-wrap items-baseline gap-x-3 text-sm font-semibold text-mustard-deep">
        <span>পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ৫</span>
        <span className="mono text-navy/60">পৃষ্ঠা ৩৩৭–৪০৮</span>
        <span className="mono text-navy/60">প্রতিটি CQ = ১০ নম্বর</span>
      </p>
      <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">
        কাজ, শক্তি ও ক্ষমতা{" "}
        <span className="text-navy/50">(Work, Energy &amp; Power)</span>
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-navy/80">
        এই অধ্যায়টা আমরা সাজিয়েছি <b>বোর্ড প্রশ্নের প্যাটার্ন ধরে</b> — কোন অংশ থেকে
        প্রশ্ন আসে, সেটুকুই সহজ ভাষায় নোটে, প্রতিটি সূত্র আলাদা করে ভেঙে, আর পাশেই
        সিমুলেশন যাতে নিজে সংখ্যা বদলে যাচাই করতে পারো। নোটগুলো পরস্পর যুক্ত — একটা
        শেষ করলেই পরেরটা সহজ লাগবে।
      </p>
      <p className="annot mt-4 text-lg">
        নোট ৭-এর পাম্পের হিসাবটা বোর্ডে বারবার এসেছে →
      </p>
      <div className="mt-6 border border-line bg-white px-5 py-4">
        <p className="text-sm font-semibold text-mustard-deep">
          এই অধ্যায়ে পড়ার ধারাবাহিকতা
        </p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-semibold">
          <span>বেসিক নোট</span>
          <span className="text-redpen">→</span>
          <span>Formula Lab</span>
          <span className="text-redpen">→</span>
          <span>সিমুলেশন</span>
          <span className="text-redpen">→</span>
          <span>CQ অনুশীলন</span>
          <span className="text-redpen">→</span>
          <span>MCQ যাচাই</span>
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-navy/70">
          প্রতিটি অংশেই এই ক্রম — আগে ধারণা, তারপর সূত্র ভেঙে বোঝা, নিজে
          বদলে দেখা, শেষে প্রশ্নে যাচাই।
        </p>
      </div>
      {/* Chapter menu + live panel */}
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-12">
        <nav className="border border-line bg-white px-5 py-4 lg:col-span-7">
          <p className="font-display text-lg">পদার্থবিজ্ঞান ১ম পত্র — অধ্যায়সমূহ</p>
          <p className="mt-1 text-sm leading-relaxed text-navy/70">
            অধ্যায়গুলো একে একে একই ধাঁচে আসছে — নোট, পাশে সিমুলেশন, CQ ও MCQ।
            আপাতত অধ্যায় ৫-ই পূর্ণাঙ্গ লাইভ।
          </p>
          <div className="mt-2">
            {chapters1stPaper.map((c) =>
              c.status === "live" ? (
                <div
                  key={c.no}
                  className="border-b border-line border-l-4 border-l-mustard py-2.5 pl-3"
                >
                  <p className="flex flex-wrap items-baseline gap-x-3 text-sm">
                    <span className="mono text-navy/50">
                      অধ্যায় {bnDigits(c.no)}
                    </span>
                    <span className="font-bold">{c.name}</span>
                    <span className="font-semibold text-redpen">
                      ← এই অধ্যায়ে আছো
                    </span>
                  </p>
                  <p className="mt-0.5 pl-1 text-sm text-navy/65">
                    {chapter5Contents}
                  </p>
                </div>
              ) : (
                <div
                  key={c.no}
                  className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 text-sm"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="mono text-navy/50">
                      অধ্যায় {bnDigits(c.no)}
                    </span>
                    <span className="font-medium">{c.name}</span>
                  </span>
                  <span className="shrink-0 font-medium text-navy/55">
                    শীঘ্রই আসছে
                  </span>
                </div>
              ),
            )}
          </div>
        </nav>
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <LivePanel />
        </div>
      </div>

      <nav className="mt-6 border border-line bg-white px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <p className="font-display text-lg">সূচিপত্র</p>
          <SpringOscillator />
        </div>
        <div className="mt-2 grid sm:grid-cols-2 sm:gap-x-8">
          {toc.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm font-medium hover:text-mustard-deep"
            >
              <span>{t.label}</span>
              <span className="text-navy/40">→</span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="mt-10 space-y-12">
        {/* ---------------- S1 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s1"
            step="নোট ১ · কাজ (WORK)"
            title="বল দিলেই কাজ হয় না — সরণ লাগবে!"
            next={{ href: "#s2", label: "নিট কাজ ও উপপাদ্য" }}
            related={{ href: "#s7", label: "কাজ জানলে ক্ষমতা সহজ হবে" }}
          >
            <p>
              দেয়ালে যত জোরেই ধাক্কা দাও, দেয়াল না সরলে পদার্থবিজ্ঞানে তোমার কাজ{" "}
              <Mark>শূন্য</Mark>। কাজ হতে হলে বলের দিকে বস্তুর সরণ হতেই হবে।
            </p>
            <p>
              বল সরণের দিকে না হলে? বলের শুধু <Mark>সরণের দিকের উপাংশটুকুই</Mark>{" "}
              কাজ করে। ট্রলি টানার ছবিটা মনে করো — দড়ি কোণে টানলে F-এর F·cosθ
              অংশটা ট্রলিকে এগিয়ে নেয়, F·sinθ অংশটা শুধু ট্রলিকে হালকা করে।
            </p>
            <p>চিহ্নের খেলা (MCQ-তে সবচেয়ে বেশি আসে):</p>
            <p>
              · θ &lt; 90° → কাজ <b>ধনাত্মক</b> (বল সাহায্য করছে)
              <br />· θ = 90° → কাজ <b>শূন্য</b> (যেমন বৃত্তপথে কেন্দ্রমুখী বল, মাথায়
              বোঝা নিয়ে হাঁটা)
              <br />· θ &gt; 90° → কাজ <b>ঋণাত্মক</b> (ব্রেকের ঘর্ষণ, ওপরে উঠতে
              অভিকর্ষ)
            </p>
            <p>
              <b>একক ও মাত্রা</b> — MCQ-তে আলাদা করে আসে: কাজের মাত্রা [W] =
              ML²T⁻², ক্ষমতার [P] = ML²T⁻³, স্প্রিং ধ্রুবকের [k] = MT⁻²। CGS
              পদ্ধতিতে কাজের একক erg (1 J = 10⁷ erg)। অভিকর্ষীয় এককে বল মাপা
              হয় kg-wt-এ: <Mark>1 kg-wt = 9.8 N</Mark>, আর কাজের অভিকর্ষীয়
              একক kg·m। কোনটি শক্তির একক <i>নয়</i> — এমন প্রশ্নে মনে রাখো:
              N·m, W·s, kW-h, eV সবই শক্তির একক, কিন্তু kg·m·s⁻¹ নয় (ওটা
              ভরবেগের একক)।
            </p>
            <Tip>
              ভেক্টরে বল ও সরণ দিলে W = F⃗·s⃗ — î·î = 1, কিন্তু î·ĵ = 0। লম্ব উপাংশগুলো
              নিজে নিজেই বাদ পড়ে যায়। দুই বিন্দুর অবস্থান দিলে আগে সরণ বের করো:
              s⃗ = r⃗₂ − r⃗₁। উল্টো প্রশ্নও আসে — cosθ = (F⃗·s⃗)/(Fs) ধরে কোণ বের
              করা।
            </Tip>
            <Tip>
              সুতায় ঝুলিয়ে বা লিফটে ত্বরণ দিয়ে তুললে টান বদলে যায়: ওপরে
              উঠতে T = m(g + a), নামতে T = m(g − a)। টানের কাজ = T × সরণ —
              নামার সময় সরণ টানের বিপরীতে, তাই টানের কাজ ঋণাত্মক।
            </Tip>
            <Warn>
              θ সবসময় বল ও সরণের <b>মধ্যের</b> কোণ — অনুভূমিকের সঙ্গে কোণ নয়।
              উদ্দীপকের ছবিটা ভালো করে দেখে নাও।
            </Warn>
          </NotePanel>
          <div className="space-y-5">
            <FormulaLab
              id="lab-work"
              formula="W = F · s · cosθ"
              rows={[
                {
                  sym: "W",
                  meaning:
                    "কৃতকাজ (Work), একক Joule (J) — স্কেলার রাশি, কিন্তু চিহ্ন থাকতে পারে",
                  effect: "চিহ্নই বলে দেয় শক্তি বাড়ল না কমল।",
                },
                {
                  sym: "F",
                  meaning: "প্রযুক্ত বল (Force), একক Newton (N)",
                  effect: "F দ্বিগুণ → W দ্বিগুণ।",
                },
                {
                  sym: "s",
                  meaning: "সরণ (Displacement), একক metre (m)",
                  effect: "s = 0 হলেই W = 0, F যত বড়ই হোক।",
                },
                {
                  sym: "cosθ",
                  meaning: "বল ও সরণের মধ্যবর্তী কোণের cosine",
                  effect:
                    "θ বাড়লে cosθ কমে; 90°-তে 0, 180°-তে −1 (সবচেয়ে ঋণাত্মক)।",
                },
              ]}
            />
            <WorkSim />
          </div>
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ৬৭টি প্রশ্ন — কোণের চিহ্নের খেলা (৮টি MCQ), ডট প্রোডাক্ট (৮টি MCQ) আর একক-মাত্রার প্রশ্ন (১২টি MCQ) এখান থেকেই আসে।"
          links={[
            { href: "/physics/work-power-energy/questions#bank-mcq-board", label: "বোর্ড MCQ →" },
            { href: "/physics/work-power-energy/questions#bank-ka", label: "জ্ঞানমূলক ভান্ডার →" },
            { href: "/physics/work-power-energy/questions#bank-kha", label: "অনুধাবনমূলক ভান্ডার →" },
          ]}
        />

        {/* ---------------- S2 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s2"
            step="নোট ২ · নিট কাজ ও কাজ-শক্তি উপপাদ্য"
            title="সব বলের কাজ যোগ করো — পেয়ে যাবে গতির পরিবর্তন"
            prev={{ href: "#s1", label: "কাজ (Work)" }}
            next={{ href: "#s3", label: "গতিশক্তি" }}
            related={{
              href: "#s8",
              label: "ঘর্ষণ কেন অসংরক্ষণশীল, সেটা নোট ৮-এ",
            }}
          >
            <p>
              বাস্তবে একটা বস্তুর ওপর একসঙ্গে অনেক বল কাজ করে — টান, ঘর্ষণ, ওজন…।
              প্রতিটা বলের কাজ <Mark>আলাদা করে হিসাব করে যোগ</Mark> করলেই নিট
              কাজ। ওপরের Work Simulation-এ ঘর্ষণ চালু করে ঠিক এই হিসাবটাই লাইভ
              দেখতে পাচ্ছ।
            </p>
            <p>
              আর এই নিট কাজের একটা জাদুকরী পরিচয় আছে:{" "}
              <Mark>নিট কাজ = গতিশক্তির পরিবর্তন</Mark>। এটাই কাজ-শক্তি উপপাদ্য।
            </p>
            <p>
              কোথায় লাগে? ব্রেক করে গাড়ি থামানো (ঘর্ষণের কাজ = হারানো KE), হাতুড়ি
              দিয়ে পেরেক ঢোকানো (KE = F·s), গুলি তক্তা ভেদ করা — সব একই সূত্রের
              খেলা।
            </p>
            <p>
              <b>থামা ও ঢুকে যাওয়ার দুটো বাড়তি কৌশল</b> (ভর্তি পরীক্ষার প্রিয়):
              (১) ধ্রুব বাধায় বেগ <i>অর্ধেক</i> হারালে KE থাকে মাত্র ¼ — অর্থাৎ
              ¾ হারিয়ে গেছে; কাজ যেহেতু পথের সমানুপাতিক, বাকি থামতে লাগবে আগের
              পথের মাত্র ⅓। (২) ওপর থেকে পড়ে বস্তু কাদা/মাটিতে d গভীরে ঢুকলে
              অভিকর্ষ ওই ঢোকার সময়ও কাজ করে, তাই সমীকরণটা{" "}
              <Mark>mg(h + d) = F·d</Mark> — শুধু h নিলে উত্তর ছোট হবে। বাধা
              kg-wt-এ দেওয়া থাকলে আগে 9.8 দিয়ে গুণ করে Newton বানিয়ে নাও।
            </p>
            <p>
              ঢাল বেয়ে নামতে নামতে ব্রেক করলেও একই উপপাদ্য, শুধু দুটো শক্তি
              খরচ হয়: F·s = ½mv² + mg·s·sinθ — শুধু ½mv² ধরলে বাধাদানকারী বল
              ছোট এসে যাবে (ঢালের হিসাব নোট ৬-এ)।
            </p>
            <Tip>
              বস্তু থেমে গেলে ΔK = −½mv²। "থামাতে কত কাজ লাগবে" মানেই আদি KE-টাই
              উত্তর।
            </Tip>
            <Warn>
              ঘর্ষণের কাজ লিখতে ভুলো না — ঘর্ষণ থাকা সত্ত্বেও শুধু প্রযুক্ত বলের কাজকে নিট
              কাজ ধরে নিলে পুরো CQ ভুল।
            </Warn>
          </NotePanel>
          <FormulaLab
            id="lab-net-work"
            formula="W(net) = ΔK = ½mv² − ½mu²"
            rows={[
              {
                sym: "W(net)",
                meaning: "সব বলের কাজের যোগফল (ঘর্ষণসহ)",
                effect: "ধনাত্মক হলে বস্তু গতি পায়, ঋণাত্মক হলে গতি হারায়।",
              },
              {
                sym: "u",
                meaning: "আদি বেগ (initial speed), m/s",
                effect: "u = 0 (স্থির থেকে শুরু) হলে সূত্রটা দাঁড়ায় W = ½mv²।",
              },
              {
                sym: "v",
                meaning: "শেষ বেগ (final speed), m/s",
                effect: "v বের করতে হলে দুই পাশে বর্গমূল — v = √(u² + 2W/m)।",
              },
              {
                sym: "m",
                meaning: "ভর (mass), kg",
                effect: "একই কাজে ভারী বস্তুর বেগ কম বাড়ে।",
              },
            ]}
          >
            <p className="mt-4 border border-mustard/40 bg-mustard/15 px-3 py-2 text-sm leading-relaxed text-cream/90">
              যাচাই: 2 kg বস্তু 5 m/s বেগে চলছে, 11 J কাজ করা হলো → v = √(25 + 11)
              = <b className="text-mustard">6 m/s</b>। বইয়ের উদাহরণের সঙ্গে
              মিলিয়ে দেখো!
            </p>
          </FormulaLab>
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ২২টি প্রশ্ন — থামা আর অনুপ্রবেশের গাণিতিকই (১১টি) এই উপপাদ্যের আসল পরীক্ষা, বেশিরভাগই ভর্তি পরীক্ষার।"
          links={[
            { href: "/physics/work-power-energy/questions#bank-math-admission", label: "ভর্তি গাণিতিক →" },
            { href: "/physics/work-power-energy/questions#bank-applied", label: "প্রয়োগ ও বিশ্লেষণধর্মী →" },
            { href: "/physics/work-power-energy/questions#bank-mcq-board", label: "বোর্ড MCQ →" },
          ]}
        />

        {/* ---------------- S3 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s3"
            step="নোট ৩ · গতিশক্তি (KINETIC ENERGY)"
            title="গতির শক্তি — বেগের বর্গের খেলা"
            prev={{ href: "#s2", label: "কাজ-শক্তি উপপাদ্য" }}
            next={{ href: "#s5", label: "বিভব শক্তি ও নিত্যতা" }}
            related={{
              href: "#s5",
              label: "KE এখানে, PE পরের নোটে — দুটো মিললেই নিত্যতা",
            }}
          >
            <p>
              চলন্ত বস্তু থামার আগে যে পরিমাণ কাজ করতে পারে, সেটাই তার গতিশক্তি।
              হাতুড়িটা জোরে মারলে পেরেক বেশি ঢোকে — কারণ বেগ বাড়লে KE বাড়ে{" "}
              <Mark>বর্গ হারে</Mark>।
            </p>
            <p>
              স্কেলিংগুলো মুখস্থ না করে বুঝে নাও: বেগ ২ গুণ → KE <b>৪ গুণ</b>; বেগ ৩ গুণ
              → KE <b>৯ গুণ</b>। গুলি একটা তক্তা ভেদ করতে পারলে, দ্বিগুণ বেগে সে ভেদ
              করবে ৪টা তক্তা।
            </p>
            <p id="s3-momentum" className="scroll-mt-24">
              ভরবেগের সঙ্গে সম্পর্কটাও বোর্ডের প্রিয়: K = P²/2m। দুটো বস্তুর ভরবেগ সমান
              হলে <Mark>হালকাটার KE বেশি</Mark> — কারণ ভাগের নিচে m।
            </p>
            <p>
              দুই বস্তুর খেলায় (স্প্রিং ছেড়ে দেওয়া, ধাক্কা, ভর ফেলে দেওয়া)
              বাইরের বল না থাকলে <Mark>মোট ভরবেগ সংরক্ষিত</Mark> থাকে:
              m₁v₁ = m₂v₂। কিন্তু KE সংরক্ষিত <i>নয়</i> — ধাক্কায় KE কমে যায়।
              স্প্রিং ছাড়লে জমানো শক্তি দুই বস্তুতে ভাগ হয় উল্টো অনুপাতে:
              হালকাটা পায় বেশি গতি, বেশি KE (K₁/K₂ = m₂/m₁) — K = P²/2m দিয়েই
              এটা বোঝা যায়, কারণ দুজনের P সমান।
            </p>
            <Tip>
              KE কখনো ঋণাত্মক হয় না — m-ও ধনাত্মক, v²-ও ধনাত্মক। অনুধাবনমূলক প্রশ্নে
              এটাই উত্তরের মূল লাইন।
            </Tip>
            <Tip>
              লেখচিত্রের প্রশ্ন এলে: K বনাম P-এর লেখ <b>পরাবৃত্ত</b> (K ∝ P²)।
              KE–t লেখ দিলে প্রতিটি মোড়ে v = √(2K/m) বের করে ধাপে ধাপে
              a = Δv/Δt আর দূরত্ব = গড় বেগ × সময় বের করো।
            </Tip>
            <Warn>
              "KE ৪ গুণ হয়েছে" আর "KE ৪০০% বেড়েছে" এক কথা নয় — বৃদ্ধি = ৩০০%।
              শতকরার প্রশ্নে এই ফাঁদটা বারবার আসে।
            </Warn>
          </NotePanel>
          <FormulaLab
            id="lab-ke"
            formula="K = ½ m v² = P² / 2m"
            rows={[
              {
                sym: "K",
                meaning: "গতিশক্তি (Kinetic Energy), একক Joule (J)",
                effect: "সবসময় ≥ 0।",
              },
              {
                sym: "½",
                meaning:
                  "এই অর্ধেকটা আসে কাজের হিসাব থেকে (W = Fs = ma·(v²/2a))",
                effect: "ভুলে গেলেই উত্তর দ্বিগুণ হয়ে যাবে!",
              },
              {
                sym: "v²",
                meaning: "বেগের বর্গ — এই অধ্যায়ের সবচেয়ে শক্তিশালী অংশ",
                effect: "v-এর ছোট বদলও K-তে বড় বদল আনে।",
              },
              {
                sym: "P = mv",
                meaning: "ভরবেগ (momentum), kg·m/s",
                effect: "P দ্বিগুণ (একই ভরে) → K চার গুণ।",
              },
            ]}
          />
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ৬৩টি প্রশ্ন — স্কেলিংয়ের খেলা (১০টি MCQ) আর K = P²/2m সম্পর্ক (৭টি MCQ) বোর্ডের প্রিয়।"
          links={[
            { href: "/physics/work-power-energy/questions#bank-mcq-board", label: "বোর্ড MCQ →" },
            { href: "/physics/work-power-energy/questions#bank-math-general", label: "সাধারণ গাণিতিক →" },
            { href: "/physics/work-power-energy/questions#bank-kha", label: "অনুধাবনমূলক ভান্ডার →" },
          ]}
        />

        {/* ---------------- S4 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s4"
            step="নোট ৪ · স্প্রিং (ELASTIC / SPRING ENERGY)"
            title="স্প্রিং একটা শক্তির ব্যাংক — জমা হয় x² হারে"
            prev={{ href: "#s3", label: "গতিশক্তি" }}
            next={{ href: "#s5", label: "বিভব শক্তি ও নিত্যতা" }}
            related={{
              href: "#s8",
              label: "স্প্রিং বল সংরক্ষণশীল — প্রমাণের আইডিয়া নোট ৮-এ",
            }}
          >
            <p>
              স্প্রিং টানলে সে ফিরে আসতে চায় — এই "ফিরতে চাওয়ার বল"টাই প্রত্যায়নী বল
              (restoring force), সবসময় প্রসারণের <Mark>বিপরীত দিকে</Mark>। তাই
              সূত্রে মাইনাস: F = −kx।
            </p>
            <p>
              শক্তি কেন ½kx²? স্প্রিং টানার সময় বল শূন্য থেকে kx পর্যন্ত{" "}
              <i>ধীরে ধীরে</i> বাড়ে, গড় বল = অর্ধেক। গড় বল × সরণ = ½kx × x =
              ½kx²। ত্রিভুজের ক্ষেত্রফল দিয়েও একই উত্তর — ক্যালকুলাস লাগে না!
            </p>
            <p>
              k বের করার সহজ পথ: জানা ভর ঝুলিয়ে প্রসারণ মাপো, k = mg/x। দুটি স্প্রিং
              জুড়লে: পাশাপাশি (সমান্তরাল) k যোগ হয়, একটার পর একটা (শ্রেণি) হলে 1/k
              যোগ হয় — ঠিক রোধের উল্টোটা! আর স্প্রিং <b>কেটে ছোট</b> করলে
              প্রতিটি কুণ্ডলীকে আগের চেয়ে বেশি টানতে হয় — ছোট স্প্রিংয়ের k
              বড় হয় (ঠিক অর্ধেক কাটলে k দ্বিগুণ)।
            </p>
            <p>
              লেখ থেকেও k পড়া যায়: F–x লেখের <b>ঢালই</b> k; U–x লেখ পরাবৃত্ত,
              যেকোনো একটা বিন্দু জানলে k = 2U/x²।
            </p>
            <Tip>
              স্প্রিং ছেড়ে দিলে জমানো শক্তি KE হয়: ½kx² = ½mv²। CQ-তে "সাম্যাবস্থানে
              বেগ কত" মানেই এই সমীকরণ।
            </Tip>
            <Tip>
              স্প্রিং-ভরের দোলনকাল T = 2π√(m/k) — খেয়াল করো, এতে g <b>নেই</b>!
              তাই জায়গা বদলে (মেরু ↔ বিষুবরেখা) দোলনকাল বদলায় না; বদলায় শুধু
              স্থির অবস্থার প্রসারণ mg/k।
            </Tip>
            <Warn>
              একক! x প্রায়ই cm-এ দেওয়া থাকে — m-এ না বদলে হিসাব করলে উত্তর ১০,০০০
              গুণ ভুল।
            </Warn>
          </NotePanel>
          <div className="space-y-5">
            <FormulaLab
              id="lab-spring"
              formula="F = −kx · U = ½ k x²"
              rows={[
                {
                  sym: "k",
                  meaning:
                    "স্প্রিং ধ্রুবক (spring constant), একক N/m — স্প্রিং কতটা শক্ত তার মাপ",
                  effect:
                    "k বড় → একই x-এ বেশি বল, বেশি শক্তি। k দ্বিগুণ → U দ্বিগুণ।",
                },
                {
                  sym: "x",
                  meaning: "স্বাভাবিক অবস্থা থেকে প্রসারণ/সংকোচন, একক m",
                  effect: "x দ্বিগুণ → F দ্বিগুণ, কিন্তু U চার গুণ (x²!)।",
                },
                {
                  sym: "− (মাইনাস)",
                  meaning:
                    "বলটা সরণের বিপরীতে — স্প্রিং সবসময় আগের অবস্থায় ফিরতে চায়",
                  effect: "শক্তির হিসাবে মাইনাসটা আসে না, কারণ U-তে x²।",
                },
                {
                  sym: "½",
                  meaning: "গড় বলের অর্ধেক — বল 0 থেকে kx পর্যন্ত বাড়ে বলে",
                  effect: "U = Fx লিখলে দ্বিগুণ উত্তর আসবে; ঠিকটা U = ½Fx।",
                },
              ]}
            />
            <SpringSim />
          </div>
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ৫৪টি প্রশ্ন — স্প্রিং পরিবারের ৭টি CQ আর স্প্রিং-থিমের ১২টি অনুধাবনমূলক প্রশ্ন এখান থেকে।"
          links={[
            { href: "/physics/work-power-energy/questions#bank-cq", label: "সৃজনশীল CQ →" },
            { href: "/physics/work-power-energy/questions#bank-mcq-board", label: "বোর্ড MCQ →" },
            { href: "/physics/work-power-energy/questions#bank-kha", label: "অনুধাবনমূলক ভান্ডার →" },
          ]}
        />

        {/* ---------------- S5 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s5"
            step="নোট ৫ · বিভব শক্তি ও শক্তির নিত্যতা"
            title="উচ্চতা মানেই জমানো শক্তি — পড়লে তা গতি হয়ে ফিরে আসে"
            prev={{ href: "#s4", label: "স্প্রিং" }}
            next={{ href: "#s6", label: "হেলানো তল" }}
            related={{
              href: "#s3",
              label: "এখানকার PE পড়ে গিয়ে নোট ৩-এর KE হয়",
            }}
          >
            <p>
              বস্তুকে ওপরে তুলতে অভিকর্ষের বিরুদ্ধে যে কাজ করো, সেটা হারিয়ে যায় না —
              বস্তুর ভেতর <Mark>বিভব শক্তি (PE) হয়ে জমা</Mark> থাকে। ছেড়ে দিলেই
              সেটা ফিরে আসে গতিশক্তি হয়ে। পাইলিংয়ের হাতুড়ি আর জলবিদ্যুৎ — দুটোই এই
              জমানো শক্তির খেলা।
            </p>
            <p>
              সবচেয়ে বড় ধারণা:{" "}
              <Mark>মোট যান্ত্রিক শক্তি E = PE + KE ধ্রুব থাকে</Mark> (ঘর্ষণ না
              থাকলে)। ওপরে PE বেশি, KE কম; নিচে উল্টোটা; যোগফল সব জায়গায় এক।
            </p>
            <p>
              CQ-এর ঘ অংশের রেসিপি: দুটো বিন্দুতে E হিসাব করো → সমান হলে "নিত্যতা
              মেনেছে", কম হলে "ঘর্ষণে শক্তি গেছে"।
            </p>
            <p>
              ছেড়ে না দিয়ে <b>ছুড়ে দিলে</b>: আদি বেগ v₀ থাকায় ভূমিতে
              KE = ½mv₀² + mgh। যেকোনো বিন্দুতে বেগ বের করতে দুই উপাংশ লাগে:
              v² = v<sub>x</sub>² + v<sub>y</sub>² (অনুভূমিক উপাংশ কখনো বদলায়
              না)। আর প্রশ্নটা যদি <i>উচ্চতা</i> দিয়ে না এসে <i>সময়</i> দিয়ে
              আসে — t সেকেন্ডে পড়া দূরত্ব ½gt², বেগ v = gt; বাকি উচ্চতা
              H − ½gt² ধরে PE বের করো, KE = E − PE।
            </p>
            <p>
              বল <b>বাউন্স</b> করলে যত উঁচুতে ফিরে ওঠে, যান্ত্রিক শক্তি থাকে
              ঠিক সেই অনুপাতে — হারানো অংশ = mg × (আদি উচ্চতা − ফেরার
              উচ্চতা)। এতে শক্তির নিত্যতা ভাঙে না: যান্ত্রিক শক্তি কমেছে,
              কিন্তু হারানো অংশ আঘাতের শব্দ ও তাপে গেছে — <i>মোট</i> শক্তি
              একই আছে।
            </p>
            <p>
              বিস্তৃত বস্তুর PE মাপতে হয় <b>ভারকেন্দ্র</b> দিয়ে: মিটার স্কেল
              খাড়া করলে ওপরের মাথা 1 m উঠলেও ভারকেন্দ্র ওঠে প্রায় 0.5 m —
              কাজও সেই অনুযায়ী। ইট ওল্টানো বা সাজানোর প্রশ্নেও একই নিয়ম:
              কাজ = mg × ভারকেন্দ্রের ওঠা। কুয়ার পানির "গভীরতার অর্ধেক"
              (নোট ৭) আসলে এই ধারণাটাই।
            </p>
            <Tip id="s5-pattern">
              মুখস্থ প্যাটার্ন: KE = PE হয় y = h/2-তে; KE = 2×PE হয় y = h/3-তে;
              সাধারণভাবে KE = n×PE হয় y = h/(n+1)-তে।
            </Tip>
            <Warn>
              PE কোন তল থেকে মাপছো সেটা বলতে হয় — টেবিলের ওপরের বস্তুর PE টেবিলের
              সাপেক্ষে শূন্য, কিন্তু মাটির সাপেক্ষে নয়। তবে ΔPE সব তলেই এক।
            </Warn>
          </NotePanel>
          <div className="space-y-5">
            <FormulaLab
              id="lab-pe"
              formula="U = m g h · E = U + K = ধ্রুব"
              rows={[
                {
                  sym: "U",
                  meaning: "অভিকর্ষজ বিভব শক্তি (gravitational PE), একক J",
                  effect: "h দ্বিগুণ → U দ্বিগুণ (স্প্রিংয়ের x²-এর সঙ্গে গুলিয়ো না!)।",
                },
                {
                  sym: "m",
                  meaning: "ভর, kg",
                  effect: "পড়ার বেগে m কেটে যায়, কিন্তু শক্তিতে m থাকে।",
                },
                {
                  sym: "g",
                  meaning:
                    "অভিকর্ষজ ত্বরণ, 9.8 m/s² (উদ্দীপকে 10 দেওয়া থাকলে সেটাই)",
                  effect: "উদ্দীপকের দেওয়া মানই ব্যবহার করবে।",
                },
                {
                  sym: "h",
                  meaning: "প্রসঙ্গ তল থেকে উচ্চতা, m",
                  effect: "h কমলেই U কমে — কমাটাই KE হয়ে যায়।",
                },
              ]}
            />
            <EnergySim />
          </div>
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ৫৪টি প্রশ্ন — পড়ন্ত বস্তু পরিবারের ৭টি CQ আর PE↔KE অনুপাতের MCQ (৬টি) এখানকার প্যাটার্ন।"
          links={[
            { href: "/physics/work-power-energy/questions#bank-applied", label: "প্রয়োগ ও বিশ্লেষণধর্মী →" },
            { href: "#cq", label: "এই পেজের CQ অনুশীলন ৩ →" },
            { href: "/physics/work-power-energy/questions#bank-mcq-board", label: "বোর্ড MCQ →" },
          ]}
        />

        {/* ---------------- S6 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s6"
            step="নোট ৬ · হেলানো তল (INCLINED PLANE)"
            title="ঢাল বেয়ে ওঠা-নামা — উচ্চতাই আসল, পথ নয়"
            prev={{ href: "#s5", label: "বিভব শক্তি ও নিত্যতা" }}
            next={{ href: "#s7", label: "ক্ষমতা ও দক্ষতা" }}
            related={{ href: "#cq", label: "CQ ২-তে এই নোটের পূর্ণ প্রয়োগ" }}
          >
            <p>
              বোর্ড CQ-এর সবচেয়ে প্রিয় সেটিং: একটা হেলানো তল। গোপন কথাটা আগেই বলে
              দিই — তল যত লম্বাই হোক, কাজ আর শেষ বেগ নির্ভর করে শুধু{" "}
              <Mark>উল্লম্ব উচ্চতা</Mark> h = L·sinθ-এর ওপর।
            </p>
            <p>
              নামার সময় ত্বরণ a = g·sinθ (ঘর্ষণ থাকলে a = g·sinθ − f/m)। ওজনের
              বাকি উপাংশ mg·cosθ তলটাকে চাপ দেয়, কোনো কাজ করে না।
            </p>
            <p>
              তল সমান ভাগে ভাগ করা থাকলে (AB = BC = CD…) প্রতিটা বিন্দুর উচ্চতা
              অনুপাতে ভাগ করে নাও — ঘ অংশে দুই বিন্দুর মোট শক্তি মেলালেই রায়।
            </p>
            <p>
              ঘর্ষণ থাকলে ঘর্ষণ বল <Mark>f = μmg·cosθ</Mark> (তলের অভিলম্ব
              প্রতিক্রিয়া mg·cosθ বলে), আর ঘর্ষণের কাজ W<sub>f</sub> = f ×
              তলের দৈর্ঘ্য — দুই বিন্দুর মোট শক্তির পার্থক্য ঠিক এই পরিমাণই
              হয়। সময়ের তুলনা এলে: নামার সময় t = √(2s/a); শেষ বেগ মুক্ত
              পতনের সমান হলেও পথ লম্বা আর ত্বরণ কম বলে তলে <b>বেশি সময়</b>{" "}
              লাগে।
            </p>
            <Tip id="s6-tip">
              পাদদেশের বেগ বের করার সবচেয়ে ছোট রাস্তা: v = √(2gh) — তলের
              দৈর্ঘ্য-কোণ লাগেই না, শুধু h!
            </Tip>
            <Warn>
              কোণটা কোন দিক থেকে দেওয়া — অনুভূমিকের সঙ্গে না উল্লম্বের সঙ্গে — ছবি
              দেখে নিশ্চিত হও। sin আর cos এখানেই বদলে যায়।
            </Warn>
          </NotePanel>
          <FormulaLab
            id="lab-incline"
            formula="W = m g s · sinα · a = g·sinα"
            rows={[
              {
                sym: "s·sinα",
                meaning: "তল বরাবর সরণ s-এর উল্লম্ব অংশ = আসল উচ্চতা h",
                effect: "s বাড়লেও sinα কমলে h একই থাকতে পারে — কাজও একই।",
              },
              {
                sym: "mg",
                meaning: "বস্তুর ওজন (weight), N",
                effect: "ওজনের শুধু sinα অংশটা তল বরাবর কাজ করে।",
              },
              {
                sym: "a = g·sinα",
                meaning: "ঘর্ষণহীন তলে নামার ত্বরণ",
                effect: "α = 90° হলে a = g (মুক্ত পতন), α = 30° হলে a = g/2।",
              },
              {
                sym: "শর্ত",
                meaning:
                  "তল ঘর্ষণহীন ও বস্তু ধ্রুব বেগে/স্থির থেকে — এই সূত্রের সীমানা",
                effect: "ঘর্ষণ থাকলে নিট বল থেকে f বাদ দিতে হয়।",
              },
            ]}
          />
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ৩০টি প্রশ্ন — হেলানো তল পরিবারের ৮টি CQ-ই এই নোটের ওপর দাঁড়িয়ে।"
          links={[
            { href: "#cq", label: "এই পেজের CQ অনুশীলন ২ →" },
            { href: "/physics/work-power-energy/questions#bank-cq", label: "সৃজনশীল CQ →" },
            { href: "/physics/work-power-energy/questions#bank-applied", label: "প্রয়োগ ও বিশ্লেষণধর্মী →" },
          ]}
        />

        {/* ---------------- S7 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s7"
            step="নোট ৭ · ক্ষমতা ও কর্মদক্ষতা (POWER & EFFICIENCY)"
            title="কাজ কতটা নয় — কত দ্রুত, সেটাই ক্ষমতা"
            prev={{ href: "#s6", label: "হেলানো তল" }}
            next={{ href: "#s8", label: "সংরক্ষণশীল বল" }}
            related={{ href: "#cq", label: "CQ ১-এ পাম্পের পূর্ণ হিসাব" }}
          >
            <p>
              দুজন একই বোঝা একই ছাদে তুলল — কাজ সমান। কিন্তু যে ৫ সেকেন্ডে তুলল সে
              বেশি ক্ষমতাবান। <Mark>ক্ষমতা = কাজ ÷ সময়</Mark>। আর ধ্রুব বেগে চললে
              ক্ষমতার আরেক রূপ: P = F·v।
            </p>
            <p id="s7-pump" className="scroll-mt-24">
              কুয়ার পাম্পের CQ-তে তিন ধাপ: (১) পানির ভর m = ρ × আয়তন, (২) ভারকেন্দ্র
              ওঠে <Mark>গভীরতার অর্ধেক</Mark>, (৩) P = mgh/t। দুটো পাম্প একসঙ্গে
              চললে ক্ষমতা যোগ হয়, সময় কমে। বাড়তি তিনটে মোড়: অর্ধেক খালি
              হওয়ার পর বাকি পানি আরও <i>নিচে</i> থাকে — বাকি অর্ধেকের
              ভারকেন্দ্র ওঠে গভীরতার ¾, তাই দ্বিতীয় অর্ধেকে সময় <b>বেশি</b>{" "}
              লাগে, সমান নয়। ট্যাংক কুয়ার মুখের ওপরে থাকলে মোট উত্তোলন =
              ভারকেন্দ্রের গভীরতা + ট্যাংকের উচ্চতা। আর পানি পাইপ দিয়ে বেগে
              ছিটকে বের হলে প্রতি কেজিতে শক্তি লাগে gh + ½v² — শুধু mgh নয়।
            </p>
            <p>
              <b>মই/সিঁড়ির রায়</b> (ঘ অংশের রেসিপি): দুটো মই-ই একই ছাদে ওঠে
              বলে কাজ দুটোতেই সমান — mgh। কিন্তু তল বরাবর টানতে হয় mg·sinθ
              বল; লম্বা মইয়ে sinθ = h/L ছোট, তাই বল কম, <i>কষ্ট</i> কম —
              বিনিময়ে পথটা বেশি। অর্থাৎ "কোনটা সহজ" প্রশ্নের উত্তর কাজে নয়,
              <Mark>বলে</Mark>। সিঁড়ির ক্ষেত্রে h = ধাপের সংখ্যা × এক ধাপের
              উচ্চতা, আর ওঠার মানুষের সঙ্গে বোঝার ভরটাও যোগ হয়।
            </p>
            <p>
              দক্ষতা (η) মানে: দিলে কত, পেলে কত। 100 J দিলে 80 J কাজ পেলে η =
              80%। বাকি 20 J তাপ/শব্দ হয়ে গেছে — হারায়নি, রূপ বদলেছে (নোট ৫-এর
              নিত্যতা!)।
            </p>
            <Tip>
              এককগুলো হাতের কাছে রাখো: 1 HP = 746 W, 1 kW-h = 3.6 × 10⁶ J। HP-তে
              উত্তর চাইলে শেষে 746 দিয়ে ভাগ।
            </Tip>
            <Tip>
              উল্টো প্রশ্নও আসে: ক্ষমতা ও দক্ষতা জানা থাকলে পানির পরিমাণ
              m = η·P·t/(gh) (লিটার চাইলে kg-কেই লিটার ধরো)। ইঞ্জিন কোনো
              বস্তুকে বেগ দিলে সময় t = ΔKE/(ηP)। আর দক্ষতা <i>ডেটা থেকে</i>{" "}
              বের করতে হলে: η = (mgh দিয়ে তাত্ত্বিক কাজ) ÷ (মোটরের দেওয়া
              শক্তি = rated P × t, কিংবা খরচ হওয়া বিদ্যুৎ × 3.6 × 10⁶ J)।
            </Tip>
            <Tip>
              ক্ষমতার ভেক্টর রূপটাও মনে রাখো: P = F⃗·v⃗ — বল আর বেগ দুটোই
              ভেক্টরে দিলে ডট গুণফলই তাৎক্ষণিক ক্ষমতা।
            </Tip>
            <Warn>
              দক্ষতার দিকটা উল্টো করো না: কার্যকর = η × মোট, কিন্তু প্রয়োজনীয় মোট =
              কার্যকর ÷ η। কোনটা দেওয়া আছে, কোনটা চাওয়া — আগে সেটা চিহ্নিত করো।
            </Warn>
          </NotePanel>
          <div className="space-y-5">
            <FormulaLab
              id="lab-power"
              formula="P = W/t = F·v · η = (কার্যকর ÷ মোট) × 100%"
              rows={[
                {
                  sym: "P",
                  meaning: "ক্ষমতা (Power), একক Watt (W) = J/s",
                  effect: "একই কাজ অর্ধেক সময়ে → ক্ষমতা দ্বিগুণ।",
                },
                {
                  sym: "t",
                  meaning: "সময়, সেকেন্ডে (মিনিট দেওয়া থাকলে × 60)",
                  effect: "একক রূপান্তর ভুললে পুরো উত্তর ভুল।",
                },
                {
                  sym: "F·v",
                  meaning: "ধ্রুব বেগে বল × বেগ — লিফট/ক্রেনের প্রশ্নে সরাসরি",
                  effect:
                    "বেগ বাড়লে একই বলে ক্ষমতা বাড়ে; তাই দ্রুতগামী গাড়ির ইঞ্জিন বড়।",
                },
                {
                  sym: "η",
                  meaning: "কর্মদক্ষতা (efficiency) — এককহীন, শতকরায় প্রকাশ",
                  effect: "η কখনো 100%-এর বেশি হতে পারে না।",
                },
              ]}
            />
            <PowerSim />
          </div>
        </SectionGrid>

        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ৭৮টি প্রশ্ন — অধ্যায়ের সবচেয়ে বড় পরিবার: পাম্প ও কুয়ার ১০টি CQ আর ক্ষমতার ২৫টি গাণিতিক সমস্যা।"
          links={[
            { href: "#cq", label: "এই পেজের CQ অনুশীলন ১ →" },
            { href: "/physics/work-power-energy/questions#bank-applied", label: "প্রয়োগ ও বিশ্লেষণধর্মী →" },
            { href: "/physics/work-power-energy/questions#bank-math-practice", label: "অনুশীলনী গাণিতিক →" },
            { href: "/physics/work-power-energy/questions#bank-math-admission", label: "ভর্তি গাণিতিক →" },
          ]}
        />

        {/* ---------------- S8 ---------------- */}
        <SectionGrid>
          <NotePanel
            id="s8"
            step="নোট ৮ · সংরক্ষণশীল বল + বাকি ছোট্ট অংশগুলো"
            title="যে বল রাউন্ড-ট্রিপে কাজ শূন্য দেয়, সে-ই সংরক্ষণশীল"
            prev={{ href: "#s7", label: "ক্ষমতা ও দক্ষতা" }}
          >
            <p>
              পরীক্ষা একটাই: বস্তুটাকে এক চক্র ঘুরিয়ে আগের জায়গায় ফেরত আনো। কাজ{" "}
              <Mark>শূন্য হলে সংরক্ষণশীল</Mark> (অভিকর্ষ, স্প্রিং বল, তড়িৎ বল), না হলে
              অসংরক্ষণশীল (ঘর্ষণ, সান্দ্র বল)।
            </p>
            <p>
              কেন এমন হয়? সংরক্ষণশীল বলের কাজ শুধু <b>শুরু ও শেষ অবস্থানের</b> ওপর
              নির্ভর করে, পথের ওপর নয়। ঘর্ষণের কাজ পথ যত লম্বা, তত বেশি — তাই ঘর্ষণ
              থাকলে যান্ত্রিক শক্তি কমে যায় (তাপ হয়ে)। নোট ২ ও ৫-এর সঙ্গে এটা মিলিয়ে
              পড়ো।
            </p>
            <p>
              <b>বাকি ছোট্ট কিন্তু প্রশ্ন-আসা অংশ:</b>
            </p>
            <p>
              · <b>ঘূর্ণন:</b> ঘুরন্ত বস্তুর কাজ W = τ·Δθ, গতিশক্তি K = ½Iω²; গড়িয়ে চলা
              বস্তুর K = ½Mv² + ½Iω²।
              <br />· <b>পরিবর্তনশীল বল:</b> বল বদলালে কাজ = F–x লেখচিত্রের নিচের
              ক্ষেত্রফল = ∫F dx। যেমন F(x) = 6x² + 2 হলে 0 থেকে 2 m পর্যন্ত
              কাজ = ∫₀²(6x² + 2)dx = [2x³ + 2x]₀² = 20 J — প্রান্তের বল × দূরত্ব
              দিলে ভুল উত্তর আসবে। লেখে ত্রিভুজ/ট্রাপিজিয়ামে ভাগ করে ক্ষেত্রফল
              যোগ করলেও একই ফল।
              <br />· <b>মহাকর্ষ বলের কাজ:</b> বস্তু r<sub>i</sub> থেকে r
              <sub>f</sub>-এ গেলে মহাকর্ষ বলের করা কাজ W = GMm(1/r<sub>f</sub> −
              1/r<sub>i</sub>) — রকেটের প্রশ্ন এখান থেকেই। (বাইরের কেউ টেনে নিলে
              তার কাজের চিহ্ন হবে ঠিক উল্টো।) দূরে গেলে g ধ্রুব থাকে না, তাই
              সেখানে mgh সূত্রটা চলে না।
              <br />· <b>দোলক:</b> সর্বনিম্ন বিন্দুতে বেগ v = √(2g·Δh), Δh = l(1 −
              cosθ) — আসলে নোট ৫-এর নিত্যতাই। দোলনকাল T = 2π√(l/g); সরল দোলক
              হতে হলে কোণ ছোট (প্রায় 10°-এর কম) থাকতে হয়। চিত্রে কোণ না দিয়ে
              খণ্ডের দৈর্ঘ্য দেওয়া থাকলে সেখান থেকেই উল্লম্ব পতন Δh বের করো।
            </p>
            <p>
              <b>লুপ ও গড়ানো</b> (বিশেষ গাণিতিকের দুটো প্যাটার্ন): বৃত্তাকার
              লুপের শীর্ষে টিকে থাকতে হলে অভিকেন্দ্র বল হিসেবে অন্তত ওজনটুকু
              লাগে — mg = mv²/R। নিত্যতার সঙ্গে মিলিয়ে পাওয়া যায়: লুপ শেষ
              করতে শুরুর উচ্চতা কমপক্ষে <Mark>h = 2.5R</Mark>। গড়িয়ে নামা
              বস্তুতে KE দুই ভাগে যায়: K = ½Mv² + ½Iω², যেখানে ω = v/R;
              নিরেট সিলিন্ডারের I = ½MR² বসালে পতনের বেগ হয় √(4gh/3) — শুধু
              ½Mv² ধরলে বেশি এসে যাবে।
            </p>
            <Tip>
              "সংরক্ষণশীল বলের ক্ষেত্রেই বিভব শক্তি সংজ্ঞায়িত করা যায়" — এই এক লাইন
              অনেক অনুধাবনমূলক প্রশ্নের উত্তর।
            </Tip>
          </NotePanel>
          <FormulaLab
            id="lab-conservative"
            formula="∮ F·dr = 0 · W = τ·Δθ · K = ½ I ω²"
            rows={[
              {
                sym: "∮ (বদ্ধ পথ)",
                meaning: "এক চক্র ঘুরে আগের অবস্থানে ফিরলে মোট কাজ",
                effect: "শূন্য → সংরক্ষণশীল; শূন্য নয় → অসংরক্ষণশীল।",
              },
              {
                sym: "τ (টর্ক)",
                meaning: "ঘূর্ণন ঘটানো বলের রূপ, একক N·m",
                effect:
                  "τ দ্বিগুণ → একই কোণে কাজ দ্বিগুণ। কাজ ও টর্কের একক এক হলেও রাশি আলাদা!",
              },
              {
                sym: "Δθ",
                meaning: "কৌণিক সরণ, radian-এ",
                effect: "এক পূর্ণ ঘূর্ণন = 2π rad।",
              },
              {
                sym: "I, ω",
                meaning: "ঘূর্ণন জড়তা (kg·m²) ও কৌণিক বেগ (rad/s)",
                effect: "রৈখিক K = ½mv²-এর হুবহু ঘূর্ণন-সংস্করণ — মিলিয়ে মনে রাখো।",
              },
            ]}
          />
        </SectionGrid>
        <QuestionJump
          lead="এই নোট থেকে ব্যাংকে ২৩টি প্রশ্ন — সংরক্ষণশীল বলের অনুধাবনমূলক প্রশ্ন আর লুপ/গড়ানোর বিশেষ গাণিতিক এখান থেকে।"
          links={[
            { href: "/physics/work-power-energy/questions#bank-kha", label: "অনুধাবনমূলক ভান্ডার →" },
            { href: "/physics/work-power-energy/questions#bank-math-special", label: "বিশেষ গাণিতিক →" },
            { href: "/physics/work-power-energy/questions#bank-cq", label: "সৃজনশীল CQ →" },
          ]}
        />
      </div>

      {/* ---------------- CQ ---------------- */}
      <div id="cq" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl">
          CQ অনুশীলন — উদ্দীপকটা জীবন্ত করে ভাবো
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-navy/80">
          বোর্ড CQ-এর গঠন সবসময় একই: <b>ক</b> = সংজ্ঞা, <b>খ</b> = ব্যাখ্যা,{" "}
          <b>গ</b> = এক-সূত্রের হিসাব, <b>ঘ</b> = দুই অবস্থার তুলনা করে রায়। নিচের
          তিনটি CQ তিনটি প্রধান প্যাটার্নে তৈরি — প্রতিটিতে <b>খ</b> (অনুধাবন)
          অংশের প্রশ্ন ও নমুনা উত্তরসহ, কারণ বোর্ডে অনেকেই ঠিক এই অংশেই আটকে
          যায়। প্রথমটিতে স্লাইডার বদলালে গ/ঘ-এর উত্তরও সঙ্গে সঙ্গে বদলে যাবে,
          ঠিক Kinetics-এর "linked magic"-এর মতো। প্রতিটি CQ-এর নিচে কোন
          বোর্ডে এই ধাঁচের প্রশ্ন এসেছে, তাও দেওয়া আছে। আর এই অধ্যায়ের{" "}
          <Link
            href="/physics/work-power-energy/questions"
            className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
          >
            সম্পূর্ণ প্রশ্ন ব্যাংকে
          </Link>{" "}
          বইয়ের সব CQ, MCQ আর গাণিতিক সমস্যা সমাধানসহ সাজানো আছে।
        </p>
        <div className="mt-6 space-y-6">
          <CqTimePlan />
          <SanityCheck />
          <CqPractice />
        </div>
      </div>

      {/* ---------------- MCQ ---------------- */}
      <div id="mcq" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl">
          MCQ কুইক-চেক — বোর্ড প্যাটার্নে নিজেকে যাচাই করো
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-navy/80">
          ৮টি প্রশ্ন, প্রতিটিই বোর্ডে বারবার আসা ধাঁচে তৈরি। উত্তর বেছে নিলেই সঙ্গে
          সঙ্গে কারণসহ ফিডব্যাক পাবে — প্রথম উত্তরটাই চূড়ান্ত, তাই ভেবেচিন্তে বেছে
          নাও। চাইলে ওপরের টাইমারটা চালিয়ে বোর্ডের গতিতে (২৫ MCQ = ২৫ মিনিট)
          অনুশীলন করতে পারো।
        </p>
        <div className="mt-6">
          <McqQuiz />
        </div>
      </div>

      <div className="mt-12 rounded-md border border-ink bg-navy p-6 text-cream sm:p-8">
        <h3 className="text-xl font-bold">
          অধ্যায়টা শেষ — এবার নিজে যেকোনো প্রশ্ন ধরে দেখো
        </h3>
        <p className="mt-2 max-w-2xl text-cream/85">
          কোনো অংশে আটকালে সেই নোটে ফিরে যাও, সিমুলেশনে সংখ্যা বদলে দেখো — তারপর
          আবার চেষ্টা করো।
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/physics"
            className="rounded-md bg-mustard px-5 py-2.5 font-bold text-navy hover:bg-mustard-2"
          >
            সব অধ্যায় দেখো
          </Link>
          <Link
            href="/simulations"
            className="rounded-md border border-cream/50 px-5 py-2.5 font-semibold hover:border-mustard hover:text-mustard"
          >
            প্রাসের গতির সিমুলেশন
          </Link>
        </div>
      </div>
    </section>
  );
}
