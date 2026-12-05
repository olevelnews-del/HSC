import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "পদার্থবিজ্ঞান — Kinetics" };

const chapters1st = [
  { name: "ভৌত জগৎ ও পরিমাপ", live: false },
  { name: "ভেক্টর (Vector)", live: false },
  { name: "গতিবিদ্যা (Dynamics) — প্রাসের গতি", live: true, href: "/simulations" },
  { name: "নিউটনীয় বলবিদ্যা", live: false },
  { name: "কাজ, শক্তি ও ক্ষমতা (Work, Power & Energy)", live: true, href: "/physics/work-power-energy", demo: true },
  { name: "মহাকর্ষ ও অভিকর্ষ", live: false },
  { name: "পদার্থের গাঠনিক ধর্ম", live: false },
  { name: "পর্যায়বৃত্ত গতি", live: false },
  { name: "তাপ ও গতিবিদ্যা", live: false },
  { name: "স্থির তড়িৎ", live: false },
];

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
        kicker="PHYSICS · পদার্থবিজ্ঞান"
        title="পদার্থবিজ্ঞান — অধ্যায়সমূহ"
        sub="প্রতিটি অধ্যায়ে একই অভিজ্ঞতা: পাঠ্যবইয়ের ধারণা, পাশাপাশি তার simulation, সংযুক্ত CQ প্রশ্ন ও ধাপে ধাপে সমাধান — সহজ ভাষায়, যাতে নিজে পড়েই শিখতে পারো।"
      />

      <h3 className="mt-10 text-xl font-bold">পদার্থবিজ্ঞান ১ম পত্র</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {chapters1st.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/10"
          >
            <p className="font-medium">{c.name}</p>
            {c.live ? (
              <Link
                href={c.href!}
                className="shrink-0 rounded-full bg-mustard px-3 py-1 text-sm font-bold text-navy"
              >
                সিমুলেশন চালাও
              </Link>
            ) : c.demo ? (
              <span className="shrink-0 rounded-full bg-navy px-3 py-1 text-sm font-bold text-cream">
                ডেমো অধ্যায়
              </span>
            ) : (
              <span className="shrink-0 rounded-full bg-cream-2 px-3 py-1 text-sm font-semibold text-navy/60">
                আসছে
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Demo chapter structure — full notes/simulations arrive with the chapter PDF */}
      <div className="mt-10 rounded-3xl bg-navy p-6 text-cream sm:p-8">
        <p className="text-sm font-bold tracking-widest text-mustard">
          DEMO CHAPTER
        </p>
        <h3 className="mt-2 text-2xl font-bold">
          কাজ, ক্ষমতা ও শক্তি (Work, Power & Energy) — পূর্ণাঙ্গ ডেমো এখন লাইভ
        </h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-cream/85">
          এই অধ্যায়টিই Kinetics-এর পূর্ণাঙ্গ ডেমো: অধ্যায়ের notes,
          প্রতিটি ধারণার পাশে তার simulation, আর অধ্যায় শেষে CQ ও MCQ
          অনুশীলন — যাতে অধ্যায় শেষ করে যেকোনো প্রশ্ন নিজে সমাধান করতে
          পারো। অধ্যায়ের মূল বিষয়গুলো:
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {workEnergyTopics.map((t) => (
            <li key={t} className="rounded-xl bg-navy-2 px-4 py-2.5 text-sm">
              {t}
            </li>
          ))}
        </ul>
        <Link
          href="/physics/work-power-energy"
          className="mt-6 inline-block rounded-full bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-2"
        >
          ডেমো অধ্যায়টি খোলো
        </Link>
      </div>

      <p className="mt-8 text-center text-navy/70">
        ২য় পত্রের অধ্যায়গুলো পর্যায়ক্রমে যুক্ত হবে। আপাতত{" "}
        <Link href="/simulations" className="font-semibold text-mustard-2 underline">
          প্রাসের গতির সিমুলেশন
        </Link>{" "}
        দিয়ে শুরু করো।
      </p>
    </section>
  );
}
