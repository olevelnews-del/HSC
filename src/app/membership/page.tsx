import type { Metadata } from "next";
import Link from "next/link";
import { FaqRows, SectionTitle } from "@/components/Sections";
import {
  bnDigits,
  chapter2Contents,
  chapter3Contents,
  chapter5Contents,
  chapters1stPaper,
} from "@/lib/chapters";

export const metadata: Metadata = { title: "মেম্বারশিপ — Kinetics" };

const WHATSAPP_URL = "https://wa.me/8801616200174";
const WHATSAPP_DISPLAY = "01616200174";

/* যা যা পাচ্ছ — fragments only, real items only. */
const included = [
  "অধ্যায়ভিত্তিক নোট ও Formula Lab",
  "প্রতিটি ধারণার পাশে ইন্টার‌্যাক্টিভ সিমুলেশন",
  "CQ অনুশীলন — উদ্দীপক, প্রশ্ন ও ধাপে ধাপে সমাধান",
  "MCQ অনুশীলন ও প্রশ্ন ব্যাংক",
  "নতুন অধ্যায় প্রকাশ হলেই একই মেম্বারশিপে",
  "২ বছরের অ্যাক্সেস",
  "মোবাইল ও কম্পিউটারে ব্যবহার",
];

const individualIncludes = [
  "সব অধ্যায়ের নোট, Formula Lab ও সিমুলেশন",
  "CQ ও MCQ অনুশীলন, প্রশ্ন ব্যাংক",
  "নতুন অধ্যায় প্রকাশ হলেই অ্যাক্সেস",
  "২ বছরের অ্যাক্সেস",
];

const chapterContents: Record<number, string> = {
  2: chapter2Contents,
  3: chapter3Contents,
  5: chapter5Contents,
};

/* ফ্রি বনাম মেম্বারশিপ — every row states only what the site does
   today: Chapter 5 is fully open; Chapters 2 and 3 show their intro
   and first note as a preview and open fully with membership; new
   chapters published inside the 2-year access window join the same
   membership. Nothing unbuilt (no PDF export, no offline mode, no
   teacher Q&A) is promised anywhere in this table. */
const compareRows: { item: string; free: string; paid: string }[] = [
  {
    item: "অধ্যায় ৫ — নোট, Formula Lab ও ৫টি সিমুলেশন",
    free: "✓ পুরোটা",
    paid: "✓ পুরোটা",
  },
  {
    item: "অধ্যায় ৫ — ৩৯১টি প্রশ্নের ব্যাংক ও উত্তর-সিম",
    free: "✓ পুরোটা",
    paid: "✓ পুরোটা",
  },
  {
    item: "অধ্যায় ৫ — অধ্যায় টেস্ট ও ফটো কার্ড",
    free: "✓",
    paid: "✓",
  },
  {
    item: "অধ্যায় ২ ও ৩ — ভূমিকা ও প্রথম নোটের প্রিভিউ",
    free: "✓",
    paid: "✓",
  },
  {
    item: "অধ্যায় ২ ও ৩ — বাকি নোট, সব সিমুলেশন, CQ ও MCQ",
    free: "—",
    paid: "✓ পুরোটা",
  },
  {
    item: "সিমুলেশন লাইব্রেরি — তালিকা ও বর্ণনা",
    free: "✓",
    paid: "✓",
  },
  {
    item: "অ্যাক্সেসের ২ বছরে প্রকাশিত নতুন অধ্যায়",
    free: "—",
    paid: "✓ একই অ্যাক্সেসে",
  },
];

/* Compact roadmap — the planned build order (names from chapters.ts),
   then Physics 2nd Paper. Order only, no dates. */
const roadmapShort = [4, 8, 10, 7, 6, 9, 1]
  .map((no) => chapters1stPaper.find((c) => c.no === no))
  .filter((c): c is NonNullable<typeof c> => Boolean(c))
  .map((c) => `অধ্যায় ${bnDigits(c.no)} (${c.name})`)
  .join(" → ");

const membershipFaqs = [
  {
    q: "মেম্বারশিপে কী কী থাকছে?",
    a: "তৈরি হওয়া সব অধ্যায়ের নোট, Formula Lab, ইন্টার‌্যাক্টিভ সিমুলেশন, CQ ও MCQ অনুশীলন আর প্রশ্ন ব্যাংক। মেয়াদের মধ্যে নতুন অধ্যায় প্রকাশ হলেও একই মেম্বারশিপে পাওয়া যাবে।",
  },
  {
    q: "অ্যাক্সেস কতদিন থাকবে?",
    a: "পেমেন্টের দিন থেকে ২ বছর।",
  },
  {
    q: "পেমেন্ট কীভাবে করব?",
    a: "WhatsApp-এ মেসেজ পাঠালেই হবে — bKash বা Nagad-এ পেমেন্টের নম্বর ও নির্দেশনা ওখানেই জানিয়ে দেওয়া হবে। পেমেন্ট নিশ্চিত হলে অ্যাক্সেস চালু হয়।",
  },
  {
    q: "গ্রুপে বন্ধুদের কীভাবে যোগ করব?",
    a: "কেনার সময় ৫ জনের নাম ও মোবাইল নম্বর WhatsApp-এ পাঠালেই প্রত্যেকের নিজের অ্যাকাউন্টে অ্যাক্সেস চালু হয়ে যাবে।",
  },
  {
    q: "উপহার কীভাবে পাঠাব?",
    a: "যার জন্য কিনছ, তার নাম ও মোবাইল নম্বর WhatsApp-এ জানালেই তার অ্যাকাউন্টে মেম্বারশিপ চালু হয়ে যাবে।",
  },
  {
    q: "ডিসেম্বর অফারের পর দাম কত হবে?",
    a: "নিয়মিত দাম ৳১,২০০।",
  },
  {
    q: "নতুন অধ্যায় যোগ হলে কি আবার কিনতে হবে?",
    a: "না। মেম্বারশিপের মেয়াদের মধ্যে প্রকাশিত প্রতিটি নতুন অধ্যায় একই অ্যাক্সেসে পাওয়া যাবে।",
  },
  {
    q: "কোন ডিভাইসে ব্যবহার করা যাবে?",
    a: "মোবাইল ও কম্পিউটার — দুটোতেই।",
  },
];

function CheckItem({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <li
      className={`flex gap-2.5 border-t py-2.5 text-sm leading-relaxed ${
        dark ? "border-cream/15 text-cream/90" : "border-line text-navy/80"
      }`}
    >
      <span className="font-bold text-mustard-deep" aria-hidden>
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function MembershipPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      {/* ০১ — Hero */}
      <SectionTitle
        no="০১"
        label="মেম্বারশিপ"
        title="পদার্থবিজ্ঞানের প্রতিটা ধারণা, চোখে দেখে বুঝো।"
        sub="HSC পদার্থবিজ্ঞান ১ম পত্র — নোটের পাশে ইন্টার‌্যাক্টিভ সিমুলেশন, CQ ও MCQ অনুশীলন।"
      />
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a
          href="#plans"
          className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
        >
          মেম্বারশিপ নাও
        </a>
        <Link
          href="/physics/work-power-energy"
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          অধ্যায় ৫ — পুরোটা ফ্রি দেখো →
        </Link>
      </div>

      {/* ০২ — যা যা পাচ্ছ */}
      <div className="mt-16">
        <SectionTitle no="০২" label="যা যা পাচ্ছ" title="মেম্বারশিপে যা যা থাকছে" />
        <ul className="mt-6 max-w-4xl sm:columns-2 sm:gap-10">
          {included.map((f) => (
            <CheckItem key={f}>{f}</CheckItem>
          ))}
        </ul>
      </div>

      {/* ০৩ — Plans */}
      <div id="plans" className="mt-16 scroll-mt-24">
        <SectionTitle no="০৩" label="প্ল্যান" title="নিজের জন্য, নাকি বন্ধুদের সঙ্গে" />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Individual */}
          <div className="flex flex-col border border-line bg-white">
            <p className="bg-mustard px-6 py-2.5 text-sm font-bold text-navy">
              স্বাধীনতার মাস উপলক্ষে — ডিসেম্বরে ৮০% ছাড়
            </p>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-display text-xl">একক মেম্বারশিপ</h3>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-4">
                <span className="mono text-lg text-navy/40 line-through">
                  ৳১,২০০
                </span>
                <span className="mono text-4xl font-semibold">৳১৯৯</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">
                ১ জনের জন্য। একবারের পেমেন্ট। কোনো মাসিক ফি নেই। অ্যাক্সেস ২
                বছর।
              </p>
              <ul className="mt-5 flex-1">
                {individualIncludes.map((f) => (
                  <CheckItem key={f}>{f}</CheckItem>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 rounded-md bg-navy px-5 py-3 text-center font-bold text-cream hover:bg-navy-2"
              >
                মেম্বারশিপ নাও
              </a>
            </div>
          </div>

          {/* Trio — the middle pack */}
          <div className="flex flex-col border border-line bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl">বন্ধু প্যাক — ৩ জন</h3>
            <p className="mt-3">
              <span className="mono text-4xl font-semibold">৳৪০০</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-navy/70">
              জনপ্রতি ≈ ৳১৩৩। একবারের পেমেন্ট। অ্যাক্সেস ২ বছর।
            </p>
            <ul className="mt-5 flex-1">
              {[
                "৩ জনের জন্য",
                "প্রত্যেকে নিজের অ্যাকাউন্টে",
                "প্রত্যেকে নিজের গতিতে শিখতে পারবে",
                "সব অধ্যায়, সিমুলেশন ও প্রশ্ন ব্যাংক",
              ].map((f) => (
                <CheckItem key={f}>{f}</CheckItem>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 rounded-md bg-navy px-5 py-3 text-center font-bold text-cream hover:bg-navy-2"
            >
              মেম্বারশিপ নাও
            </a>
          </div>

          {/* Group — the ink panel, best value */}
          <div className="flex flex-col border border-ink bg-navy text-cream">
            <p className="bg-mustard px-6 py-2.5 text-sm font-bold text-navy">
              সবচেয়ে সাশ্রয়ী — জনপ্রতি মাত্র ৳১২০
            </p>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-display text-xl">গ্রুপ মেম্বারশিপ — ৫ জন</h3>
              <p className="mt-3">
                <span className="mono text-4xl font-semibold text-mustard">
                  ৳৬০০
                </span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                ৩ জনের প্যাকের চেয়ে মাত্র ৳২০০ বেশি — কিন্তু আরও ২ জন
                বন্ধুসহ। একবারের পেমেন্ট। অ্যাক্সেস ২ বছর।
              </p>
              <ul className="mt-5 flex-1">
                {[
                  "৫ জনের জন্য",
                  "প্রত্যেকে নিজের অ্যাকাউন্টে",
                  "প্রত্যেকে নিজের গতিতে শিখতে পারবে",
                  "সব অধ্যায়, সিমুলেশন ও প্রশ্ন ব্যাংক",
                ].map((f) => (
                  <CheckItem key={f} dark>
                    {f}
                  </CheckItem>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 rounded-md bg-mustard px-5 py-3 text-center font-bold text-navy hover:bg-mustard-deep hover:text-cream"
              >
                মেম্বারশিপ নাও
              </a>
            </div>
          </div>
        </div>

        {/* Gift strip */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border border-line bg-cream-2 px-6 py-5">
          <h3 className="font-display text-lg">মেম্বারশিপ উপহার দিন</h3>
          <p className="flex-1 text-sm leading-relaxed text-navy/75">
            বন্ধু বা ছোট ভাই-বোনের পড়ার জন্য উপহার হিসেবে পাঠান।
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="border border-line bg-white px-5 py-2.5 font-bold hover:bg-mustard"
          >
            উপহার দিন
          </a>
        </div>
      </div>

      {/* ০৪ — Free vs membership, side by side */}
      <div className="mt-16">
        <SectionTitle
          no="০৪"
          label="তুলনা"
          title="ফ্রি বনাম মেম্বারশিপ — পাশাপাশি দেখো"
        />
        <div className="mt-6 max-w-4xl overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-cream-2">
                <th scope="col" className="px-4 py-3 font-bold">
                  কী পাচ্ছ
                </th>
                <th scope="col" className="px-4 py-3 font-bold">
                  ফ্রি
                </th>
                <th scope="col" className="px-4 py-3 font-bold">
                  মেম্বারশিপ
                </th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.item} className="border-b border-line last:border-b-0">
                  <td className="px-4 py-3 leading-relaxed">{r.item}</td>
                  <td className="px-4 py-3 font-semibold whitespace-nowrap">
                    {r.free === "—" ? (
                      <span className="text-navy/40">—</span>
                    ) : (
                      r.free
                    )}
                  </td>
                  <td className="px-4 py-3 font-semibold whitespace-nowrap text-mustard-deep">
                    {r.paid}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-navy/65">
          এখন তৈরি অধ্যায় ২, ৩ ও ৫ — মেম্বারশিপে এই তিনটিরই পুরো
          অ্যাক্সেস। বাকি অধ্যায় প্রকাশিত হলে সেগুলোও একই মেম্বারশিপে
          যোগ হবে।
        </p>
      </div>

      {/* ০৫ — Chapter 5, fully free */}
      <div className="mt-16 border border-line bg-white p-6 sm:p-8">
        <p className="text-sm font-bold text-mustard-deep">
          অধ্যায় ৫ · পুরোটা ফ্রি · ৳০
        </p>
        <h3 className="font-display mt-2 text-2xl leading-snug">
          আগে অধ্যায় ৫ পুরোটা ফ্রি দেখো
        </h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-navy/75">
          অধ্যায় ৫ — কাজ, শক্তি ও ক্ষমতা সম্পূর্ণ ফ্রি: নোট, Formula Lab,
          সিমুলেশন, CQ অনুশীলন ও প্রশ্ন ব্যাংকসহ।
        </p>
        <Link
          href="/physics/work-power-energy"
          className="mt-5 inline-block rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
        >
          অধ্যায় ৫ খোলো
        </Link>
      </div>

      {/* ০৬ — Chapters */}
      <div className="mt-16">
        <SectionTitle
          no="০৬"
          label="অধ্যায়সমূহ"
          title="পদার্থবিজ্ঞান ১ম পত্র — অধ্যায়ের তালিকা"
        />
        <div className="mt-6 max-w-4xl border-t border-line">
          {chapters1stPaper.map((c) => (
            <div
              key={c.no}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-3.5"
            >
              <span className="mono text-sm text-navy/50">
                অধ্যায় {bnDigits(c.no)}
              </span>
              <span className="font-semibold">{c.name}</span>
              {chapterContents[c.no] && (
                <span className="text-sm text-navy/60">
                  {chapterContents[c.no]}
                </span>
              )}
              <span
                className={`ml-auto text-sm font-bold ${
                  c.status === "coming"
                    ? "text-navy/50"
                    : "text-mustard-deep"
                }`}
              >
                {c.status === "coming"
                  ? "শীঘ্রই আসছে"
                  : c.status === "live"
                    ? "পুরোটা ফ্রি"
                    : "মেম্বারশিপে"}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-4xl border border-line bg-cream-2 px-5 py-4 text-sm leading-relaxed text-navy/80">
          <b>এরপর যা আসছে</b> — বাকি অধ্যায়গুলো এই ক্রমে তৈরি হচ্ছে:{" "}
          {roadmapShort} → পদার্থবিজ্ঞান ২য় পত্র। এটা কাজের পরিকল্পিত
          ক্রম; মেম্বারশিপের মেয়াদে প্রকাশিত প্রতিটি অধ্যায় একই
          অ্যাক্সেসে পাওয়া যাবে।
        </p>
      </div>

      {/* ০৭ — How to buy */}
      <div id="how-to-buy" className="mt-16 scroll-mt-24">
        <SectionTitle
          no="০৭"
          label="কীভাবে কিনবে"
          title="কেনা হয় WhatsApp-এ — তিনটি ধাপে"
        />
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              n: "১",
              t: "মেম্বারশিপ নাও চাপ দাও",
              d: "প্ল্যানের বাটনে চাপ দিলে WhatsApp চ্যাট খুলবে।",
            },
            {
              n: "২",
              t: "WhatsApp-এ মেসেজ পাঠাও",
              d: "পেমেন্টের নম্বর ও নির্দেশনা ওখানেই পেয়ে যাবে।",
            },
            {
              n: "৩",
              t: "অ্যাক্সেস চালু",
              d: "পেমেন্ট নিশ্চিত হলেই তোমার অ্যাকাউন্টে অ্যাক্সেস চালু হয়ে যাবে।",
            },
          ].map((s) => (
            <li key={s.n} className="border border-line bg-white p-5">
              <span className="mono text-2xl font-semibold text-mustard-deep">
                {s.n}
              </span>
              <h3 className="mt-2 font-bold">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/75">
                {s.d}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* ০৮ — FAQ */}
      <div className="mt-16">
        <SectionTitle no="০৮" label="জিজ্ঞাসা" title="সাধারণ জিজ্ঞাসা" />
        <div className="mt-2 max-w-4xl">
          <FaqRows items={membershipFaqs} />
        </div>
      </div>

      {/* Final CTA */}
      <div className="mt-16 border border-ink bg-navy p-6 text-cream sm:p-8">
        <h3 className="font-display text-2xl leading-snug">
          পদার্থবিজ্ঞানের প্রতিটা ধারণা, চোখে দেখে বুঝো।
        </h3>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
          >
            মেম্বারশিপ নাও
          </a>
          <p className="text-sm text-cream/80">
            কোনো প্রশ্ন থাকলে WhatsApp-এ মেসেজ করো:{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-mustard underline underline-offset-4"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
