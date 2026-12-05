import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle, faqs } from "@/components/Sections";

export const metadata: Metadata = { title: "FAQ — Kinetics" };

const extra = [
  {
    q: "মেম্বারশিপের দাম কত? মাসে মাসে দিতে হবে?",
    a: "না, মাসিক নয় — মেম্বারশিপ এককালীন পেমেন্ট। নিয়মিত মূল্য ৳১,২০০; স্বাধীনতার মাস উপলক্ষে পুরো ডিসেম্বর জুড়ে অফার মূল্য ৳১৯৯।",
  },
  {
    q: "পেমেন্ট কীভাবে করবো?",
    a: "bKash, Nagad, Rocket, Upay, Visa, Mastercard ও ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্টের ব্যবস্থা আসছে — বিস্তারিত নির্দেশনা শীঘ্রই মেম্বারশিপ পেজে সক্রিয় হবে।",
  },
  {
    q: "CQ কীভাবে অনুশীলন করবো?",
    a: "প্রতিটি CQ-এর উদ্দীপক সিমুলেশন আকারে দেওয়া থাকে। স্লাইডার বদলে সংখ্যা বদলাও — প্রশ্নের সমাধানও সঙ্গে সঙ্গে বদলে যাবে, যাতে যুক্তিটা নিজে বুঝতে পারো।",
  },
];

export default function FaqPage() {
  const all = [...faqs, ...extra];
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionTitle
        title="সাধারণ জিজ্ঞাসা (FAQ)"
        sub="তোমার প্রশ্নের উত্তর এখানে না থাকলে যোগাযোগ পেজ থেকে আমাদের লিখো।"
      />
      <div className="mt-8 space-y-3">
        {all.map((f) => (
          <div key={f.q} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/10">
            <h3 className="font-bold">{f.q}</h3>
            <p className="mt-1 leading-relaxed text-navy/75">{f.a}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link href="/contact" className="font-semibold text-mustard-2 underline">
          যোগাযোগ করো →
        </Link>
      </p>
    </section>
  );
}
