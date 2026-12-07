import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";
import { LockMark } from "@/components/LockedContent";

export const metadata: Metadata = { title: "পদার্থবিজ্ঞান — Kinetics" };

type ChapterRow = {
  name: string;
  live: boolean;
  href?: string;
  demo?: boolean;
  premium?: boolean;
};

const chapters1st: ChapterRow[] = [
  { name: "ভৌত জগৎ ও পরিমাপ", live: false },
  {
    name: "ভেক্টর (Vector)",
    live: true,
    href: "/physics/vector",
    premium: true,
  },
  {
    name: "গতিবিদ্যা (Dynamics)",
    live: true,
    href: "/physics/dynamics",
    premium: true,
  },
  { name: "নিউটনীয় বলবিদ্যা", live: false },
  {
    name: "কাজ, শক্তি ও ক্ষমতা (Work, Power & Energy)",
    live: true,
    href: "/physics/work-power-energy",
    demo: true,
  },
  { name: "মহাকর্ষ ও অভিকর্ষ", live: false },
  { name: "পদার্থের গাঠনিক ধর্ম", live: false },
  { name: "পর্যায়বৃত্ত গতি", live: false },
  { name: "তাপ ও গতিতত্ত্ব", live: false },
  { name: "স্থির তড়িৎ", live: false },
];

const bnNum = ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯", "১০"];

const workEnergyTopics = [
  "কাজ (Work) — ধ্রুব ও পরিবর্তনশীল বল দ্বারা কৃত কাজ",
  "শক্তি (Energy) — গতিশক্তি ও বিভবশক্তি",
  "কাজ-শক্তি উপপাদ্য (Work-Energy Theorem)",
  "সংরক্ষণশীল ও অসংরক্ষণশীল বল",
  "শক্তির সংরক্ষণশীলতা নীতি",
  "ক্ষমতা (Power) ও কর্মদক্ষতা (Efficiency)",
  "স্প্রিং-এর বিভবশক্তি",
];

export default function PhysicsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="পদার্থবিজ্ঞান"
        title="পদার্থবিজ্ঞান — অধ্যায়সমূহ"
        sub="আমাদের লক্ষ্য প্রতিটি অধ্যায়ে একই অভিজ্ঞতা: পাঠ্যবইয়ের ধারণা, পাশাপাশি তার simulation, সংযুক্ত CQ প্রশ্ন ও ধাপে ধাপে সমাধান — সহজ ভাষায়, যাতে নিজে পড়েই শিখতে পারো। অধ্যায় ৫ পুরোটা ফ্রি, সম্পূর্ণ খোলা; অধ্যায় ২ (ভেক্টর) ও অধ্যায় ৩ (গতিবিদ্যা) তৈরি — প্রিভিউ খোলা, বাকিটা প্রিমিয়াম। প্রাসের গতির সিমুলেশনটির আসল বাড়ি অধ্যায় ৩ — হোম পেজে তার একটি ডেমো রূপও আছে।"
      />

      <h3 className="mt-12 font-display text-xl">পদার্থবিজ্ঞান ১ম পত্র</h3>
      <div className="mt-2 border-t-2 border-ink">
        {chapters1st.map((c, i) => (
          <div
            key={c.name}
            className={`flex items-baseline gap-4 border-b border-line py-4 ${
              c.demo ? "border-l-4 border-l-mustard pl-4" : ""
            }`}
          >
            <span className="mono shrink-0 text-sm text-navy/50">
              অধ্যায় {bnNum[i]}
            </span>
            <p className="flex-1 font-medium">
              {c.name}
              {c.demo && (
                <span className="mt-0.5 block text-sm font-normal text-navy/60">
                  পুরোটা ফ্রি অধ্যায় ·{" "}
                  <span className="mono">পৃষ্ঠা ৩৩৭–৪০৮</span>
                </span>
              )}
              {c.premium && (
                <span className="mt-0.5 block text-sm font-normal text-navy/60">
                  প্রিমিয়াম অধ্যায় · ৯টি নোট, ৩টি সিমুলেশন — ভূমিকা ও প্রথম
                  নোট প্রিভিউ হিসেবে খোলা
                </span>
              )}
            </p>
            {c.live ? (
              <span className="flex shrink-0 items-center gap-2">
                {c.premium && <LockMark className="h-4 w-4 text-redpen" />}
                <Link
                  href={c.href!}
                  className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
                >
                  {c.demo
                    ? "অধ্যায়টি খোলো →"
                    : c.premium
                      ? "প্রিভিউ দেখো →"
                      : "সিমুলেশন চালাও →"}
                </Link>
              </span>
            ) : (
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-navy/65">
                <LockMark className="h-4 w-4 text-redpen" />
                আসছে · মেম্বারশিপে খুলবে
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Free chapter panel — the page's one ink block */}
      <div className="mt-12 border border-ink bg-navy p-6 text-cream sm:p-8">
        <p className="text-sm font-semibold text-mustard">
          পুরোটা ফ্রি · অধ্যায় ৫
        </p>
        <h3 className="mt-2 font-display text-2xl leading-snug">
          কাজ, ক্ষমতা ও শক্তি (Work, Power & Energy) — পুরোটা ফ্রি, এখন লাইভ
        </h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-cream/85">
          এই অধ্যায়টিই Kinetics-এর পুরোটা ফ্রি অধ্যায়: অধ্যায়ের notes, প্রতিটি ধারণার পাশে
          তার simulation, আর অধ্যায় শেষে CQ ও MCQ অনুশীলন — যাতে অধ্যায় শেষ করে
          বোর্ড-ধাঁচের প্রশ্ন নিজে সমাধান করার আত্মবিশ্বাস ও পদ্ধতি দুটোই তৈরি হয়।
          অধ্যায়ের মূল বিষয়গুলো:
        </p>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-10">
          {workEnergyTopics.map((t, i) => (
            <li
              key={t}
              className="flex gap-3 border-t border-cream/15 py-2.5 text-sm"
            >
              <span className="mono text-mustard">০{bnNum[i]}</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/physics/work-power-energy"
          className="mt-6 inline-block rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
        >
          অধ্যায় ৫ খোলো
        </Link>
      </div>

      <p className="mt-8 max-w-3xl text-navy/70">
        ২য় পত্রের অধ্যায়গুলো পর্যায়ক্রমে যুক্ত হবে। হোম পেজের ডেমো
        সিমুলেশনগুলো —{" "}
        <Link
          href="/physics/dynamics#c3-sim-projectile"
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          প্রাসের গতি
        </Link>{" "}
        আর{" "}
        <Link
          href="/#spring-sim"
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          দুটো স্প্রিংয়ের সিম
        </Link>{" "}
        — দিয়ে শুরু করতে পারো।
      </p>
    </section>
  );
}
