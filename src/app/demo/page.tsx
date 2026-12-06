import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "অধ্যায় ৫ — পুরোটা ফ্রি — Kinetics" };

export default function DemoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="অধ্যায় ৫ · পুরোটা ফ্রি · ৳০"
        title="অধ্যায় ৫ — পুরোটা ফ্রি, নিজে চালিয়ে দেখো"
        sub="মেম্বারশিপ ছাড়াই Kinetics কীভাবে কাজ করে, তা নিজে পরীক্ষা করে দেখো। অধ্যায় ৫ পুরোটা ফ্রি — লগইন লাগবে না; অধ্যায়টা প্রথমবার খুলতে শুধু নাম, স্কুল আর মোবাইল নম্বরটা দিতে হয়।"
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="border border-line bg-white p-6 lg:col-span-5">
          <p className="text-sm font-bold text-mustard-deep">এখনই উপলব্ধ</p>
          <h3 className="mt-1 text-lg font-bold">প্রাসের গতি + সংযুক্ত CQ</h3>
          <p className="mt-2 text-sm leading-relaxed text-navy/75">
            স্লাইডার বদলাও, গতিপথ দেখো, আর দেখো কীভাবে ফুটবল CQ-এর সংখ্যা ও সমাধান
            তোমার দেওয়া মানের সঙ্গে সঙ্গে বদলে যায়।
          </p>
          <Link
            href="/simulations"
            className="mt-4 inline-block rounded-md bg-mustard px-5 py-2.5 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
          >
            সিমুলেশন চালাও
          </Link>
        </div>
        <div className="border border-ink bg-navy p-6 text-cream sm:p-8 lg:col-span-7">
          <p className="text-sm font-bold text-mustard">
            এখনই উপলব্ধ · পুরোটা ফ্রি · অধ্যায় ৫
          </p>
          <h3 className="mt-1 text-lg font-bold">
            অধ্যায় ৫ — পুরোটা ফ্রি: কাজ, শক্তি ও ক্ষমতা
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-cream/85">
            একটি পুরো অধ্যায় — হাতে-লেখা ধাঁচের notes, প্রতিটি সূত্রের Formula Lab,
            প্রধান ধারণাগুলোর পাশে simulation, CQ অনুশীলন ও MCQ কুইজ একসঙ্গে। নিচের
            বাটন চাপলেই এই অধ্যায়ে পৌঁছে যাবে।
          </p>
          <Link
            href="/physics/work-power-energy"
            className="mt-4 inline-block rounded-md bg-mustard px-5 py-2.5 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
          >
            অধ্যায় ৫ খোলো
          </Link>
        </div>
      </div>
    </section>
  );
}
