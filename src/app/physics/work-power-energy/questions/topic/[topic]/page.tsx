import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  questionBank,
  bankTopics,
  bankTopicById,
  questionsByTopic,
} from "@/lib/questionbank";
import { bnDigits } from "@/lib/chapters";
import BankCard from "@/components/BankCard";
import BankSearch from "@/components/BankSearch";

/**
 * Topic-filtered view of the question bank: exactly the questions tagged
 * with this topic (a multi-tagged question appears under each of its
 * topics). Statically generated — one page per topic in bankTopics.
 * The chapter page's "প্রশ্ন দেখুন" button under each note lands here.
 */

const CH = "/physics/work-power-energy";

export const dynamicParams = false;

export function generateStaticParams() {
  return bankTopics.map((t) => ({ topic: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic } = await params;
  const t = bankTopicById(topic);
  if (!t) return {};
  return {
    title: `${t.name} — টপিকের প্রশ্ন — Kinetics`,
    description: `অধ্যায় ৫-এর "${t.name}" টপিকের সব প্রশ্ন — CQ, MCQ, গাণিতিক — নিজের ভাষায় সমাধানসহ।`,
  };
}

export default async function TopicQuestionsPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const t = bankTopicById(topic);
  if (!t) notFound();
  const items = questionsByTopic(questionBank, t.id);
  const others = bankTopics.filter((x) => x.id !== t.id);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <p className="flex flex-wrap items-baseline gap-x-3 text-sm font-semibold text-mustard-deep">
        <span>পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ৫</span>
        <span className="mono text-navy/60">প্রশ্ন ব্যাংক · টপিক</span>
        <span className="mono text-navy/60">
          মোট {bnDigits(items.length)}টি প্রশ্ন
        </span>
      </p>
      <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">
        টপিক: {t.name}
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-navy/80">
        এই টপিকটি পড়ানো হয়েছে{" "}
        <Link
          href={`${CH}${t.href}`}
          className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
        >
          নোট {bnDigits(t.note)}-এ
        </Link>{" "}
        — আর নিচের {bnDigits(items.length)}টি প্রশ্নের প্রতিটিই এই টপিক
        পরীক্ষা করে (প্রতিটি প্রশ্ন আলাদা করে বিশ্লেষণ করে ট্যাগ করা)। কোনো
        প্রশ্ন একাধিক টপিকের হলে সেটি বাকি টপিকের তালিকাতেও পাওয়া যাবে।
        নিয়ম একটাই: আগে নিজে চেষ্টা করো, তারপর "উত্তর দেখো" খুলে মেলাও।
      </p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        <Link
          href={`${CH}${t.href}`}
          className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
        >
          ← নোট {bnDigits(t.note)} পড়ে নাও
        </Link>
        <Link
          href={`${CH}/questions`}
          className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
        >
          পুরো প্রশ্ন ব্যাংক →
        </Link>
      </p>

      <div id="bank-root">
        <div className="mt-8 max-w-4xl">
          <BankSearch total={items.length} />
        </div>

        <div data-bank-group="" className="mt-8 space-y-5">
          {items.map((q, idx) => (
            <BankCard key={q.id} q={q} index={idx} />
          ))}
        </div>

        <nav
          data-hide-on-search=""
          className="mt-14 max-w-4xl border border-line bg-white px-5 py-4"
        >
        <p className="font-display text-lg">বাকি টপিকের প্রশ্ন</p>
        <div className="mt-2">
          {others.map((o) => (
            <Link
              key={o.id}
              href={`${CH}/questions/topic/${o.id}`}
              className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm font-medium hover:text-mustard-deep"
            >
              <span>
                নোট {bnDigits(o.note)} · {o.name}
              </span>
              <span className="mono shrink-0 text-navy/60">
                {bnDigits(questionsByTopic(questionBank, o.id).length)}টি →
              </span>
            </Link>
          ))}
        </div>
        </nav>
      </div>
    </section>
  );
}
