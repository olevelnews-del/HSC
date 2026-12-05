import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "মেম্বারশিপ — Kinetics" };

const methods = [
  "bKash",
  "Nagad",
  "Rocket",
  "Upay",
  "Visa",
  "Mastercard",
  "ব্যাংক ট্রান্সফার (Bank Transfer)",
];

export default function MembershipPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        kicker="MEMBERSHIP"
        title="এবার পুরো অধ্যায় ধরে অনুশীলন করো।"
        sub="একটা সিমুলেশন দিয়ে শুরু করো। ভালো লাগলে মেম্বারশিপ নাও।"
      />

      <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
        {/* Free Demo */}
        <div className="flex flex-col rounded-3xl bg-white p-6 shadow ring-1 ring-navy/10">
          <h3 className="text-lg font-bold">Free Demo</h3>
          <p className="mt-2 text-3xl font-bold">৳০</p>
          <ul className="mt-4 flex-1 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-navy/80">
            <li>নির্বাচিত সিমুলেশন</li>
            <li>CQ Decoding ডেমো</li>
            <li>নিজে পরীক্ষা করে দেখার সুযোগ</li>
          </ul>
          <Link
            href="/demo"
            className="mt-5 rounded-full bg-cream-2 px-5 py-2.5 text-center font-bold hover:bg-mustard"
          >
            ফ্রি ডেমো চালাও
          </Link>
        </div>

        {/* Full access — one-time */}
        <div className="relative flex flex-col rounded-3xl bg-navy p-6 text-cream shadow ring-2 ring-mustard">
          <span className="absolute -top-3 left-6 rounded-full bg-mustard px-3 py-1 text-xs font-bold text-navy">
            স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর জুড়ে এই অফার
          </span>
          <h3 className="mt-2 text-lg font-bold">Kinetics মেম্বারশিপ</h3>
          <p className="mt-2">
            <span className="text-lg text-cream/60 line-through">৳১,২০০</span>{" "}
            <span className="text-4xl font-bold text-mustard">৳১৯৯</span>{" "}
            <span className="text-sm font-semibold">এককালীন পেমেন্ট</span>
          </p>
          <ul className="mt-4 flex-1 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-cream/90">
            <li>উপলব্ধ সব বিষয়ের সিমুলেশন</li>
            <li>অধ্যায়ভিত্তিক notes ও কনটেন্ট</li>
            <li>CQ অনুশীলন — উদ্দীপক, প্রশ্ন ও ধাপে ধাপে সমাধান</li>
            <li>MCQ অনুশীলন</li>
            <li>Board question-এর সমাধান</li>
          </ul>
          <Link
            href="/login"
            className="mt-5 rounded-full bg-mustard px-5 py-2.5 text-center font-bold text-navy hover:bg-mustard-2"
          >
            মেম্বারশিপ নাও
          </Link>
        </div>
      </div>

      {/* Payment methods */}
      <div className="mx-auto mt-10 max-w-4xl rounded-3xl bg-white p-6 shadow ring-1 ring-navy/10">
        <h3 className="text-center text-lg font-bold">পেমেন্টের মাধ্যম</h3>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {methods.map((m) => (
            <span
              key={m}
              className="rounded-full border-2 border-navy/10 bg-cream px-4 py-2 text-sm font-bold"
            >
              {m}
            </span>
          ))}
        </div>
        <p className="mt-4 text-center text-sm leading-relaxed text-navy/70">
          অনলাইন পেমেন্টের বিস্তারিত (নম্বর ও নির্দেশনা) খুব শীঘ্রই এই পেজে
          সক্রিয় করা হবে। ততদিন যেকোনো প্রশ্নে{" "}
          <Link href="/contact" className="font-semibold text-mustard-2 underline">
            যোগাযোগ করো
          </Link>
          ।
        </p>
      </div>
    </section>
  );
}
