import type { Metadata } from "next";
import Link from "next/link";
import ProjectileSim from "@/components/ProjectileSim";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "সিমুলেশন — Kinetics" };

const coming = [
  { name: "ভেক্টর (Vector)", note: "উপাংশ ও লব্ধি — গ্রাফে নিজে বদলে দেখো" },
  { name: "নিউটনীয় বলবিদ্যা", note: "বল, ত্বরণ ও ঘর্ষণ নিয়ে পরীক্ষা" },
];

export default function SimulationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="সিমুলেশন লাইব্রেরি"
        title="সিমুলেশন লাইব্রেরি"
        sub="স্লাইডার বদলাও — সিমুলেশন, সংখ্যা, CQ প্রশ্ন আর তার সমাধান, সব একসঙ্গে বদলে যাবে। এটাই Kinetics-এর মূল পদ্ধতি। নিচের প্রাসের গতির সিমুলেশনটি এখনই চালিয়ে দেখো।"
      />
      <div className="mt-8 max-w-4xl">
        <ProjectileSim showCQ defaultAngle={30} defaultSpeed={20} />
      </div>
      <p className="mt-4 max-w-4xl border-l-4 border-mustard bg-cream-2/70 p-4 text-sm leading-relaxed text-navy/80">
        যাচাই করে দেখো: ৩০° কোণে 20 m/s বেগে ছুড়লে পাল্লা (Range) ≈ 35.35 m,
        সর্বোচ্চ উচ্চতা ≈ 5.10 m, বিচরণকাল ≈ 2.04 s। আর ফুটবল CQ-তে বল গোলপোস্টের
        কাছে 2.62 m উচ্চতায় থাকে — ক্রসবার 2.44 m-এর উপরে, তাই গোল হয় না।
      </p>

      <p className="mt-10 max-w-4xl leading-relaxed text-navy/80">
        কাজ, শক্তি ও ক্ষমতার সিমুলেশনগুলো (কোণে টানা ব্লক, স্প্রিং, পড়ন্ত বস্তু,
        পাম্প) ইতিমধ্যে লাইভ আছে{" "}
        <Link
          href="/physics/work-power-energy"
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          অধ্যায় ৫-এর ডেমো পেজে
        </Link>
        ।
      </p>

      <h3 className="mt-14 font-display text-xl">আরও সিমুলেশন আসছে</h3>
      <div className="mt-2 max-w-4xl border-t border-line">
        {coming.map((c, i) => (
          <div
            key={c.name}
            className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4"
          >
            <span className="mono text-sm text-navy/50">০{["১", "২", "৩"][i]}</span>
            <h4 className="font-bold">{c.name}</h4>
            <p className="flex-1 text-sm leading-relaxed text-navy/70">{c.note}</p>
            <span className="text-sm font-medium text-navy/65">শীঘ্রই আসছে</span>
          </div>
        ))}
      </div>
    </section>
  );
}
