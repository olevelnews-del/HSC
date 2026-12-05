import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "ফ্রি ডেমো — Kinetics" };

export default function DemoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        kicker="FREE DEMO · ৳০"
        title="ফ্রি ডেমো — নিজে চালিয়ে দেখো"
        sub="মেম্বারশিপ ছাড়াই Kinetics কীভাবে কাজ করে, তা নিজে পরীক্ষা করে দেখো।"
      />
      <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow ring-1 ring-navy/10">
          <p className="text-sm font-bold text-mustard-2">এখনই উপলব্ধ</p>
          <h3 className="mt-1 text-lg font-bold">
            প্রাসের গতি + সংযুক্ত CQ ডেমো
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-navy/75">
            স্লাইডার বদলাও, গতিপথ দেখো, আর দেখো কীভাবে ফুটবল CQ-এর সংখ্যা ও
            সমাধান তোমার দেওয়া মানের সঙ্গে সঙ্গে বদলে যায়।
          </p>
          <Link
            href="/simulations"
            className="mt-4 inline-block rounded-full bg-mustard px-5 py-2.5 font-bold text-navy hover:bg-mustard-2"
          >
            ডেমো চালাও
          </Link>
        </div>
        <div className="rounded-3xl bg-navy p-6 text-cream">
          <p className="text-sm font-bold text-mustard">শীঘ্রই আসছে</p>
          <h3 className="mt-1 text-lg font-bold">
            পূর্ণাঙ্গ অধ্যায় ডেমো: কাজ, ক্ষমতা ও শক্তি
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-cream/85">
            একটি পুরো অধ্যায় — notes, প্রতিটি ধারণার simulation, board CQ-এর
            সমাধান ও MCQ অনুশীলন একসঙ্গে। এই পেজ থেকেই সেই অধ্যায়ে যাওয়া
            যাবে।
          </p>
          <Link
            href="/physics"
            className="mt-4 inline-block rounded-full border border-cream/50 px-5 py-2.5 font-semibold hover:border-mustard hover:text-mustard"
          >
            অধ্যায়ের কাঠামো দেখো
          </Link>
        </div>
      </div>
    </section>
  );
}
