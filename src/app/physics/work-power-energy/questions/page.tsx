import type { Metadata } from "next";
import Link from "next/link";
import {
  questionBank,
  bankGroups,
  bankTopics,
  questionsByTopic,
} from "@/lib/questionbank";
import { bnDigits } from "@/lib/chapters";
import BankCard from "@/components/BankCard";
import BankSearch from "@/components/BankSearch";

export const metadata: Metadata = {
  title: "প্রশ্ন ব্যাংক — কাজ, শক্তি ও ক্ষমতা — Kinetics",
  description:
    "অধ্যায় ৫-এর সম্পূর্ণ প্রশ্ন ব্যাংক: বোর্ড CQ, বোর্ড ও ভর্তি MCQ, জ্ঞানমূলক ও অনুধাবনমূলক প্রশ্ন, গাণিতিক সমস্যা — প্রতিটির সঙ্গে নিজের ভাষায় সমাধান ও সংশ্লিষ্ট নোটের লিংক। টপিক ধরেও প্রশ্ন দেখা যায়।",
};

const CH = "/physics/work-power-energy";
/** Stable semantic anchors per bank group (index in bankGroups order).
 *  The chapter notes' "এবার প্রশ্নে যাও" strips deep-link to these. */
const groupIds = [
  "bank-cq",
  "bank-cq-integrated",
  "bank-applied",
  "bank-mcq-board",
  "bank-mcq-general",
  "bank-mcq-admission",
  "bank-ka",
  "bank-kha",
  "bank-short",
  "bank-math-practice",
  "bank-math-general",
  "bank-math-special",
  "bank-math-admission",
];

export default function QuestionBankPage() {
  const total = questionBank.length;
  const byGroup = bankGroups
    .map((g, gi) => ({
      ...g,
      gi,
      items: questionBank.filter((q) => q.group === g.name),
    }))
    .filter((g) => g.items.length > 0);
  const byTopic = bankTopics.map((t) => ({
    topic: t,
    items: questionsByTopic(questionBank, t.id),
  }));
  const topicTotal = byTopic.reduce((n, x) => n + x.items.length, 0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="flex flex-wrap items-baseline gap-x-3 text-sm font-semibold text-mustard-deep">
        <span>পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ৫</span>
        <span className="mono text-navy/60">প্রশ্ন ব্যাংক</span>
        <span className="mono text-navy/60">মোট {bnDigits(total)}টি প্রশ্ন</span>
      </p>
      <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">
        প্রশ্ন ব্যাংক — কাজ, শক্তি ও ক্ষমতা
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-navy/80">
        এই অধ্যায়ের বইয়ে থাকা <b>সব প্রশ্ন এক জায়গায়</b> — বোর্ডের CQ,
        বোর্ড ও ভর্তি পরীক্ষার MCQ, জ্ঞানমূলক ও অনুধাবনমূলক প্রশ্ন, আর সব
        গাণিতিক সমস্যা। প্রশ্নগুলো বোর্ড/কলেজ/ভর্তি পরীক্ষা থেকে নেওয়া;
        প্রতিটি সমাধান ও ব্যাখ্যা <b>আমাদের নিজের সহজ ভাষায়</b> লেখা। নিয়ম
        একটাই: আগে নিজে চেষ্টা করো, তারপর "উত্তর দেখো" খুলে মেলাও। প্রতিটি
        প্রশ্নের নিচে লাল-কলমের লিংকে সেই নোটের ঠিক সেই অংশটা দেওয়া আছে,
        যেখান থেকে প্রশ্নটা এসেছে।
      </p>
      <p className="mt-3">
        <Link
          href={CH}
          className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
        >
          ← অধ্যায়ের নোট ও সিমুলেশনে ফিরে যাও
        </Link>
      </p>

      <div id="bank-root">
      {/* Live search over the rendered cards (BankSearch filters the
          groups below in place). */}
      <div className="mt-8 max-w-4xl">
        <BankSearch total={total} />
      </div>

      {/* Index by topic — every question was analysed individually and
          tagged with ALL topics it tests, so topic counts overlap. */}
      <nav
        data-hide-on-search=""
        className="mt-8 max-w-4xl border border-line bg-white px-5 py-4"
      >
        <p className="font-display text-lg">টপিক ধরে প্রশ্ন — কোন টপিকে কত প্রশ্ন</p>
        <p className="mt-1 text-sm leading-relaxed text-navy/70">
          প্রতিটি প্রশ্ন আলাদা করে পড়ে দেখা হয়েছে — প্রশ্নটা যেসব টপিক
          পরীক্ষা করে, সবগুলোতেই সেটি ট্যাগ করা। তাই একটি প্রশ্ন দুটি টপিকের
          হলে দুই জায়গাতেই দেখা যাবে; টপিকভিত্তিক যোগফল ({bnDigits(topicTotal)})
          মোট প্রশ্নের ({bnDigits(total)}) চেয়ে বেশি হওয়াটাই স্বাভাবিক।
        </p>
        <div className="mt-2">
          {byTopic.map(({ topic, items }) => (
            <Link
              key={topic.id}
              href={`${CH}/questions/topic/${topic.id}`}
              className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm font-medium hover:text-mustard-deep"
            >
              <span>
                নোট {bnDigits(topic.note)} · {topic.name}
              </span>
              <span className="mono shrink-0 text-navy/60">
                {bnDigits(items.length)}টি →
              </span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Index by group with real counts */}
      <nav
        data-hide-on-search=""
        className="mt-6 max-w-4xl border border-line bg-white px-5 py-4"
      >
        <p className="font-display text-lg">সূচি — কোন অংশে কত প্রশ্ন</p>
        <div className="mt-2">
          {byGroup.map((g) => (
            <Link
              key={g.name}
              href={`#${groupIds[g.gi]}`}
              className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm font-medium hover:text-mustard-deep"
            >
              <span>{g.name}</span>
              <span className="mono shrink-0 text-navy/60">
                {bnDigits(g.items.length)}টি →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-navy/65">
          যে প্রশ্নের স্ক্যানে তথ্য অসম্পূর্ণ ছিল, সেটি "তথ্য অসম্পূর্ণ" বলে
          চিহ্নিত করা আছে — অনুমান করে সংখ্যা বসানো হয়নি।
        </p>
      </nav>

      {byGroup.map((g) => (
        <div
          key={g.name}
          id={groupIds[g.gi]}
          data-bank-group=""
          className="mt-14 scroll-mt-24"
        >
          {/* legacy positional anchor, kept so older #bank-N links still land */}
          <span id={`bank-${g.gi}`} className="block h-0 scroll-mt-24" />
          <h2 className="text-2xl sm:text-3xl">
            {g.name}{" "}
            <span className="mono text-lg text-navy/50">
              ({bnDigits(g.items.length)}টি)
            </span>{" "}
            <span
              data-group-found=""
              className="text-base font-semibold text-mustard-deep"
            />
          </h2>
          <p className="mt-1 max-w-3xl leading-relaxed text-navy/75">
            {g.blurb}
          </p>

          <div className="mt-6 space-y-5">
            {g.items.map((q, idx) => (
              <BankCard key={q.id} q={q} index={idx} />
            ))}
          </div>
        </div>
      ))}

      <div className="mt-14 border border-line bg-white px-5 py-4">
        <p className="leading-relaxed text-navy/80">
          কোনো প্রশ্নে আটকে গেলে উত্তরে যাওয়ার আগে প্রশ্নের নিচের লাল লিংক
          ধরে নোটের সেই অংশটা আরেকবার পড়ে নাও — তারপর আবার চেষ্টা করো।{" "}
          <Link
            href={CH}
            className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
          >
            অধ্যায়ের নোটে ফিরে যাও →
          </Link>
        </p>
      </div>
      </div>
    </section>
  );
}
