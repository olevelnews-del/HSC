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
    answer: "প্রতিটি নোটে Formula Lab, সূত্র ভেঙে, মান বসিয়ে।",
    href: "/physics/work-power-energy#lab-work",
    link: "Formula Lab",
  },
  {
    answer: "উদ্দীপকটাই সিমুলেশন হয়ে চোখের সামনে আসে।",
    href: "/physics/work-power-energy#cq",
    link: "CQ অনুশীলন",
  },
  {
    answer: "প্রতিটি প্রশ্নে ‘সম্পর্কিত অংশ’ লিংক থাকে। এক ক্লিকে নোটের ওই অংশে যেতে পারো।",
    href: "/physics/work-power-energy/questions",
    link: "প্রশ্ন ব্যাংক",
  },
  {
    answer: "সিমুলেশনে দুই অবস্থা পাশাপাশি বদলে দেখা যায়।",
    href: "/physics/work-power-energy#sim-energy",
    link: "শক্তির সিমুলেশন",
  },
  {
    answer: "প্রতিটি CQ-তে ঘ-এর রায় ধাপে ধাপে সাজানো।",
    href: "/physics/work-power-energy#cq",
    link: "CQ অনুশীলন",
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
    fear: "প্রশ্নে ভুল বা অসম্পূর্ণ তথ্য থাকলে মনে হয় দোষটা আমারই। হিসাব ঠিক না থাকলে নিজের ওপরই সন্দেহ হয়।",
    answer: "উত্তর যাচাই করো, চিহ্ন, একক, সীমা মিলিয়ে দেখো।",
    href: "/physics/work-power-energy#sanity-check",
    link: "Sanity Check",
  },
  {
    fear: "জানা প্রশ্নও পরীক্ষার হলে সময় কম থাকলে শেষ করা যায় না।",
    answer: "CQ-তে ৩০ মিনিট ধরে পরিকল্পনা করতে হবে, MCQ-তে টাইমার দেখতে হবে। সময়ের হিসাব রাখতে হবে।",
    href: "/physics/work-power-energy#cq-time-plan",
    link: "সময়-পরিকল্পনা",
  },
  {
    fear: "গ-এর হিসাব করতে পারি, কিন্তু খ (অনুধাবন)-এ গিয়ে আটকে যাই, ‘কেন’টা লিখতে পারি না।",
    answer: "প্রতিটি CQ-তে খ-এর নমুনা উত্তর দেওয়া আছে।",
    href: "/physics/work-power-energy#cq",
    link: "CQ অনুশীলন",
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
    text: "সিমুলেশনের মান পাল্টাও আর নতুন ফলাফল দেখো।",
  },
  {
    name: "বোঝো",
    text: "কেন এমন হলো, নিজের ভাষায় ব্যাখ্যা করতে চেষ্টা করো।",
  },
  {
    name: "প্রয়োগ করো",
    text: "এবার ওই ধারণা দিয়ে বইয়ের অঙ্ক আর CQ সমাধান করো।",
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

export const subjects: {
  name: string;
  bn: string;
  desc: string;
  live: boolean;
  href: string;
  status?: string;
}[] = [
  {
    name: "Physics",
    bn: "পদার্থবিজ্ঞান",
    desc: "অধ্যায় ৫ (কাজ, শক্তি ও ক্ষমতা)-এর পূর্ণাঙ্গ ডেমো ফ্রি। অধ্যায় ২ (ভেক্টর) আর অধ্যায় ৩ (গতিবিদ্যা) তৈরি — নোট, সিমুলেশন, CQ ও MCQসহ। বাকি অধ্যায় পর্যায়ক্রমে আসছে।",
    live: true,
    href: "/physics",
  },
  {
    name: "Chemistry",
    bn: "রসায়ন",
    desc: "পরমাণুর গঠন, রাসায়নিক বন্ধন, বিক্রিয়া ও সাম্যাবস্থা বোঝার জন্য সিমুলেশন আসছে।",
    live: false,
    status: "শীঘ্রই আসবে",
    href: "/subjects",
  },
  {
    name: "Higher Mathematics",
    bn: "উচ্চতর গণিত",
    desc: "ফাংশন, গ্রাফ, ক্যালকুলাসসহ আরও কিছু গাণিতিক বিষয় সহজভাবে বুঝতে সিমুলেশন যুক্ত হবে।",
    live: false,
    status: "শীঘ্রই যোগ হচ্ছে",
    href: "/subjects",
  },
  {
    name: "Biology",
    bn: "জীববিজ্ঞান",
    desc: "কোষ, জেনেটিক্স এবং নানা জৈবিক প্রক্রিয়া ধাপে ধাপে বোঝার জন্য সিমুলেশন আসছে।",
    live: false,
    status: "শীঘ্রই আসবে",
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
                {s.status ?? "শীঘ্রই আসছে"}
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
    a: "KINETICS মূলত একাদশ ও দ্বাদশ শ্রেণির বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য তৈরি।",
  },
  {
    q: "মোবাইলে ব্যবহার করা যাবে?",
    a: "হ্যাঁ, মোবাইল আর কম্পিউটার দুটোতেই ব্যবহার করতে পারবেন।",
  },
  {
    q: "এটা কি কোচিং বা বইয়ের বিকল্প?",
    a: "এটা কোচিং বা বইয়ের জায়গা নেয় না। তুমি বই পড়া ও ক্লাসের সঙ্গে এগুলো আরও ভালো বুঝতে এটা কাজে লাগাতে পারো।",
  },
  {
    q: "ডেমো দেখতে কি লগইন লাগবে?",
    a: "লগইন লাগবে না। ডেমো অধ্যায়টা (অধ্যায় ৫) সবার জন্য ফ্রি — প্রথমবার খুলতে শুধু নাম, স্কুল/কলেজের নাম আর মোবাইল নম্বরটা দিতে হয়, একবারই। তারপর পুরো অধ্যায়, সিমুলেশন আর প্রশ্ন ব্যাংক খোলা।",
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
