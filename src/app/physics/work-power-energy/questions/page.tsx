import type { Metadata } from "next";
import Link from "next/link";
import { questionBank, bankGroups } from "@/lib/questionbank";
import { bnDigits } from "@/lib/chapters";

export const metadata: Metadata = {
  title: "প্রশ্ন ব্যাংক — কাজ, শক্তি ও ক্ষমতা — Kinetics",
  description:
    "অধ্যায় ৫-এর সম্পূর্ণ প্রশ্ন ব্যাংক: বোর্ড CQ, বোর্ড ও ভর্তি MCQ, জ্ঞানমূলক ও অনুধাবনমূলক প্রশ্ন, গাণিতিক সমস্যা — প্রতিটির সঙ্গে নিজের ভাষায় সমাধান ও সংশ্লিষ্ট নোটের লিংক।",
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
const partLabels: [string, string][] = [
  ["ka", "ক"],
  ["kha", "খ"],
  ["ga", "গ"],
  ["gha", "ঘ"],
];
const optLabels = ["ক", "খ", "গ", "ঘ", "ঙ"];

function RefLink({ href, label }: { href: string; label: string }) {
  return (
    <p className="mt-2">
      <Link
        href={`${CH}${href}`}
        className="annot text-base underline-offset-4 hover:underline"
      >
        → সম্পর্কিত অংশ: {label}
      </Link>
    </p>
  );
}

export default function QuestionBankPage() {
  const total = questionBank.length;
  const byGroup = bankGroups
    .map((g, gi) => ({
      ...g,
      gi,
      items: questionBank.filter((q) => q.group === g.name),
    }))
    .filter((g) => g.items.length > 0);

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

      {/* Index with real counts */}
      <nav className="mt-8 max-w-4xl border border-line bg-white px-5 py-4">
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
        <div key={g.name} id={groupIds[g.gi]} className="mt-14 scroll-mt-24">
          {/* legacy positional anchor, kept so older #bank-N links still land */}
          <span id={`bank-${g.gi}`} className="block h-0 scroll-mt-24" />
          <h2 className="text-2xl sm:text-3xl">
            {g.name}{" "}
            <span className="mono text-lg text-navy/50">
              ({bnDigits(g.items.length)}টি)
            </span>
          </h2>
          <p className="mt-1 max-w-3xl leading-relaxed text-navy/75">
            {g.blurb}
          </p>

          <div className="mt-6 space-y-5">
            {g.items.map((q, idx) => (
              <article
                key={q.id}
                className="border border-line bg-white p-5 sm:p-6"
              >
                <p className="flex flex-wrap items-baseline gap-x-3 text-sm">
                  <span className="mono font-bold text-navy/50">
                    {bnDigits(idx + 1)}.
                  </span>
                  <span className="font-semibold text-mustard-deep">
                    {q.topic}
                  </span>
                  {q.provenance && (
                    <span className="mono text-xs text-navy/60">
                      [{q.provenance}]
                    </span>
                  )}
                  {q.incomplete && (
                    <span className="font-bold text-redpen">
                      তথ্য অসম্পূর্ণ
                    </span>
                  )}
                </p>

                <p className="mt-2 leading-relaxed whitespace-pre-line">
                  {q.type === "cq" && (
                    <span className="font-bold">উদ্দীপক: </span>
                  )}
                  {q.question}
                </p>

                {q.type === "cq" && q.parts && (
                  <div className="mt-2 space-y-1.5">
                    {partLabels.map(([key, label]) =>
                      q.parts?.[key as keyof typeof q.parts] ? (
                        <p key={key} className="leading-relaxed">
                          <b>{label}.</b>{" "}
                          {q.parts[key as keyof typeof q.parts]}
                        </p>
                      ) : null,
                    )}
                  </div>
                )}

                {q.type === "mcq" && q.options && (
                  <div className="mt-2 grid gap-1 sm:grid-cols-2">
                    {q.options.map((o, oi) => (
                      <p key={oi} className="leading-relaxed">
                        <b>{optLabels[oi]}.</b> {o}
                      </p>
                    ))}
                  </div>
                )}

                <RefLink href={q.related.href} label={q.related.label} />

                <details className="mt-3 border-t border-dashed border-navy/15 pt-3">
                  <summary className="cursor-pointer font-semibold text-mustard-deep hover:text-ink">
                    উত্তর / সমাধান দেখো
                  </summary>
                  <div className="mt-2 border border-line border-l-4 border-l-mustard bg-cream-2 px-4 py-3 text-sm leading-relaxed">
                    {q.type === "mcq" && (
                      <p>
                        <b>সঠিক উত্তর:</b> {q.answer}
                      </p>
                    )}
                    {q.type === "math" && (
                      <p>
                        <b>উত্তর:</b> {q.answer}
                      </p>
                    )}
                    {q.type === "short" && (
                      <p className="whitespace-pre-line">{q.answer}</p>
                    )}
                    {q.solution && (
                      <p className="mt-1 whitespace-pre-line">{q.solution}</p>
                    )}
                  </div>
                </details>
              </article>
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
    </section>
  );
}
