import Link from "next/link";

/**
 * Editorial section heading: a contents-style number + rule, left-aligned,
 * serif title. `kicker` is accepted for older call sites but not rendered —
 * decorative kickers are out (see DESIGN.md); pass `no`/`label` instead.
 */
export function SectionTitle({
  no,
  label,
  title,
  sub,
  dark,
}: {
  no?: string;
  label?: string;
  kicker?: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      {no && (
        <p
          className={`flex items-center gap-3 text-sm font-semibold ${
            dark ? "text-mustard" : "text-mustard-deep"
          }`}
        >
          <span className="mono">{no}</span>
          <span className={`h-px w-10 ${dark ? "bg-mustard" : "bg-mustard"}`} />
          {label && <span>{label}</span>}
        </p>
      )}
      <h2 className="mt-3 text-2xl leading-snug sm:text-3xl">{title}</h2>
      {sub && (
        <p
          className={`mt-3 leading-relaxed ${dark ? "text-cream/85" : "text-navy/75"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export const fears = [
  "সূত্র মনে আছে, কিন্তু কখন কোনটা ব্যবহার করবে বুঝতে পারছ না?",
  "উদ্দীপক পড়ছ, কিন্তু ঘটনাটা ঠিক বুঝতে পারছ না?",
  "অঙ্ক করতে গিয়ে মাঝপথে আটকে যাচ্ছ?",
  "দুটি অবস্থার তুলনা করতে বললে গুলিয়ে ফেলছ?",
  "CQ-এর ঘ নম্বর প্রশ্নে যুক্তি দিয়ে উত্তর দিতে সমস্যা হচ্ছে?",
];

/**
 * The original five fears (founder's v2 copy) — each now paired with the
 * specific Kinetics feature that answers it, so the fears section flows
 * into the offer instead of just describing pain. Nothing promised that
 * isn't built.
 */
export const fearAnswers = [
  {
    answer:
      "Kinetics-এর উত্তর: প্রতিটি নোটের Formula Lab-এ সূত্রটা ভেঙে দেখানো — কোন মান কোথায় বসে, কোন শর্তে সূত্রটা খাটে। মুখস্থ না, চোখে দেখে বেছে নেওয়া।",
    href: "/physics/work-power-energy#lab-work",
    link: "Formula Lab-এ সূত্র ভেঙে দেখো",
  },
  {
    answer:
      "Kinetics-এর উত্তর: উদ্দীপকটাই সিমুলেশন হয়ে চোখের সামনে জীবন্ত হয় — ঘটনাটা আগে দেখো, তারপর প্রশ্নটা পড়ো। স্লাইডার বদলালে উদ্দীপকের সংখ্যাও বদলে যায়।",
    href: "/physics/work-power-energy#cq",
    link: "উদ্দীপক-সিমুলেশনটা দেখো",
  },
  {
    answer:
      "Kinetics-এর উত্তর: আটকালে একা ঘুরতে হবে না — প্রতিটি প্রশ্নের পাশে ‘সম্পর্কিত অংশ’ লিংক আছে; এক ক্লিকে ঠিক নোটের ওই অংশটায় ফিরে যাওয়া যায়। ৩৯১টি প্রশ্নের ব্যাংকের প্রতিটিতেই এই লিংক আছে।",
    href: "/physics/work-power-energy/questions",
    link: "প্রশ্ন ব্যাংকটা দেখো",
  },
  {
    answer:
      "Kinetics-এর উত্তর: দুটি অবস্থা সিমুলেশনে পাশাপাশি বদলে দেখো — যেমন শক্তির সিমুলেশনে দুই উচ্চতায় PE আর KE-র বার পাশাপাশি বদলায়; তুলনাটা তখন মুখস্থ না, চোখে দেখা।",
    href: "/physics/work-power-energy#sim-energy",
    link: "দুই অবস্থা পাশাপাশি দেখো",
  },
  {
    answer:
      "Kinetics-এর উত্তর: প্রতিটি CQ অনুশীলনীতে ঘ-এর রায় ধাপে ধাপে সাজানো — কোন মান বের করে, কোন শর্তে, কোন সিদ্ধান্ত। আর সিমুলেশনে মান বদলালে রায়টা কীভাবে বদলে যায়, সেটাও নিজে দেখে নেওয়া যায়।",
    href: "/physics/work-power-energy#cq",
    link: "ঘ-এর রায়ের অনুশীলন দেখো",
  },
];

const bnDigits = ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮"];

/**
 * Three more pains students name in their own words (Facebook research,
 * 2026-12-05), each paired with the Kinetics answer that already exists
 * on the site — nothing promised that isn't built.
 */
export const moreFears = [
  {
    fear: "প্রশ্নে ভুল বা অসম্পূর্ণ তথ্য থাকলে মনে হয় দোষটা আমারই — হিসাব মিলছে না দেখে নিজেকেই সন্দেহ হয়।",
    answer:
      "Kinetics-এর উত্তর: অধ্যায়ে শেখানো ‘উত্তর যাচাই (Sanity Check)’ — চিহ্ন, একক আর সীমা মিলিয়ে দেখলেই বোঝা যায় উত্তরটা অসম্ভব কিনা। অসম্ভব হলে আগে উদ্দীপকের তথ্যটা যাচাই করো।",
    href: "/physics/work-power-energy#sanity-check",
    link: "অধ্যায়ে যাচাইয়ের ধাপটা দেখো",
  },
  {
    fear: "জানা প্রশ্নও পরীক্ষার হলে সময়ের অভাবে শেষ করা যায় না।",
    answer:
      "Kinetics-এর উত্তর: CQ-এর জন্য প্রায় ৩০ মিনিটের সময়-পরিকল্পনা (ক/খ/গ/ঘ ভাগসহ) আর টাইমার দিয়ে MCQ অনুশীলন — দুটোই অধ্যায় পেজে আছে।",
    href: "/physics/work-power-energy#cq-time-plan",
    link: "সময়-পরিকল্পনাটা দেখো",
  },
  {
    fear: "গ-এর হিসাবটা পারলেও খ (অনুধাবন)-তে গিয়ে আটকে যাই — ‘কেন’টা লিখতে পারি না।",
    answer:
      "Kinetics-এর উত্তর: প্রতিটি CQ অনুশীলনীতেই খ-এর প্রশ্ন ও সহজ ভাষায় নমুনা উত্তর দেওয়া — ‘কেন’ লেখার ধাঁচটা ধরে ধরে দেখানো হয়েছে।",
    href: "/physics/work-power-energy#cq",
    link: "খ-সহ CQ অনুশীলন দেখো",
  },
];

/** The exam fears as numbered prose rows separated by rules — no cards. */
export function FearsList() {
  return (
    <div className="mt-8 border-t border-line">
      {fears.map((f, i) => (
        <div
          key={f}
          className="flex items-baseline gap-4 border-b border-line py-4 sm:gap-6"
        >
          <span className="mono shrink-0 text-lg text-redpen">
            ০{bnDigits[i]}
          </span>
          <div>
            <p className="text-lg font-medium leading-relaxed">{f}</p>
            <p className="mt-1.5 max-w-3xl leading-relaxed text-navy/75">
              {fearAnswers[i].answer}{" "}
              <Link
                href={fearAnswers[i].href}
                className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
              >
                {fearAnswers[i].link} →
              </Link>
            </p>
          </div>
        </div>
      ))}
      {moreFears.map((f, i) => (
        <div
          key={f.fear}
          className="flex items-baseline gap-4 border-b border-line py-4 sm:gap-6"
        >
          <span className="mono shrink-0 text-lg text-redpen">
            ০{bnDigits[fears.length + i]}
          </span>
          <div>
            <p className="text-lg font-medium leading-relaxed">{f.fear}</p>
            <p className="mt-1.5 max-w-3xl leading-relaxed text-navy/75">
              {f.answer}{" "}
              <Link
                href={f.href}
                className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
              >
                {f.link} →
              </Link>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export const steps = [
  {
    name: "দেখো",
    text: "ঘটনাটা কীভাবে ঘটছে, নিজের চোখে দেখো।",
  },
  {
    name: "বদলাও",
    text: "সিমুলেশনের মান পরিবর্তন করে নতুন ফলাফল পরীক্ষা করো।",
  },
  {
    name: "বোঝো",
    text: "কেন এমন হলো, নিজে ব্যাখ্যা করার চেষ্টা করো।",
  },
  {
    name: "প্রয়োগ করো",
    text: "এবার সেই ধারণা দিয়ে বইয়ের অঙ্ক ও CQ সমাধান করো।",
  },
];

/** The four steps as a numbered contents list, two columns on desktop. */
export function StepsList({ dark }: { dark?: boolean }) {
  return (
    <div
      className={`mt-8 grid gap-x-10 sm:grid-cols-2 ${
        dark ? "text-cream" : ""
      }`}
    >
      {steps.map((s, i) => (
        <div
          key={s.name}
          className={`flex gap-4 border-t py-5 ${
            dark ? "border-cream/20" : "border-line"
          }`}
        >
          <span
            className={`font-display text-3xl leading-none ${
              dark ? "text-mustard" : "text-mustard-deep"
            }`}
          >
            ০{bnDigits[i]}
          </span>
          <div>
            <h3 className="text-lg font-bold">{s.name}।</h3>
            <p
              className={`mt-1 leading-relaxed ${
                dark ? "text-cream/85" : "text-navy/75"
              }`}
            >
              {s.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export const subjects = [
  {
    name: "Physics",
    bn: "পদার্থবিজ্ঞান",
    desc: "আপাতত প্রাসের গতির সিমুলেশন ও অধ্যায় ৫ (কাজ, শক্তি ও ক্ষমতা)-এর পূর্ণাঙ্গ ডেমো লাইভ আছে। বাকি অধ্যায়ের সিমুলেশন পর্যায়ক্রমে আসছে।",
    live: true,
    href: "/physics",
  },
  {
    name: "Chemistry",
    bn: "রসায়ন",
    desc: "পরমাণুর গঠন, রাসায়নিক বন্ধন, বিক্রিয়া ও সাম্যাবস্থার মতো বিষয়গুলো বুঝতে সিমুলেশন আসছে।",
    live: false,
    href: "/subjects",
  },
  {
    name: "Higher Mathematics",
    bn: "উচ্চতর গণিত",
    desc: "ফাংশন, গ্রাফ, ক্যালকুলাস ও অন্যান্য গাণিতিক বিষয়ের ধারণা আরও পরিষ্কার করতে সিমুলেশন আসছে।",
    live: false,
    href: "/subjects",
  },
  {
    name: "Biology",
    bn: "জীববিজ্ঞান",
    desc: "কোষ, জেনেটিক্স ও বিভিন্ন জৈবিক প্রক্রিয়া ধাপে ধাপে বুঝতে সিমুলেশন আসছে।",
    live: false,
    href: "/subjects",
  },
];

/** Subjects as a contents-page index: ruled rows, live subject first and fuller. */
export function SubjectsGrid() {
  return (
    <div className="mt-8 border-t-2 border-ink">
      {subjects.map((s, i) => (
        <div
          key={s.name}
          className={`grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline ${
            s.live ? "border-l-4 border-l-mustard pl-4" : ""
          }`}
        >
          <p className="mono text-sm text-navy/50 sm:col-span-1">
            ০{bnDigits[i]}
          </p>
          <div className="sm:col-span-4">
            <h3 className="font-display text-xl leading-snug">{s.bn}</h3>
            <p className="text-sm text-navy/55">
              {s.name} · ১ম ও ২য় পত্র
            </p>
          </div>
          <p className="leading-relaxed text-navy/75 sm:col-span-5">{s.desc}</p>
          <p className="sm:col-span-2 sm:text-right">
            {s.live ? (
              <Link
                href={s.href}
                className="font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
              >
                সিমুলেশন দেখো →
              </Link>
            ) : (
              <span className="text-sm font-medium text-navy/65">
                শীঘ্রই আসছে
              </span>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}

export const faqs = [
  {
    q: "KINETICS কি শুধু HSC শিক্ষার্থীদের জন্য?",
    a: "মূলত একাদশ ও দ্বাদশ শ্রেণির বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য তৈরি।",
  },
  {
    q: "মোবাইলে ব্যবহার করা যাবে?",
    a: "হ্যাঁ, মোবাইল ও কম্পিউটার দুটোতেই ব্যবহার করা যাবে।",
  },
  {
    q: "এটা কি কোচিং বা বইয়ের বিকল্প?",
    a: "না। তোমার বইয়ের পড়া ও ক্লাসের সঙ্গে বিষয়গুলো আরও ভালোভাবে বোঝার জন্য এটি ব্যবহার করতে পারো।",
  },
  {
    q: "ডেমো দেখতে কি লগইন লাগবে?",
    a: "না। ডেমো সবার জন্য খোলা — লগইন ছাড়াই সিমুলেশন ও পূর্ণাঙ্গ অধ্যায় ডেমো চালানো যায়।",
  },
  {
    q: "এখানে পড়লেই কি বোর্ডে ‘কমন’ প্রশ্ন পাবো?",
    a: "Kinetics ‘কমন’ আসার কোনো গ্যারান্টি দেয় না। আমরা শেখাই উদ্দীপক ডিকোড করা আর উত্তর যাচাই করা — যাতে প্রশ্ন নতুন, কঠিন বা ত্রুটিপূর্ণ হলেও নিজে চেষ্টা করে সামলানো যায়।",
  },
  {
    q: "সব বিষয় কি এখনই পাওয়া যাচ্ছে?",
    a: "বর্তমানে পদার্থবিজ্ঞানের সিমুলেশন উপলব্ধ। বাকি বিষয়গুলো পর্যায়ক্রমে যুক্ত হবে।",
  },
  {
    q: "মেম্বারশিপ ছাড়া ব্যবহার করা যাবে?",
    a: "হ্যাঁ। নির্বাচিত ফ্রি ডেমো ব্যবহার করে দেখতে পারবে।",
  },
];

/** FAQ entries as ruled prose rows — question in serif, answer below. */
export function FaqRows({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <div key={f.q} className="border-b border-line py-5">
          <h3 className="font-display text-lg leading-snug">{f.q}</h3>
          <p className="mt-1.5 max-w-3xl leading-relaxed text-navy/75">{f.a}</p>
        </div>
      ))}
    </div>
  );
}
