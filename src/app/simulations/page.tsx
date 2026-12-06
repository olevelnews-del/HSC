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
      "দুটি ভেক্টরের মাঝের কোণ বদলালেই লব্ধির মান ও দিক কীভাবে বদলায় — সামান্তরিক আর ত্রিভুজ, দুই ছবিতেই।",
    formula: "R = √(A² + B² + 2AB·cosθ)",
    href: `${CH2}#c2-sim-resultant`,
    note: "নোট ৩-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "নদী-নৌকা — দুই বেগের ভেক্টর যোগ",
    teaches:
      "নৌকার বেগ আর স্রোতের যোগফলই আসল পথ — ন্যূনতম সময় বনাম সোজা পথের trade-off চোখে দেখা যায়।",
    formula: "t = প্রস্থ/(vb·cosθ)",
    href: `${CH2}#c2-sim-river`,
    note: "নোট ৫-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "বৃষ্টি-ছাতা — আপেক্ষিক বেগ যেদিকে, ছাতা সেদিকে",
    teaches:
      "চলন্ত মানুষের কাছে বৃষ্টি কেন তির্যক লাগে, আর হাঁটার গতি বদলালে ছাতার কোণ কতটা বদলায়।",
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
      "লেখটা আঁকা হতে হতে নিচে বস্তুটা চলে — লেখের ক্ষেত্রফল আর সূত্রের সরণ যে হুবহু এক, চোখে দেখা যায়।",
    formula: "ক্ষেত্রফল = (u + v)/2 × t = s",
    href: `${CH3}#c3-sim-graph`,
    note: "নোট ৪-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "প্রাসের গতি — কোণ বদলালে পাল্লা বদলায়",
    teaches:
      "প্রাসের সিমের আসল বাড়ি এই অধ্যায় — পাশে ফুটবল CQ-সহ, যেখানে স্লাইডার বদলালে প্রশ্নের উত্তরও বদলায়।",
    formula: "R = u² · sin2θ / g",
    href: `${CH3}#c3-sim-projectile`,
    note: "নোট ৬-এর পাশে · মেম্বারশিপে খুলবে",
  },
  {
    name: "নদী-নৌকা — সময় বনাম পথের লড়াই",
    teaches:
      "ন্যূনতম সময় বনাম সোজা পথ — মুখ ঘোরালেই drift আর সময় দুটোই বদলে যায়; CQ-এর ঘ অংশের trade-off চোখে দেখা যায়।",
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
      "কোণে টানলে বলের কোন অংশটা কাজ করে, আর ঘর্ষণ থাকলে নিট কাজ কীভাবে বদলায়।",
    formula: "W = F · s · cosθ",
    href: `${CH5}#sim-work`,
    note: "নোট ১–২-এর পাশে",
  },
  {
    name: "স্প্রিং টানলে কত শক্তি জমে?",
    teaches:
      "স্প্রিং টানলে বা চাপলে কত শক্তি জমে — x দ্বিগুণ হলে শক্তি কেন চার গুণ হয়।",
    formula: "U = ½ k x²",
    href: `${CH5}#sim-spring`,
    note: "নোট ৪-এর পাশে",
  },
  {
    name: "পড়ন্ত বস্তু — শক্তি রূপ বদলায়, হারায় না",
    teaches:
      "পড়তে থাকা বস্তুর বিভব শক্তি কীভাবে গতিশক্তি হয় — মোট শক্তি সব উচ্চতায় একই থাকে।",
    formula: "E = mgh + ½mv² = ধ্রুব",
    href: `${CH5}#sim-energy`,
    note: "নোট ৫-এর পাশে",
  },
  {
    name: "ক্ষমতা — একই কাজ, কম সময়ে মানে বেশি ক্ষমতা",
    teaches:
      "পাম্প/ক্রেনের ক্ষমতা: একই কাজ কম সময়ে করলে ক্ষমতা কেন বাড়ে, দক্ষতা (η) কী বলে।",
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
      "বল ছুড়ে দাও, কোণ আর বেগ বদলাও — পাল্লা, উচ্চতা, বিচরণকাল সঙ্গে সঙ্গে বদলায়; পাশের ফুটবল CQ-এর উত্তরও।",
    formula: "R = u² · sin2θ / g",
    href: "/#projectile-sim",
    note: "হোম পেজের হিরো অংশে",
  },
  {
    no: "খ",
    name: "স্প্রিং — টানলে কত শক্তি জমে",
    teaches:
      "স্প্রিং টেনে ছেড়ে দাও — k, টান আর ভর বদলে দেখো জমানো শক্তি, বল আর দোলনকাল কীভাবে বদলায়।",
    formula: "U = ½ k x²",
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
        অধ্যায় ৫-এর চারটে সিমুলেশনই এখন লাইভ — যেকোনো একটায় ক্লিক করলেই ঠিক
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
        মেম্বারশিপে খুলবে — অধ্যায় ৫ (ডেমো) সবসময় সবার জন্য খোলা থাকবে।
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
