import type { Metadata } from "next";
import ProjectileSim from "@/components/ProjectileSim";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "সিমুলেশন — Kinetics" };

const coming = [
  { name: "কাজ ও শক্তি (Work & Energy)", note: "কাজ, ক্ষমতা ও শক্তি অধ্যায়ের ডেমোর সঙ্গে আসছে" },
  { name: "ভেক্টর (Vector)", note: "উপাংশ ও লব্ধি — গ্রাফে নিজে বদলে দেখো" },
  { name: "নিউটনীয় বলবিদ্যা", note: "বল, ত্বরণ ও ঘর্ষণ নিয়ে পরীক্ষা" },
];

export default function SimulationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        kicker="SIMULATION LIBRARY"
        title="সিমুলেশন লাইব্রেরি"
        sub="স্লাইডার বদলাও — সিমুলেশন, সংখ্যা, CQ প্রশ্ন আর তার সমাধান, সব একসঙ্গে বদলে যাবে। এটাই Kinetics-এর মূল পদ্ধতি। নিচের প্রাসের গতির সিমুলেশনটি এখনই চালিয়ে দেখো।"
      />
      <div className="mx-auto mt-8 max-w-4xl">
        <ProjectileSim showCQ defaultAngle={30} defaultSpeed={20} />
      </div>
      <p className="mx-auto mt-4 max-w-4xl rounded-2xl bg-cream-2/70 p-4 text-center text-sm leading-relaxed text-navy/75">
        যাচাই করে দেখো: ৩০° কোণে 20 m/s বেগে ছুড়লে পাল্লা (Range) ≈ 35.35 m,
        সর্বোচ্চ উচ্চতা ≈ 5.10 m, বিচরণকাল ≈ 2.04 s। আর ফুটবল CQ-তে বল
        গোলপোস্টের কাছে 2.62 m উচ্চতায় থাকে — ক্রসবার 2.44 m-এর উপরে, তাই
        গোল হয় না।
      </p>

      <h3 className="mt-12 text-center text-xl font-bold">আরও সিমুলেশন আসছে</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {coming.map((c) => (
          <div key={c.name} className="rounded-3xl bg-white p-5 shadow ring-1 ring-navy/10">
            <h4 className="font-bold">{c.name}</h4>
            <p className="mt-1 text-sm leading-relaxed text-navy/70">{c.note}</p>
            <span className="mt-3 inline-block rounded-full bg-cream-2 px-3 py-1 text-sm font-semibold text-navy/60">
              শীঘ্রই আসছে
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
