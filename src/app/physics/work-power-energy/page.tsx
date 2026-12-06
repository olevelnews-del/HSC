import type { Metadata } from "next";
import Link from "next/link";
import SpringOscillator from "@/components/SpringOscillator";
import LivePanel from "@/components/LivePanel";
import { bnDigits } from "@/lib/chapters";
import { questionBank, questionsByTopic } from "@/lib/questionbank";
import {
  NotePanel,
  FormulaLab,
  Mark,
  Tip,
  Warn,
  WorkSim,
  SpringSim,
  ShmSim,
  EnergySim,
  PowerSim,
  CqPractice,
  CqTimePlan,
  SanityCheck,
  McqQuiz,
  QuestionJump,
  MicroTopic,
  Misconceptions5,
} from "@/components/chapter5";
import {
  ChapterGate,
  ChapterProgress,
  StartCardButton,
  SaveLinks,
  NoteTools,
  HighlightManager,
  ChapterTest,
  type TestItem,
} from "@/components/ch5tools";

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

/* Per-topic question counts, computed from the bank itself (server-side):
   the "প্রশ্ন দেখুন" button under each note shows the REAL number of
   questions tagged with that note's topic — multi-tagged questions count
   under each of their topics, exactly as on the topic pages. */
const topicCount = (id: string) => questionsByTopic(questionBank, id).length;
const topicLink = (id: string) => ({
  href: `/physics/work-power-energy/questions/topic/${id}`,
  label: `প্রশ্ন দেখুন — ${bnDigits(topicCount(id))}টি`,
});

/* Chapter-test pool (server-built): every bank MCQ whose printed answer
   exactly matches one of its options, so the correct index is certain.
   The client test shuffles this pool and slices the student's target. */
const testPool: TestItem[] = questionBank
  .filter((q) => q.type === "mcq" && q.options && !q.incomplete)
  .map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options as string[],
    answerIndex: (q.options as string[]).indexOf(q.answer),
    solution: q.solution,
    relatedHref: q.related.href,
    relatedLabel: q.related.label,
    provenance: q.provenance,
  }))
  .filter((t) => t.answerIndex >= 0);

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
      <p className="annot mt-3 text-lg">
        বল দিলেই কি কাজ হয়? আর শক্তি এক রূপ থেকে আরেক রূপে গেলে মোটটা
        বদলায় কেন না?
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed text-navy/80">
        এই অধ্যায়টা আমরা সাজিয়েছি <b>বোর্ড প্রশ্নের প্যাটার্ন ধরে</b> — কোন অংশ থেকে
        প্রশ্ন আসে, সেটুকুই সহজ ভাষায় নোটে, প্রতিটি সূত্র আলাদা করে ভেঙে, আর পাশেই
        সিমুলেশন যাতে নিজে সংখ্যা বদলে যাচাই করতে পারো। নোটগুলো পরস্পর যুক্ত — একটা
        শেষ করলেই পরেরটা সহজ লাগবে।
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy/70">
        এই অধ্যায়টি (ডেমো) সবার জন্য ফ্রি — প্রথমবার শুধু নাম, স্কুল/কলেজ
        আর মোবাইল নম্বরটা দিলেই পুরোটা খুলে যাবে। কোনো লগইন বা মেম্বারশিপ
        লাগবে না। পরের অধ্যায়গুলো তৈরি হলে সেগুলো মেম্বারশিপে খুলবে।
      </p>
      <p className="annot mt-4 text-lg">
        নোট ৭-এর পাম্পের হিসাবটা বোর্ডে বারবার এসেছে →
      </p>
      {/* Book cover: this chapter's own contents, then straight into the
          reading flow — notes in sequence, CQ, MCQ, and the question bank
          as the chapter's last part. No other-chapter menu here: this page
          is one chapter of the book, not a hub. */}
      <ChapterGate>
      <div className="mt-8 space-y-5">
        <ChapterProgress bankCount={questionBank.length} />
        <StartCardButton />
      </div>
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-12">
        <nav className="border border-line bg-white px-5 py-4 lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <p className="font-display text-lg">সূচিপত্র</p>
            <SpringOscillator />
          </div>
          <div className="mt-2">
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
          <p className="mt-3 text-sm leading-relaxed text-navy/70">
            পড়ার ক্রম প্রতিটি অংশেই এক: আগে নোটে ধারণা, তারপর Formula
            Lab-এ সূত্র ভেঙে বোঝা, পাশের সিমুলেশনে নিজে বদলে দেখা, শেষে
            প্রশ্নে যাচাই। প্রতিটি নোটের নিচে "প্রশ্ন দেখুন" বোতামে সেই
            টপিকের সব প্রশ্ন পাবে।
          </p>
        </nav>
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <LivePanel />
        </div>
      </div>

      <div className="mt-6">
        <SaveLinks />
      </div>

      <div className="mt-10 space-y-12">
        {/* ---------------- S1 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s1">
          <NotePanel
            id="s1"
            step="নোট ১ · কাজ (WORK)"
            title="বল দিলেই কাজ হয় না — সরণ লাগবে!"
            next={{ href: "#s2", label: "নিট কাজ ও উপপাদ্য" }}
            related={{ href: "#s7", label: "কাজ জানলে ক্ষমতা সহজ হবে" }}
          >
            <MicroTopic title="কাজ কাকে বলে — সরণ ছাড়া কাজ নেই">
            <p>
              দেয়ালে যত জোরেই ধাক্কা দাও, দেয়াল না সরলে পদার্থবিজ্ঞানে তোমার কাজ{" "}
              <Mark>শূন্য</Mark>। কাজ হতে হলে বলের দিকে বস্তুর সরণ হতেই হবে।
            </p>
            <p>
              বল সরণের দিকে না হলে? বলের শুধু <Mark>সরণের দিকের উপাংশটুকুই</Mark>{" "}
              কাজ করে। ট্রলি টানার ছবিটা মনে করো — দড়ি কোণে টানলে F-এর F·cosθ
              অংশটা ট্রলিকে এগিয়ে নেয়, F·sinθ অংশটা শুধু ট্রলিকে হালকা করে।
            </p>
            </MicroTopic>
            <MicroTopic title="চিহ্নের খেলা — কাজ ধনাত্মক, শূন্য, না ঋণাত্মক">
            <p>চিহ্নের খেলা (MCQ-তে সবচেয়ে বেশি আসে):</p>
            <p>
              · θ &lt; 90° → কাজ <b>ধনাত্মক</b> (বল সাহায্য করছে)
              <br />· θ = 90° → কাজ <b>শূন্য</b> (যেমন বৃত্তপথে কেন্দ্রমুখী বল, মাথায়
              বোঝা নিয়ে হাঁটা)
              <br />· θ &gt; 90° → কাজ <b>ঋণাত্মক</b> (ব্রেকের ঘর্ষণ, ওপরে উঠতে
              অভিকর্ষ)
            </p>
            </MicroTopic>
            <MicroTopic id="s1-units" title="একক ও মাত্রা — MCQ-এর জন্য">
            <p>
              <b>একক ও মাত্রা</b> — MCQ-তে আসে। কাজের মাত্রা [W] =
              ML²T⁻²। ক্ষমতার [P] = ML²T⁻³। স্প্রিং ধ্রুবকের [k] = MT⁻²। CGS
              পদ্ধতিতে কাজের একক erg (1 J = 10⁷ erg)। অভিকর্ষীয় এককে বল মাপা
              হয় kg-wt-এ: <Mark>1 kg-wt = 9.8 N</Mark>। কাজের অভিকর্ষীয়
              একক kg·m। কোনটি শক্তির একক <i>নয়</i> — এমন প্রশ্ন এলে মনে রাখো।
              N·m, W·s, kW-h, eV — সবই শক্তির একক। কিন্তু kg·m·s⁻¹ নয়। ওটা
              ভরবেগের একক।
            </p>
            </MicroTopic>
            <MicroTopic title="ভেক্টরে কাজ — ডট প্রোডাক্ট">
            <Tip>
              ভেক্টরে বল ও সরণ দিলে W = F⃗·s⃗ ধরো। î·î = 1, কিন্তু î·ĵ = 0। তাই লম্ব উপাংশগুলো
              নিজে থেকেই বাদ পড়ে। দুই বিন্দুর অবস্থান দিলে আগে সরণ বের করো:
              s⃗ = r⃗₂ − r⃗₁। উল্টো প্রশ্নও আসে। cosθ = (F⃗·s⃗)/(Fs) ধরে কোণ বের
              করতে হয়।
            </Tip>
            </MicroTopic>
            <MicroTopic title="লিফট ও টানের কাজ">
            <Tip>
              সুতায় ঝুলিয়ে তুললে বা লিফটে তুললে টান বদলে যায়। ওপরে
              উঠতে T = m(g + a)। নামতে T = m(g − a)। টানের কাজ = T × সরণ।
              নামার সময় সরণ টানের বিপরীতে। তাই টানের কাজ ঋণাত্মক।
            </Tip>
            </MicroTopic>
            <Warn>
              θ সবসময় বল ও সরণের <b>মধ্যের</b> কোণ — অনুভূমিকের সঙ্গে কোণ নয়।
              উদ্দীপকের ছবিটা ভালো করে দেখে নাও।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s1" />
          </div>
          <div className="space-y-5">
            <FormulaLab
              id="lab-work"
              formula="W = F · s · cosθ"
              rows={[
                {
                  sym: "W",
                  meaning:
                    "কৃতকাজ (Work)। একক Joule (J)। স্কেলার রাশি, তবে চিহ্ন থাকতে পারে",
                  effect: "চিহ্ন দেখে বোঝা যায় শক্তি বাড়ল না কমল।",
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
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("work"))}টি প্রশ্ন ট্যাগ করা আছে। কোণের চিহ্ন, ডট প্রোডাক্ট আর একক-মাত্রার প্রশ্ন এখান থেকেই আসে।`}
          links={[
            topicLink("work"),
            { href: "/physics/work-power-energy/questions#bank-ka", label: "জ্ঞানমূলক ভান্ডার →" },
          ]}
        />

        {/* ---------------- S2 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s2">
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
            <MicroTopic
              title="নিট কাজ — সব বলের কাজের যোগ"
              seeAlso={{
                href: "#sim-work",
                label: "Work সিমুলেশনে ঘর্ষণ চালু করে এই হিসাবটাই দেখো",
              }}
            >
            <p>
              একটা বস্তুর ওপর একসঙ্গে অনেক বল কাজ করতে পারে। টান, ঘর্ষণ, ওজন — এমন সব বল।
              প্রতিটা বলের কাজ <Mark>আলাদা করে হিসাব করে যোগ</Mark> করলেই নিট
              কাজ পাবে। ওপরের Work Simulation-এ ঘর্ষণ চালু করলে এই হিসাবটাই দেখতে পাবে।
            </p>
            <p>
              নিট কাজের একটা সহজ সম্পর্ক আছে:{" "}
              <Mark>নিট কাজ = গতিশক্তির পরিবর্তন</Mark>। এটাই কাজ-শক্তি উপপাদ্য।
            </p>
            <p>
              এটা কোথায় লাগে? ব্রেক করে গাড়ি থামাতে (ঘর্ষণের কাজ = হারানো KE)। হাতুড়ি
              দিয়ে পেরেক ঢোকাতে (KE = F·s)। গুলি তক্তা ভেদ করতেও। সব জায়গায় একই সূত্র।
            </p>
            </MicroTopic>
            <MicroTopic id="s2-stop" title="থামা ও ঢুকে যাওয়ার কৌশল">
            <p>
              <b>থামা ও ঢুকে যাওয়ার দুটো বাড়তি কৌশল</b> (ভর্তি পরীক্ষায় প্রায়ই আসে):
              (১) ধ্রুব বাধায় বেগ <i>অর্ধেক</i> হারালে KE থাকে মাত্র ¼। অর্থাৎ
              ¾ হারিয়ে গেছে। কাজ পথের সমানুপাতিক। তাই বাকি থামতে লাগবে আগের
              পথের মাত্র ⅓। (২) ওপর থেকে পড়ে বস্তু কাদা/মাটিতে d গভীরে ঢুকলে
              অভিকর্ষ ওই ঢোকার সময়ও কাজ করে। তাই সমীকরণটা{" "}
              <Mark>mg(h + d) = F·d</Mark> — শুধু h নিলে উত্তর ছোট হবে। বাধা
              kg-wt-এ দেওয়া থাকলে আগে 9.8 দিয়ে গুণ করে Newton বানিয়ে নাও।
            </p>
            </MicroTopic>
            <MicroTopic title="ঢাল বেয়ে নামার সময় ব্রেক">
            <p>
              ঢাল বেয়ে নামার সময় ব্রেক করলেও একই উপপাদ্য। তবে এখানে দুটো শক্তি
              খরচ হয়: F·s = ½mv² + mg·s·sinθ। শুধু ½mv² ধরলে বাধাদানকারী বল
              ছোট আসবে। ঢালের হিসাব নোট ৬-এ আছে।
            </p>
            </MicroTopic>
            <Tip>
              বস্তু থেমে গেলে ΔK = −½mv²। "থামাতে কত কাজ লাগবে" মানেই আদি KE-টাই
              উত্তর।
            </Tip>
            <Warn>
              ঘর্ষণের কাজ লিখতে ভুলো না। ঘর্ষণ থাকলে শুধু প্রযুক্ত বলের কাজকে নিট
              কাজ ধরলে পুরো CQ ভুল হবে।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s2" />
          </div>
          <FormulaLab
            id="lab-net-work"
            formula="W(net) = ΔK = ½mv² − ½mu²"
            rows={[
              {
                sym: "W(net)",
                meaning: "সব বলের কাজের যোগফল (ঘর্ষণসহ)",
                effect: "ধনাত্মক হলে বস্তুর গতি বাড়ে। ঋণাত্মক হলে গতি কমে।",
              },
              {
                sym: "u",
                meaning: "আদি বেগ (initial speed), m/s",
                effect: "u = 0 (স্থির থেকে শুরু) হলে সূত্রটা দাঁড়ায় W = ½mv²।",
              },
              {
                sym: "v",
                meaning: "শেষ বেগ (final speed), m/s",
                effect: "v বের করতে দুই পাশে বর্গমূল নাও — v = √(u² + 2W/m)।",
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
              মিলিয়ে দেখো।
            </p>
          </FormulaLab>
        </SectionGrid>

        <QuestionJump
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("net-work"))}টি প্রশ্ন ট্যাগ করা আছে। থামা আর ঢুকে যাওয়ার হিসাব দিয়েই এই উপপাদ্য যাচাই হয়। বেশিরভাগই ভর্তি পরীক্ষার প্রশ্ন।`}
          links={[
            topicLink("net-work"),
            { href: "/physics/work-power-energy/questions#bank-math-admission", label: "ভর্তি গাণিতিক →" },
          ]}
        />

        {/* ---------------- S3 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s3">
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
            <MicroTopic
              title="গতিশক্তি কাকে বলে — বেগের বর্গের খেলা"
              seeAlso={{
                href: "#sim-energy",
                label: "Energy সিমুলেশনে KE বাড়তে-কমতে দেখো",
              }}
            >
            <p>
              চলন্ত বস্তু থামার আগে যতটা কাজ করতে পারে, সেটাই তার গতিশক্তি।
              হাতুড়ি জোরে মারলে পেরেক বেশি ঢোকে। কারণ বেগ বাড়লে KE বাড়ে{" "}
              <Mark>বর্গ হারে</Mark>।
            </p>
            <p>
              মনে রাখো: বেগ ২ গুণ → KE <b>৪ গুণ</b>; বেগ ৩ গুণ
              → KE <b>৯ গুণ</b>। একটা গুলি একটা তক্তা ভেদ করতে পারলে দ্বিগুণ বেগে সে ভেদ
              করবে ৪টা তক্তা।
            </p>
            </MicroTopic>
            <MicroTopic title="ভরবেগের সঙ্গে সম্পর্ক — K = P²/2m">
            <p id="s3-momentum" className="scroll-mt-24">
              ভরবেগের সঙ্গে সম্পর্কটাও বোর্ডে আসে: K = P²/2m। দুটো বস্তুর ভরবেগ সমান
              হলে <Mark>হালকাটার KE বেশি</Mark>। কারণ ভাগের নিচে m আছে।
            </p>
            </MicroTopic>
            <MicroTopic id="s3-two-body" title="দুই বস্তু — ভরবেগ সংরক্ষিত, KE নয়">
            <p>
              দুই বস্তুর ক্ষেত্রে (স্প্রিং ছেড়ে দেওয়া, ধাক্কা, ভর ফেলে দেওয়া)
              বাইরের বল না থাকলে <Mark>মোট ভরবেগ সংরক্ষিত</Mark> থাকে:
              m₁v₁ = m₂v₂। কিন্তু KE সংরক্ষিত <i>নয়</i>। ধাক্কায় KE কমে যায়।
              স্প্রিং ছাড়লে জমানো শক্তি দুই বস্তুতে ভাগ হয়। ভাগটা হয় উল্টো অনুপাতে।
              হালকাটা পায় বেশি গতি, বেশি KE (K₁/K₂ = m₂/m₁)। K = P²/2m দিয়েই
              এটা বোঝা যায়। কারণ দুজনের P সমান।
            </p>
            </MicroTopic>
            <Tip>
              KE কখনো ঋণাত্মক হয় না — m-ও ধনাত্মক, v²-ও ধনাত্মক। অনুধাবনমূলক প্রশ্নে
              এটাই উত্তরের মূল লাইন।
            </Tip>
            <Tip>
              লেখচিত্রের প্রশ্ন এলে: K বনাম P-এর লেখ <b>পরাবৃত্ত</b> (K ∝ P²)।
              KE–t লেখ দিলে প্রতিটি মোড়ে v = √(2K/m) বের করো। তারপর ধাপে ধাপে
              a = Δv/Δt বের করো। দূরত্ব = গড় বেগ × সময়।
            </Tip>
            <Warn>
              "KE ৪ গুণ হয়েছে" আর "KE ৪০০% বেড়েছে" এক কথা নয় — বৃদ্ধি = ৩০০%।
              শতকরার প্রশ্নে এই ফাঁদটা বারবার আসে।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s3" />
          </div>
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
                effect: "ভুলে গেলে উত্তর দ্বিগুণ হয়ে যাবে।",
              },
              {
                sym: "v²",
                meaning: "বেগের বর্গ",
                effect: "v সামান্য বদলালেও K অনেকটা বদলে যায়।",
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
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("kinetic"))}টি প্রশ্ন ট্যাগ করা আছে। বেগের বর্গের হিসাব আর K = P²/2m সম্পর্ক বোর্ডে প্রায়ই আসে।`}
          links={[
            topicLink("kinetic"),
            { href: "/physics/work-power-energy/questions#bank-kha", label: "অনুধাবনমূলক ভান্ডার →" },
          ]}
        />

        {/* ---------------- S4 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s4">
          <NotePanel
            id="s4"
            step="নোট ৪ · স্প্রিং (ELASTIC / SPRING ENERGY)"
            title="স্প্রিংয়ে শক্তি জমে — বাড়ে x² হারে"
            prev={{ href: "#s3", label: "গতিশক্তি" }}
            next={{ href: "#s5", label: "বিভব শক্তি ও নিত্যতা" }}
            related={{
              href: "#s8",
              label: "স্প্রিং বল সংরক্ষণশীল — প্রমাণের আইডিয়া নোট ৮-এ",
            }}
          >
            <MicroTopic title="প্রত্যায়নী বল — F = −kx">
            <p>
              স্প্রিং টানলে সে আগের অবস্থায় ফিরতে চায়। এই বলটাই প্রত্যায়নী বল
              (restoring force)। এটা সবসময় প্রসারণের <Mark>বিপরীত দিকে</Mark> কাজ করে। তাই
              সূত্রে মাইনাস: F = −kx।
            </p>
            </MicroTopic>
            <MicroTopic title="শক্তি কেন ½kx²">
            <p>
              শক্তি কেন ½kx²? স্প্রিং টানার সময় বল শূন্য থেকে kx পর্যন্ত{" "}
              <i>ধীরে ধীরে</i> বাড়ে। তাই গড় বল = অর্ধেক। গড় বল × সরণ = ½kx × x =
              ½kx²। ত্রিভুজের ক্ষেত্রফল দিয়েও একই উত্তর পাওয়া যায়। ক্যালকুলাস লাগে না।
            </p>
            </MicroTopic>
            <MicroTopic id="s4-join" title="k বের করা, স্প্রিং জোড়া দেওয়া ও কাটা">
            <p>
              k বের করার সহজ পথ: জানা ভর ঝুলিয়ে প্রসারণ মাপো। k = mg/x। দুটি স্প্রিং
              জুড়লে নিয়মটা এমন: পাশাপাশি (সমান্তরাল) থাকলে k যোগ হয়। একটার পর একটা (শ্রেণি) থাকলে 1/k
              যোগ হয়। এটা রোধের ঠিক উল্টো। আর স্প্রিং <b>কেটে ছোট</b> করলে
              প্রতিটি কুণ্ডলীকে আগের চেয়ে বেশি টানতে হয়। তাই ছোট স্প্রিংয়ের k
              বড় হয়। ঠিক অর্ধেক কাটলে k দ্বিগুণ।
            </p>
            </MicroTopic>
            <MicroTopic title="লেখচিত্র থেকে k পড়া">
            <p>
              লেখ থেকেও k পড়া যায়: F–x লেখের <b>ঢালই</b> k। U–x লেখ পরাবৃত্ত।
              যেকোনো একটা বিন্দু জানলে k = 2U/x²।
            </p>
            </MicroTopic>
            <MicroTopic
              id="s4-practical"
              title="ব্যবহারিক: স্প্রিংয়ের বিভব শক্তি মাপা"
              seeAlso={{
                href: "#sim-spring",
                label: "সিমে একই হিসাবটা মিলিয়ে দেখো — k আর x বদলে U দেখো",
              }}
            >
            <p>
              ব্যবহারিক পরীক্ষায় ঠিক এই কাজটাই আসে: ভর ঝুলিয়ে প্রসারণ মেপে
              স্প্রিংয়ে জমানো বিভব শক্তি বের করা। কৌশলটা সহজ — ঝুলন্ত ভরের{" "}
              <Mark>ওজনই টান বল</Mark>, F = mg। তাই U = ½kx²-কে এখানে লেখা যায়{" "}
              <b>U = ½Fl = ½mgl</b>। k না মেপেও শুধু ভর আর প্রসারণ দিয়েই U
              পাওয়া যায়।
            </p>
            <p>
              <b>যন্ত্রপাতি:</b> পরীক্ষার স্প্রিং, মিলিমিটার দাগকাটা স্কেল ও
              সূচক কাঁটা, হুকসহ ভর-ঝুলানি, 0.05 kg করে বাড়ানো যায় এমন
              বাটখারা, আর স্প্রিং ঝুলানোর দৃঢ় অবলম্বন।
            </p>
            <p>
              <b>কীভাবে করবে:</b> (১) স্প্রিং খাড়া ঝুলিয়ে সোজা রাখার জন্য নিচে
              একটা ছোট স্থির ভর ঝুলিয়ে দাও — এই ভর হিসাবের বাইরে থাকবে; স্কেলে
              সূচকের এই অবস্থানটাই শূন্য-পাঠ। (২) এবার 0.05 kg করে ভর বাড়িয়ে
              0.25 kg পর্যন্ত যাও; প্রতিবার দোলন থেমে গেলে সূচকের পাঠ নাও।
              (৩) তারপর একই ধাপে ভর কমিয়ে আবার পাঠ নাও। (৪) প্রতিটি ভরের জন্য
              বাড়ানো ও কমানোর দুই পাঠের গড় থেকে শূন্য-পাঠ বাদ দিলেই প্রসারণ
              l। (৫) প্রতিটি সারিতে U = ½mgl বসিয়ে হিসাব করো।
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-line bg-cream-2 px-2 py-1 text-left">ভর m (kg)</th>
                    <th className="border border-line bg-cream-2 px-2 py-1 text-left">গড় প্রসারণ l (cm)</th>
                    <th className="border border-line bg-cream-2 px-2 py-1 text-left">U = ½mgl (×10⁻³ J)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["0.05", "1.0", "2.45"],
                    ["0.10", "2.0", "9.80"],
                    ["0.15", "3.0", "22.05"],
                    ["0.20", "4.0", "39.20"],
                    ["0.25", "5.0", "61.25"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      <td className="border border-line px-2 py-1 font-mono">{r[0]}</td>
                      <td className="border border-line px-2 py-1 font-mono">{r[1]}</td>
                      <td className="border border-line px-2 py-1 font-mono">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-navy/75">
              নমুনা ছক — k = 49 N/m-এর একটা স্প্রিং ধরে হিসাব করা। দেখো, ভর
              দ্বিগুণ হলে l দ্বিগুণ, কিন্তু U হয় চার গুণ — কারণ U বাড়ে l²
              হারে।
            </p>
            <p>
              <b>লেখচিত্রে দুই পড়া:</b> একই তথ্য থেকে F–l লেখ আঁকলে সরলরেখা
              পাবে — তার <b>ঢালই k</b>। আর U–l লেখ হবে মূলবিন্দু দিয়ে যাওয়া
              পরাবৃত্ত; এই লেখ থেকে যেকোনো প্রসারণের U সরাসরি পড়া যায়। আর
              F–l লেখের নিচের ত্রিভুজের <b>ক্ষেত্রফলই U</b> — ½Fl সূত্রটার
              ছবি এটাই।
            </p>
            <p>
              <b>সতর্কতা:</b> স্থিতিস্থাপক সীমার বাইরে ভর ঝুলিয়ো না — স্প্রিং
              স্থায়ীভাবে বেঁকে গেলে সব পাঠ ভুল হবে। সূচক কাঁটা যেন স্কেলের
              গায়ে ঘষা না খায়, স্প্রিং যেন কোনো কিছুর সঙ্গে ছোঁয়া না লাগে,
              আর পাঠ নেবে বস্তু পুরোপুরি স্থির হলে।
            </p>
            </MicroTopic>
            <Tip>
              স্প্রিং ছেড়ে দিলে জমানো শক্তি KE হয়: ½kx² = ½mv²। CQ-তে "সাম্যাবস্থানে
              বেগ কত" মানেই এই সমীকরণ।
            </Tip>
            <Tip>
              স্প্রিং-ভরের দোলনকাল T = 2π√(m/k)। খেয়াল করো, এতে g <b>নেই</b>।
              তাই জায়গা বদলালে (মেরু ↔ বিষুবরেখা) দোলনকাল বদলায় না। বদলায় শুধু
              স্থির অবস্থার প্রসারণ mg/k।
            </Tip>
            <Warn>
              একক খেয়াল করো। x প্রায়ই cm-এ দেওয়া থাকে। m-এ না বদলে হিসাব করলে উত্তর ১০,০০০
              গুণ ভুল হবে।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s4" />
          </div>
          <div className="space-y-5">
            <FormulaLab
              id="lab-spring"
              formula="F = −kx · U = ½ k x²"
              rows={[
                {
                  sym: "k",
                  meaning:
                    "স্প্রিং ধ্রুবক (spring constant)। একক N/m। স্প্রিং কতটা শক্ত, তার মাপ",
                  effect:
                    "k বড় হলে একই x-এ বলও বেশি, শক্তিও বেশি। k দ্বিগুণ → U দ্বিগুণ।",
                },
                {
                  sym: "x",
                  meaning: "স্বাভাবিক অবস্থা থেকে প্রসারণ/সংকোচন, একক m",
                  effect: "x দ্বিগুণ → F দ্বিগুণ। কিন্তু U চার গুণ (x²)।",
                },
                {
                  sym: "− (মাইনাস)",
                  meaning:
                    "বলটা সরণের বিপরীতে। স্প্রিং সবসময় আগের অবস্থায় ফিরতে চায়",
                  effect: "শক্তির হিসাবে মাইনাসটা আসে না। কারণ U-তে x² আছে।",
                },
                {
                  sym: "½",
                  meaning: "গড় বলের অর্ধেক। বল 0 থেকে kx পর্যন্ত বাড়ে বলে",
                  effect: "U = Fx লিখলে দ্বিগুণ উত্তর আসবে; ঠিকটা U = ½Fx।",
                },
              ]}
            />
            <SpringSim />
          </div>
        </SectionGrid>

        <QuestionJump
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("spring"))}টি প্রশ্ন ট্যাগ করা আছে। স্প্রিংয়ের CQ আর স্প্রিং নিয়ে অনুধাবনমূলক প্রশ্ন এখান থেকে আসে।`}
          links={[
            topicLink("spring"),
            { href: "/physics/work-power-energy/questions#bank-cq", label: "সৃজনশীল CQ →" },
          ]}
        />

        {/* ---------------- S5 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s5">
          <NotePanel
            id="s5"
            step="নোট ৫ · বিভব শক্তি ও শক্তির নিত্যতা"
            title="উচ্চতা মানেই জমানো শক্তি — পড়লে সেটা গতিশক্তি হয়"
            prev={{ href: "#s4", label: "স্প্রিং" }}
            next={{ href: "#s6", label: "হেলানো তল" }}
            related={{
              href: "#s3",
              label: "এখানকার PE পড়ে গিয়ে নোট ৩-এর KE হয়",
            }}
          >
            <MicroTopic id="s5-forms" title="শক্তির প্রকারভেদ ও রূপান্তর — বড় ছবিটা">
            <p>
              এই নোটে ঢোকার আগে ছবিটা পরিষ্কার করো। শক্তি একটাই জিনিস, কিন্তু
              থাকে নানা রূপে:{" "}
              <Mark>
                যান্ত্রিক, তাপ, আলোক, শব্দ, বিদ্যুৎ, রাসায়নিক, চৌম্বক ও
                পারমাণবিক
              </Mark>
              । এই অধ্যায়ের হিসাব শুধু যান্ত্রিক শক্তি নিয়ে — তার আবার দুই
              রূপ: গতির জন্য গতিশক্তি, আর অবস্থানের জন্য বিভব শক্তি।
            </p>
            <p>
              সবচেয়ে বড় কথাটা: শক্তি <b>তৈরি হয় না, ধ্বংসও হয় না</b> — শুধু
              এক রূপ থেকে আরেক রূপে যায়। একেই বলে শক্তির রূপান্তর।
              জলবিদ্যুৎ কেন্দ্রে উঁচু পানির বিভব শক্তি পড়তে পড়তে গতিশক্তি
              হয়, তা টারবাইন ঘুরিয়ে শেষে বিদ্যুৎ শক্তি। বৈদ্যুতিক পাখায়
              উল্টো পথ: বিদ্যুৎ শক্তি বাতাসের গতিশক্তি হয়, সঙ্গে কিছু শব্দ
              আর তাপ।
            </p>
            <p>
              এই অধ্যায়ের প্রায় প্রতিটা হিসাবই আসলে একটা রূপান্তরের হিসাব:
              পড়ন্ত বস্তুতে বিভব → গতি, স্প্রিং ছাড়লে বিভব → গতি, আর ঘর্ষণে
              যান্ত্রিক → তাপ। তাই ঘর্ষণ থাকলে আমরা বলি "যান্ত্রিক শক্তি কমে
              গেছে" — শক্তি হারায়নি, রূপ বদলে তাপ হয়ে গেছে।
            </p>
            <p>
              MCQ-এর ফাঁদটা চিনে রাখো: "কোনটি শক্তির প্রকারভেদ নয়" ধরনের
              প্রশ্নে শব্দের খেলা থাকে — তালিকায় <b>পারমাণবিক</b> শক্তি আছে,
              কিন্তু "আণবিক শক্তি" নামে আলাদা কোনো প্রচলিত রূপ নেই।
            </p>
            </MicroTopic>
            <MicroTopic title="বিভব শক্তি — উচ্চতায় জমানো শক্তি">
            <p>
              বস্তুকে ওপরে তুলতে অভিকর্ষের বিরুদ্ধে যে কাজ করো, সেটা হারিয়ে যায় না।
              বস্তুর ভেতর <Mark>বিভব শক্তি (PE) হয়ে জমা</Mark> থাকে। ছেড়ে দিলে
              সেটা গতিশক্তি হয়ে ফিরে আসে। পাইলিংয়ের হাতুড়ি আর জলবিদ্যুৎ — দুটোতেই এই
              জমানো শক্তি কাজ করে।
            </p>
            <p>
              মূল কথাটা হলো:{" "}
              <Mark>মোট যান্ত্রিক শক্তি E = PE + KE ধ্রুব থাকে</Mark> (ঘর্ষণ না
              থাকলে)। ওপরে PE বেশি, KE কম। নিচে উল্টোটা। যোগফল সব জায়গায় এক।
            </p>
            </MicroTopic>
            <MicroTopic title="CQ-এর ঘ-তে নিত্যতা যাচাই">
            <p>
              CQ-এর ঘ অংশে এভাবে করো: দুটো বিন্দুতে E হিসাব করো। সমান হলে "নিত্যতা
              মেনেছে"। কম হলে "ঘর্ষণে শক্তি গেছে"।
            </p>
            </MicroTopic>
            <MicroTopic title="ছুড়ে দিলে — আদি বেগ থাকলে">
            <p>
              ছেড়ে না দিয়ে <b>ছুড়ে দিলে</b>: আদি বেগ v₀ থাকলে ভূমিতে
              KE = ½mv₀² + mgh। যেকোনো বিন্দুতে বেগ বের করতে দুই উপাংশ লাগে:
              v² = v<sub>x</sub>² + v<sub>y</sub>² (অনুভূমিক উপাংশ কখনো বদলায়
              না)। আর প্রশ্নটা যদি <i>উচ্চতা</i> দিয়ে না এসে <i>সময়</i> দিয়ে
              আসে, তাহলে t সেকেন্ডে পড়া দূরত্ব ½gt²। বেগ v = gt। বাকি উচ্চতা
              H − ½gt² ধরে PE বের করো। KE = E − PE।
            </p>
            </MicroTopic>
            <MicroTopic id="s5-bounce" title="বল বাউন্স করলে">
            <p>
              বল <b>বাউন্স</b> করলে যত উঁচুতে ফিরে ওঠে, যান্ত্রিক শক্তি থাকে
              ঠিক সেই অনুপাতে। হারানো অংশ = mg × (আদি উচ্চতা − ফেরার
              উচ্চতা)। এতে শক্তির নিত্যতা ভাঙে না। যান্ত্রিক শক্তি কমেছে ঠিকই।
              কিন্তু হারানো অংশ আঘাতের শব্দ ও তাপে গেছে। <i>মোট</i> শক্তি
              একই আছে।
            </p>
            </MicroTopic>
            <MicroTopic id="s5-com" title="ভারকেন্দ্র — বিস্তৃত বস্তুর PE">
            <p>
              বিস্তৃত বস্তুর PE মাপতে হয় <b>ভারকেন্দ্র</b> দিয়ে। মিটার স্কেল
              খাড়া করলে ওপরের মাথা 1 m উঠলেও ভারকেন্দ্র ওঠে প্রায় 0.5 m।
              কাজও সেই অনুযায়ী হবে। ইট ওল্টানো বা সাজানোর প্রশ্নেও একই নিয়ম:
              কাজ = mg × ভারকেন্দ্রের ওঠা। কুয়ার পানির "গভীরতার অর্ধেক"
              (নোট ৭) এই ধারণা থেকেই আসে।
            </p>
            </MicroTopic>
            <MicroTopic
              id="s5-shm"
              title="সরল ছন্দিত গতি — দোলনেও শক্তি শুধু রূপ বদলায়"
              seeAlso={{
                href: "#sim-shm",
                label: "সিমে দোলনটা চালিয়ে U আর K-এর বদল দেখো",
              }}
            >
            <p>
              স্প্রিংয়ে বাঁধা ভরের দুলতে থাকা গতিকে বলে সরল ছন্দিত গতি
              (SHM)। এখানেও বলটা F = −kx — সাম্যাবস্থানের দিকে টানে, সরণের
              সমানুপাতে। তাই শক্তির হিসাবটা নোট ৪-এর স্প্রিং আর এই নোটের
              নিত্যতা মিলিয়েই হয়; আলাদা কিছু মুখস্থ করতে হয় না।
            </p>
            <p>
              বিস্তার A হলে মোট শক্তি <Mark>E = ½kA² — পুরো দোলনে ধ্রুব</Mark>।
              দুই প্রান্তে (x = ±A) বস্তু মুহূর্তের জন্য থামে: সব শক্তি তখন
              বিভব, K = 0। সাম্যাবস্থান (x = 0) পেরোনোর সময় বিভব শূন্য, সব
              শক্তি গতিশক্তি — বেগও তখন সর্বোচ্চ, v = ωA। মাঝের যেকোনো
              বিন্দুতে দুটোই থাকে, ভাগাভাগি করে।
            </p>
            <p>
              যেকোনো সরণ x-এ বেগ: <b>v = ω√(A² − x²)</b>, যেখানে ω = √(k/m)।
              আর একটা প্রিয় বিন্দু মনে রাখো: x = A/√2-তে K আর U ঠিক সমান —
              প্রতিটা মোট শক্তি E-এর অর্ধেক।
            </p>
            </MicroTopic>
            <Tip id="s5-pattern">
              একটা প্যাটার্ন মনে রাখো: KE = PE হয় y = h/2-তে। KE = 2×PE হয় y = h/3-তে।
              সাধারণভাবে KE = n×PE হয় y = h/(n+1)-তে।
            </Tip>
            <Warn>
              PE কোন তল থেকে মাপছো, সেটা বলতে হয়। টেবিলের ওপরের বস্তুর PE টেবিলের
              সাপেক্ষে শূন্য। কিন্তু মাটির সাপেক্ষে নয়। তবে ΔPE সব তলেই এক।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s5" />
          </div>
          <div className="space-y-5">
            <FormulaLab
              id="lab-pe"
              formula="U = m g h · E = U + K = ধ্রুব"
              rows={[
                {
                  sym: "U",
                  meaning: "অভিকর্ষজ বিভব শক্তি (gravitational PE), একক J",
                  effect: "h দ্বিগুণ → U দ্বিগুণ। স্প্রিংয়ের x²-এর সঙ্গে গুলিয়ো না।",
                },
                {
                  sym: "m",
                  meaning: "ভর, kg",
                  effect: "পড়ার বেগে m কেটে যায়, কিন্তু শক্তিতে m থাকে।",
                },
                {
                  sym: "g",
                  meaning:
                    "অভিকর্ষজ ত্বরণ, 9.8 m/s²। উদ্দীপকে 10 দেওয়া থাকলে সেটাই নেবে",
                  effect: "উদ্দীপকের দেওয়া মানই ব্যবহার করবে।",
                },
                {
                  sym: "h",
                  meaning: "প্রসঙ্গ তল থেকে উচ্চতা, m",
                  effect: "h কমলে U কমে। কমে যাওয়া অংশটাই KE হয়ে যায়।",
                },
              ]}
            />
            <EnergySim />
            <FormulaLab
              id="lab-shm"
              formula="E = ½ k A² · v = ω√(A² − x²)"
              rows={[
                {
                  sym: "E",
                  meaning:
                    "দোলকের মোট শক্তি — বিস্তারের বর্গের সমানুপাতিক, পুরো দোলনে ধ্রুব",
                  effect:
                    "হিসাব: k = 20 N/m, A = 10 cm → E = ½ × 20 × 0.10² = 0.10 J। A দ্বিগুণ হলে E চার গুণ।",
                },
                {
                  sym: "A",
                  meaning: "বিস্তার (amplitude) — সাম্যাবস্থান থেকে সর্বোচ্চ সরণ, m",
                  effect: "প্রান্তে (x = ±A) সব শক্তি বিভব, বেগ শূন্য।",
                },
                {
                  sym: "ω",
                  meaning: "কৌণিক কম্পাঙ্ক ω = √(k/m), একক rad/s",
                  effect:
                    "m = 0.5 kg, k = 20 N/m → ω = 6.32 rad/s। k বেশি বা m কম হলে দোলন দ্রুত হয়।",
                },
                {
                  sym: "v",
                  meaning: "সরণ x-এ বেগ: v = ω√(A² − x²)",
                  effect:
                    "x = 6 cm-এ v = 6.32 × √(0.10² − 0.06²) = 0.51 m/s; তখন U = 0.036 J, K = 0.064 J। সাম্যাবস্থানে v সর্বোচ্চ = ωA = 0.63 m/s।",
                },
              ]}
            />
            <ShmSim />
          </div>
        </SectionGrid>

        <QuestionJump
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("potential"))}টি প্রশ্ন ট্যাগ করা আছে। এটা অধ্যায়ের সবচেয়ে বড় টপিক। পড়ন্ত বস্তুর CQ আর PE↔KE অনুপাতের প্রশ্ন এই প্যাটার্নে আসে।`}
          links={[
            topicLink("potential"),
            { href: "#cq", label: "এই পেজের CQ অনুশীলন ৩ →" },
          ]}
        />

        {/* ---------------- S6 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s6">
          <NotePanel
            id="s6"
            step="নোট ৬ · হেলানো তল (INCLINED PLANE)"
            title="ঢাল বেয়ে ওঠা-নামা — উচ্চতাই আসল, পথ নয়"
            prev={{ href: "#s5", label: "বিভব শক্তি ও নিত্যতা" }}
            next={{ href: "#s7", label: "ক্ষমতা ও দক্ষতা" }}
            related={{ href: "#cq", label: "CQ ২-তে এই নোটের পূর্ণ প্রয়োগ" }}
          >
            <MicroTopic
              title="মূল কথা — উচ্চতাই আসল, পথ নয়"
              seeAlso={{ href: "#cq", label: "CQ ২-তে এই নোটের পূর্ণ প্রয়োগ দেখো" }}
            >
            <p>
              বোর্ড CQ-তে হেলানো তল প্রায়ই আসে। কথাটা আগেই বলে
              দিই — তল যত লম্বাই হোক, কাজ আর শেষ বেগ নির্ভর করে শুধু{" "}
              <Mark>উল্লম্ব উচ্চতা</Mark> h = L·sinθ-এর ওপর।
            </p>
            <p>
              নামার সময় ত্বরণ a = g·sinθ। ঘর্ষণ থাকলে a = g·sinθ − f/m। ওজনের
              বাকি উপাংশ mg·cosθ তলটাকে চাপ দেয়। কোনো কাজ করে না।
            </p>
            </MicroTopic>
            <MicroTopic title="তল সমান ভাগে ভাগ করা থাকলে">
            <p>
              তল সমান ভাগে ভাগ করা থাকলে (AB = BC = CD…) প্রতিটা বিন্দুর উচ্চতা
              অনুপাতে ভাগ করে নাও। ঘ অংশে দুই বিন্দুর মোট শক্তি মেলালেই রায় পাবে।
            </p>
            </MicroTopic>
            <MicroTopic title="ঘর্ষণ থাকলে">
            <p>
              ঘর্ষণ থাকলে ঘর্ষণ বল <Mark>f = μmg·cosθ</Mark>। কারণ তলের অভিলম্ব
              প্রতিক্রিয়া mg·cosθ। ঘর্ষণের কাজ W<sub>f</sub> = f ×
              তলের দৈর্ঘ্য। দুই বিন্দুর মোট শক্তির পার্থক্য ঠিক এই পরিমাণই
              হয়। সময়ের তুলনা এলে: নামার সময় t = √(2s/a)। শেষ বেগ মুক্ত
              পতনের সমান। তবু তলে <b>বেশি সময়</b>{" "}
              লাগে। কারণ পথ লম্বা, আর ত্বরণ কম।
            </p>
            </MicroTopic>
            <Tip id="s6-tip">
              পাদদেশের বেগ বের করার সবচেয়ে ছোট রাস্তা: v = √(2gh)। তলের
              দৈর্ঘ্য-কোণ লাগে না। শুধু h লাগে।
            </Tip>
            <Warn>
              কোণটা কোন দিক থেকে দেওয়া, দেখে নাও। অনুভূমিকের সঙ্গে, না উল্লম্বের সঙ্গে।
              ছবি দেখে নিশ্চিত হও। sin আর cos এখানেই বদলে যায়।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s6" />
          </div>
          <FormulaLab
            id="lab-incline"
            formula="W = m g s · sinα · a = g·sinα"
            rows={[
              {
                sym: "s·sinα",
                meaning: "তল বরাবর সরণ s-এর উল্লম্ব অংশ = আসল উচ্চতা h",
                effect: "s বাড়লেও sinα কমলে h একই থাকতে পারে। কাজও একই থাকে।",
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
                  "তল ঘর্ষণহীন। বস্তু ধ্রুব বেগে চলছে বা স্থির থেকে শুরু করেছে। এই অবস্থায় সূত্রটা খাটে",
                effect: "ঘর্ষণ থাকলে নিট বল থেকে f বাদ দিতে হয়।",
              },
            ]}
          />
        </SectionGrid>

        <QuestionJump
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("incline"))}টি প্রশ্ন ট্যাগ করা আছে। হেলানো তলের CQ-তে এই নোটের হিসাবই লাগে।`}
          links={[
            topicLink("incline"),
            { href: "#cq", label: "এই পেজের CQ অনুশীলন ২ →" },
          ]}
        />

        {/* ---------------- S7 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s7">
          <NotePanel
            id="s7"
            step="নোট ৭ · ক্ষমতা ও কর্মদক্ষতা (POWER & EFFICIENCY)"
            title="কাজ কতটা নয় — কত দ্রুত, সেটাই ক্ষমতা"
            prev={{ href: "#s6", label: "হেলানো তল" }}
            next={{ href: "#s8", label: "সংরক্ষণশীল বল" }}
            related={{ href: "#cq", label: "CQ ১-এ পাম্পের পূর্ণ হিসাব" }}
          >
            <MicroTopic title="ক্ষমতা কাকে বলে">
            <p>
              দুজন একই বোঝা একই ছাদে তুলল। দুজনের কাজ সমান। কিন্তু যে ৫ সেকেন্ডে তুলল, তার
              ক্ষমতা বেশি। <Mark>ক্ষমতা = কাজ ÷ সময়</Mark>। আর ধ্রুব বেগে চললে
              ক্ষমতার আরেক রূপ: P = F·v।
            </p>
            </MicroTopic>
            <MicroTopic title="কুয়ার পাম্প — তিন ধাপ ও তিন মোড়">
            <p id="s7-pump" className="scroll-mt-24">
              কুয়ার পাম্পের CQ-তে তিন ধাপ: (১) পানির ভর m = ρ × আয়তন, (২) ভারকেন্দ্র
              ওঠে <Mark>গভীরতার অর্ধেক</Mark>, (৩) P = mgh/t। দুটো পাম্প একসঙ্গে
              চললে ক্ষমতা যোগ হয়। সময় কমে। আরও তিনটে মোড় আছে। অর্ধেক খালি
              হওয়ার পর বাকি পানি আরও <i>নিচে</i> থাকে। বাকি অর্ধেকের
              ভারকেন্দ্র ওঠে গভীরতার ¾। তাই দ্বিতীয় অর্ধেকে সময় <b>বেশি</b>{" "}
              লাগে। সমান নয়। ট্যাংক কুয়ার মুখের ওপরে থাকলে মোট উত্তোলন =
              ভারকেন্দ্রের গভীরতা + ট্যাংকের উচ্চতা। আর পানি পাইপ দিয়ে বেগে
              ছিটকে বের হলে প্রতি কেজিতে শক্তি লাগে gh + ½v²। শুধু mgh নয়।
            </p>
            </MicroTopic>
            <MicroTopic id="s7-ladder" title="মই ও সিঁড়ির রায়">
            <p>
              <b>মই/সিঁড়ির রায়</b> (ঘ অংশে এভাবে লিখবে): দুটো মই-ই একই ছাদে ওঠে।
              তাই কাজ দুটোতেই সমান — mgh। কিন্তু তল বরাবর টানতে হয় mg·sinθ
              বল। লম্বা মইয়ে sinθ = h/L ছোট। তাই বল কম। <i>কষ্ট</i> কম।
              বিনিময়ে পথটা বেশি। অর্থাৎ "কোনটা সহজ" প্রশ্নের উত্তর কাজে নয়,
              <Mark>বলে</Mark>। সিঁড়ির ক্ষেত্রে h = ধাপের সংখ্যা × এক ধাপের
              উচ্চতা। ওঠার মানুষের সঙ্গে বোঝার ভরটাও যোগ হয়।
            </p>
            </MicroTopic>
            <MicroTopic title="দক্ষতা — কত দিলে, কত পেলে">
            <p>
              দক্ষতা (η) মানে: কত দিলে, কত পেলে। 100 J দিলে 80 J কাজ পেলে η =
              80%। বাকি 20 J তাপ/শব্দ হয়ে গেছে। হারায়নি। রূপ বদলেছে (নোট ৫-এর
              নিত্যতা)।
            </p>
            </MicroTopic>
            <Tip>
              এককগুলো হাতের কাছে রাখো: 1 HP = 746 W, 1 kW-h = 3.6 × 10⁶ J। HP-তে
              উত্তর চাইলে শেষে 746 দিয়ে ভাগ।
            </Tip>
            <Tip>
              উল্টো প্রশ্নও আসে। ক্ষমতা ও দক্ষতা জানা থাকলে পানির পরিমাণ
              m = η·P·t/(gh)। লিটার চাইলে kg-কেই লিটার ধরো। ইঞ্জিন কোনো
              বস্তুকে বেগ দিলে সময় t = ΔKE/(ηP)। আর দক্ষতা <i>ডেটা থেকে</i>{" "}
              বের করতে হলে: η = (mgh দিয়ে তাত্ত্বিক কাজ) ÷ (মোটরের দেওয়া
              শক্তি = rated P × t, কিংবা খরচ হওয়া বিদ্যুৎ × 3.6 × 10⁶ J)।
            </Tip>
            <Tip>
              ক্ষমতার ভেক্টর রূপটাও মনে রাখো: P = F⃗·v⃗। বল আর বেগ দুটোই
              ভেক্টরে দিলে ডট গুণফলই তাৎক্ষণিক ক্ষমতা।
            </Tip>
            <Warn>
              দক্ষতার দিকটা উল্টো করো না। কার্যকর = η × মোট। কিন্তু প্রয়োজনীয় মোট =
              কার্যকর ÷ η। কোনটা দেওয়া আছে, কোনটা চাওয়া — আগে সেটা ঠিক করো।
            </Warn>
          </NotePanel>
          </div>
          <NoteTools noteId="s7" />
          </div>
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
                    "বেগ বাড়লে একই বলে ক্ষমতা বাড়ে। তাই দ্রুতগামী গাড়ির ইঞ্জিন বড় হয়।",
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
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("power"))}টি প্রশ্ন ট্যাগ করা আছে। পাম্প ও কুয়ার CQ আর ক্ষমতার গাণিতিক সমস্যা এই টপিকের।`}
          links={[
            topicLink("power"),
            { href: "#cq", label: "এই পেজের CQ অনুশীলন ১ →" },
            { href: "/physics/work-power-energy/questions#bank-math-practice", label: "অনুশীলনী গাণিতিক →" },
          ]}
        />

        {/* ---------------- S8 ---------------- */}
        <SectionGrid>
          <div>
          <div data-note-body="s8">
          <NotePanel
            id="s8"
            step="নোট ৮ · সংরক্ষণশীল বল + বাকি ছোট্ট অংশগুলো"
            title="যে বল রাউন্ড-ট্রিপে কাজ শূন্য দেয়, সে-ই সংরক্ষণশীল"
            prev={{ href: "#s7", label: "ক্ষমতা ও দক্ষতা" }}
          >
            <MicroTopic
              title="সংরক্ষণশীল বলের পরীক্ষা — বদ্ধ পথে কাজ"
              seeAlso={{
                href: "#sim-spring",
                label: "স্প্রিং বল সংরক্ষণশীল — Spring সিমুলেশনে দেখো",
              }}
            >
            <p>
              পরীক্ষা একটাই: বস্তুটাকে এক চক্র ঘুরিয়ে আগের জায়গায় ফেরত আনো। কাজ{" "}
              <Mark>শূন্য হলে সংরক্ষণশীল</Mark> (অভিকর্ষ, স্প্রিং বল, তড়িৎ বল)। না হলে
              অসংরক্ষণশীল (ঘর্ষণ, সান্দ্র বল)।
            </p>
            <p>
              কেন এমন হয়? সংরক্ষণশীল বলের কাজ শুধু <b>শুরু ও শেষ অবস্থানের</b> ওপর
              নির্ভর করে। পথের ওপর নয়। ঘর্ষণের কাজ পথ যত লম্বা, তত বেশি। তাই ঘর্ষণ
              থাকলে যান্ত্রিক শক্তি কমে যায়। শক্তিটা তাপ হয়ে যায়। নোট ২ ও ৫-এর সঙ্গে মিলিয়ে
              পড়ো।
            </p>
            </MicroTopic>
            <MicroTopic title="ছোট্ট অংশ — ঘূর্ণন, পরিবর্তনশীল বল, মহাকর্ষ, দোলক">
            <p>
              <b>বাকি ছোট্ট কিন্তু প্রশ্ন-আসা অংশ:</b>
            </p>
            <p>
              · <b>ঘূর্ণন:</b> ঘুরন্ত বস্তুর কাজ W = τ·Δθ। গতিশক্তি K = ½Iω²। গড়িয়ে চলা
              বস্তুর K = ½Mv² + ½Iω²।
              <br />· <b>পরিবর্তনশীল বল:</b> বল বদলালে কাজ = F–x লেখচিত্রের নিচের
              ক্ষেত্রফল = ∫F dx। যেমন F(x) = 6x² + 2 হলে 0 থেকে 2 m পর্যন্ত
              কাজ = ∫₀²(6x² + 2)dx = [2x³ + 2x]₀² = 20 J। প্রান্তের বল × দূরত্ব
              দিলে ভুল উত্তর আসবে। লেখে ত্রিভুজ/ট্রাপিজিয়ামে ভাগ করে ক্ষেত্রফল
              যোগ করলেও একই ফল পাবে।
              <br />· <b>মহাকর্ষ বলের কাজ:</b> বস্তু r<sub>i</sub> থেকে r
              <sub>f</sub>-এ গেলে মহাকর্ষ বলের করা কাজ W = GMm(1/r<sub>f</sub> −
              1/r<sub>i</sub>)। রকেটের প্রশ্ন এখান থেকেই আসে। (বাইরের কেউ টেনে নিলে
              তার কাজের চিহ্ন হবে ঠিক উল্টো।) দূরে গেলে g ধ্রুব থাকে না। তাই
              সেখানে mgh সূত্রটা চলে না।
              <br />· <b>দোলক:</b> সর্বনিম্ন বিন্দুতে বেগ v = √(2g·Δh)। Δh = l(1 −
              cosθ)। আসলে এটা নোট ৫-এর নিত্যতাই। দোলনকাল T = 2π√(l/g)। সরল দোলক
              হতে হলে কোণ ছোট থাকতে হয় (প্রায় 10°-এর কম)। চিত্রে কোণ না দিয়ে
              খণ্ডের দৈর্ঘ্য দেওয়া থাকলে সেখান থেকেই উল্লম্ব পতন Δh বের করো।
            </p>
            </MicroTopic>
            <MicroTopic id="s8-loop" title="লুপ ও গড়ানো">
            <p>
              <b>লুপ ও গড়ানো</b> (বিশেষ গাণিতিকের দুটো প্যাটার্ন): বৃত্তাকার
              লুপের শীর্ষে টিকে থাকতে হলে অভিকেন্দ্র বল হিসেবে অন্তত ওজনটুকু
              লাগে — mg = mv²/R। নিত্যতার সঙ্গে মিলিয়ে পাওয়া যায়: লুপ শেষ
              করতে শুরুর উচ্চতা কমপক্ষে <Mark>h = 2.5R</Mark>। গড়িয়ে নামা
              বস্তুতে KE দুই ভাগে যায়: K = ½Mv² + ½Iω²। এখানে ω = v/R।
              নিরেট সিলিন্ডারের I = ½MR² বসালে পতনের বেগ হয় √(4gh/3)। শুধু
              ½Mv² ধরলে বেগ বেশি আসবে।
            </p>
            </MicroTopic>
            <Tip>
              "সংরক্ষণশীল বলের ক্ষেত্রেই বিভব শক্তি সংজ্ঞায়িত করা যায়" — এই এক লাইন
              অনেক অনুধাবনমূলক প্রশ্নের উত্তর।
            </Tip>
          </NotePanel>
          </div>
          <NoteTools noteId="s8" />
          </div>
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
                  "τ দ্বিগুণ হলে একই কোণে কাজ দ্বিগুণ। কাজ ও টর্কের একক এক হলেও রাশি দুটো আলাদা।",
              },
              {
                sym: "Δθ",
                meaning: "কৌণিক সরণ, radian-এ",
                effect: "এক পূর্ণ ঘূর্ণন = 2π rad।",
              },
              {
                sym: "I, ω",
                meaning: "ঘূর্ণন জড়তা (kg·m²) ও কৌণিক বেগ (rad/s)",
                effect: "রৈখিক K = ½mv²-এর ঘূর্ণন রূপ। মিলিয়ে মনে রাখো।",
              },
            ]}
          />
        </SectionGrid>
        <QuestionJump
          lead={`এই টপিকের ওপর ব্যাংকে ${bnDigits(topicCount("conservative"))}টি প্রশ্ন ট্যাগ করা আছে। সংরক্ষণশীল বলের অনুধাবনমূলক প্রশ্ন আর লুপ/গড়ানোর বিশেষ গাণিতিক এখান থেকে আসে।`}
          links={[
            topicLink("conservative"),
            { href: "/physics/work-power-energy/questions#bank-math-special", label: "বিশেষ গাণিতিক →" },
          ]}
        />
      </div>

      {/* ---------------- Misconceptions ---------------- */}
      <div id="misconceptions" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl">
          ভুল ধারণা — যেগুলো নম্বর কেড়ে নেয়
        </h2>
        <p className="annot mt-2 text-lg">
          নিজেকে জিজ্ঞেস করো: এর কোনোটা কি তুমিও বিশ্বাস করতে?
        </p>
        <div className="mt-6">
          <Misconceptions5 />
        </div>
      </div>

      {/* ---------------- CQ ---------------- */}
      <div id="cq" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl">
          CQ অনুশীলন — উদ্দীপকটা জীবন্ত করে ভাবো
        </h2>
        <p className="annot mt-2 text-lg">
          উদ্দীপক হাতে পেলে প্রথমে কী খুঁজবে — দেওয়া মানগুলো, নাকি চাওয়া
          জিনিসটা?
        </p>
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
        <div className="mt-8">
          <ChapterTest pool={testPool} />
        </div>
      </div>

      {/* The chapter's last part — the question bank belongs to this
          chapter, so the reading flow ends here, not at an exit. */}
      <div className="mt-12 rounded-md border border-ink bg-navy p-6 text-cream sm:p-8">
        <p className="text-sm font-semibold text-mustard">
          অধ্যায়ের শেষ অংশ · প্রশ্ন ব্যাংক
        </p>
        <h3 className="mt-2 text-xl font-bold">
          অধ্যায়টা শেষ — এবার এই অধ্যায়েরই সব প্রশ্ন ধরে দেখো
        </h3>
        <p className="mt-2 max-w-2xl text-cream/85">
          বইয়ের {bnDigits(questionBank.length)}টি প্রশ্ন — CQ, MCQ, গাণিতিক —
          সমাধানসহ ব্যাংকে সাজানো আছে, টপিক ধরেও দেখা যায়। কোনো প্রশ্নে
          আটকালে সেই প্রশ্নের নিচের লাল লিংক ধরে ঠিক এই পেজের সেই নোটে ফিরে
          এসো, সিমুলেশনে সংখ্যা বদলে দেখো — তারপর আবার চেষ্টা করো।
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/physics/work-power-energy/questions"
            className="rounded-md bg-mustard px-5 py-2.5 font-bold text-navy hover:bg-mustard-2"
          >
            প্রশ্ন ব্যাংকে যাও — {bnDigits(questionBank.length)}টি প্রশ্ন
          </Link>
          <Link
            href="/physics"
            className="rounded-md border border-cream/50 px-5 py-2.5 font-semibold hover:border-mustard hover:text-mustard"
          >
            অন্য অধ্যায়গুলো
          </Link>
        </div>
      </div>
      <HighlightManager />
      </ChapterGate>
    </section>
  );
}
