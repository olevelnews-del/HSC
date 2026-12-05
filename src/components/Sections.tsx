import Link from "next/link";

export function SectionTitle({
  kicker,
  title,
  sub,
}: {
  kicker?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker && (
        <p className="text-sm font-bold tracking-widest text-mustard-2">
          {kicker}
        </p>
      )}
      <h2 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">
        {title}
      </h2>
      {sub && <p className="mt-3 leading-relaxed text-navy/75">{sub}</p>}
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

export const subjects = [
  {
    name: "Physics",
    bn: "পদার্থবিজ্ঞান",
    desc: "গতিবিদ্যা, ভেক্টর, বল, বিদ্যুৎ, চুম্বকত্বসহ বিভিন্ন অধ্যায়ের বিষয়গুলো সিমুলেশনে পরীক্ষা করে দেখো।",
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

export function SubjectsGrid() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {subjects.map((s) => (
        <div
          key={s.name}
          className="flex flex-col rounded-3xl bg-white p-5 shadow ring-1 ring-navy/10"
        >
          <p className="text-sm font-semibold text-mustard-2">{s.name}</p>
          <h3 className="mt-1 text-lg font-bold">{s.bn}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/75">
            {s.desc}
          </p>
          <p className="mt-2 text-xs text-navy/50">১ম ও ২য় পত্র</p>
          {s.live ? (
            <Link
              href={s.href}
              className="mt-3 rounded-full bg-navy px-4 py-2 text-center text-sm font-semibold text-cream hover:bg-navy-2"
            >
              পদার্থবিজ্ঞানের সিমুলেশন দেখো
            </Link>
          ) : (
            <span className="mt-3 rounded-full bg-cream-2 px-4 py-2 text-center text-sm font-semibold text-navy/60">
              শীঘ্রই আসছে
            </span>
          )}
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
    q: "সব বিষয় কি এখনই পাওয়া যাচ্ছে?",
    a: "বর্তমানে পদার্থবিজ্ঞানের সিমুলেশন উপলব্ধ। বাকি বিষয়গুলো পর্যায়ক্রমে যুক্ত হবে।",
  },
  {
    q: "মেম্বারশিপ ছাড়া ব্যবহার করা যাবে?",
    a: "হ্যাঁ। নির্বাচিত ফ্রি ডেমো ব্যবহার করে দেখতে পারবে।",
  },
];
