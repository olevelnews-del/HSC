import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";
import LockedContent from "@/components/LockedContent";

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

const freeFeatures = [
  "নির্বাচিত সিমুলেশন",
  "CQ Decoding ডেমো",
  "নিজে পরীক্ষা করে দেখার সুযোগ",
];

const memberFeatures = [
  "বর্তমানে লাইভ: পদার্থবিজ্ঞান অধ্যায় ৫-এর পূর্ণাঙ্গ notes, Formula Lab ও সিমুলেশন",
  "CQ অনুশীলন — উদ্দীপক, প্রশ্ন ও ধাপে ধাপে সমাধান",
  "MCQ অনুশীলন",
  "বোর্ড-প্যাটার্ন প্রশ্নের সমাধান ও অনুশীলন",
  "নতুন অধ্যায় ও বিষয় যুক্ত হলে সেগুলোও এই একই মেম্বারশিপে পাওয়া যাবে",
];

export default function MembershipPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="মেম্বারশিপ"
        title="এবার পুরো অধ্যায় ধরে অনুশীলন করো।"
        sub="একটা সিমুলেশন দিয়ে শুরু করো। ভালো লাগলে মেম্বারশিপ নাও।"
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Free Demo — the smaller, plain column */}
        <div className="flex flex-col border border-line bg-white p-6 lg:col-span-4">
          <h3 className="font-display text-xl">Free Demo</h3>
          <p className="mono mt-3 text-3xl font-semibold">৳০</p>
          <ul className="mt-5 flex-1">
            {freeFeatures.map((f) => (
              <li
                key={f}
                className="border-t border-line py-2.5 text-sm leading-relaxed text-navy/80"
              >
                {f}
              </li>
            ))}
          </ul>
          <Link
            href="/demo"
            className="mt-6 border border-line bg-cream-2 px-5 py-2.5 text-center font-bold hover:bg-mustard"
          >
            ফ্রি ডেমো চালাও
          </Link>
        </div>

        {/* Full access — one-time, the wide ink panel */}
        <div className="flex flex-col border border-ink bg-navy text-cream lg:col-span-8">
          <p className="bg-mustard px-6 py-2.5 text-sm font-bold text-navy">
            স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর জুড়ে এই অফার
          </p>
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <h3 className="font-display text-xl">Kinetics মেম্বারশিপ</h3>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-4">
              <span className="mono text-lg text-cream/60 line-through">
                ৳১,২০০
              </span>
              <span className="mono text-4xl font-semibold text-mustard">
                ৳১৯৯
              </span>
              <span className="text-sm font-semibold">
                এককালীন পেমেন্ট — মাসে মাসে নয়
              </span>
            </p>
            <ul className="mt-6 flex-1 sm:columns-2 sm:gap-10">
              {memberFeatures.map((f) => (
                <li
                  key={f}
                  className="border-t border-cream/15 py-2.5 text-sm leading-relaxed text-cream/90"
                >
                  {f}
                </li>
              ))}
            </ul>
            <p className="annot mt-4 text-lg">
              পুরো ডিসেম্বরই এই দামে পাওয়া যাবে →
            </p>
            <Link
              href="/contact"
              className="mt-4 rounded-md bg-mustard px-5 py-3 text-center font-bold text-navy hover:bg-mustard-deep hover:text-cream"
            >
              মেম্বারশিপ নিতে যোগাযোগ করো
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              অনলাইন পেমেন্ট এখনো সক্রিয় হয়নি — আপাতত WhatsApp-এ যোগাযোগ করলেই
              মেম্বারশিপ নেওয়া যাবে।
            </p>
          </div>
        </div>
      </div>

      {/* What membership unlocks — and what it does not */}
      <div className="mt-12 max-w-4xl border-t-2 border-ink pt-8">
        <h3 className="font-display text-xl">মেম্বারশিপ নিলে কী খুলবে</h3>
        <ul className="mt-4 max-w-3xl">
          {[
            "নতুন অধ্যায় প্রকাশের সঙ্গে সঙ্গে তার পুরো নোট, Formula Lab, সিমুলেশন আর প্রশ্ন ব্যাংক — একই মেম্বারশিপে, বাড়তি খরচ ছাড়া।",
            "অধ্যায় ৫ (ডেমো) সবসময় সবার জন্য খোলা থাকবে — মেম্বারশিপ ছাড়াও।",
          ].map((f) => (
            <li
              key={f}
              className="border-t border-line py-2.5 text-sm leading-relaxed text-navy/80"
            >
              {f}
            </li>
          ))}
        </ul>
        <p className="annot mt-4 text-lg">
          যা মেম্বারশিপ করে না: "কমন" প্রশ্নের গ্যারান্টি দেয় না, পরীক্ষার
          ফলাফলের প্রতিশ্রুতি দেয় না — আমরা শেখাই উদ্দীপক ডিকোড আর উত্তর
          যাচাই, যাতে নতুন বা কঠিন প্রশ্ন এলেও নিজে সামলাতে পারো।
        </p>

        {/* Sample of how a locked chapter section looks — labelled as a
            sample; the grey bars are placeholders, not chapter content. */}
        <p className="mt-8 text-sm font-bold text-mustard-deep">
          নমুনা — ভবিষ্যৎ অধ্যায়ের একটি অংশ এভাবে তালাবদ্ধ থাকবে:
        </p>
        <div className="mt-3 max-w-3xl">
          <LockedContent title="এই অধ্যায়ের অংশ মেম্বারশিপে খুলবে">
            <div className="space-y-3 p-6">
              <div className="h-5 w-2/3 rounded-sm bg-paper-deep" />
              <div className="h-4 w-full rounded-sm bg-paper-deep" />
              <div className="h-4 w-11/12 rounded-sm bg-paper-deep" />
              <div className="h-4 w-3/4 rounded-sm bg-paper-deep" />
              <div className="h-24 w-full rounded-sm bg-paper-deep" />
            </div>
          </LockedContent>
        </div>
      </div>

      {/* Payment methods */}
      <div className="mt-12 max-w-4xl">
        <h3 className="font-display text-xl">পেমেন্টের মাধ্যম</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {methods.map((m) => (
            <span
              key={m}
              className="border border-line bg-white px-4 py-2 text-sm font-bold"
            >
              {m}
            </span>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy/70">
          অনলাইন পেমেন্টের বিস্তারিত (নম্বর ও নির্দেশনা) খুব শীঘ্রই এই পেজে সক্রিয় করা
          হবে। ততদিন যেকোনো প্রশ্নে{" "}
          <Link
            href="/contact"
            className="font-semibold text-mustard-deep underline underline-offset-4"
          >
            যোগাযোগ করো
          </Link>
          ।
        </p>
      </div>
    </section>
  );
}
