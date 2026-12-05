import Link from "next/link";
import ProjectileSim from "@/components/ProjectileSim";
import { SectionTitle, SubjectsGrid, fears, steps, faqs } from "@/components/Sections";

export default function Home() {
  return (
    <>
      {/* HERO — v2 copy, Section 01 */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="text-sm font-bold tracking-widest text-mustard">
            HSC বিজ্ঞান বিভাগ | একাদশ ও দ্বাদশ শ্রেণি · HSC 2027
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-snug sm:text-4xl">
            বিজ্ঞানে ভালো ফল করতে হলে, শুধু পড়লে হবে না। বুঝতে হবে।
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-cream/85">
            বইয়ের সূত্রগুলো পড়ছ, অঙ্কও করছ। কিন্তু কিছু বিষয় এখনো পরিষ্কার
            হচ্ছে না? বিজ্ঞানের বিষয়গুলো বুঝতে হলে ঘটনাগুলো কীভাবে ঘটছে,
            সেটাও দেখতে হবে। KINETICS-এ পদার্থবিজ্ঞানসহ বিজ্ঞানের বিভিন্ন
            বিষয়ের সিমুলেশন নিজে চালিয়ে দেখো।
          </p>
          <p className="mt-3 max-w-2xl font-semibold text-mustard">
            HSC 2027: বিজ্ঞান কি কঠিন মনে হয়? একটা সিমুলেশন চালিয়ে দেখলেই
            বুঝবে — কঠিন না, শুধু দেখা হয়নি।
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/simulations"
              className="rounded-full bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-2"
            >
              সিমুলেশন চালিয়ে দেখো
            </Link>
            <Link
              href="/subjects"
              className="rounded-full border border-cream/50 px-6 py-3 font-semibold hover:border-mustard hover:text-mustard"
            >
              বিষয়গুলো দেখো
            </Link>
            <Link
              href="/demo"
              className="rounded-full border border-cream/50 px-6 py-3 font-semibold hover:border-mustard hover:text-mustard"
            >
              ফ্রি ডেমো
            </Link>
          </div>
        </div>
      </section>

      {/* LIVE SIMULATION — v2 Section 02 */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionTitle
          kicker="LIVE SIMULATION"
          title="একটা পরীক্ষা করে দেখবে?"
          sub="একটি বলকে ৩০° কোণে ছুড়ে দাও। এবার ৪৫° করো। দেখো, বলের গতিপথ কীভাবে বদলে যায়। শুধু দেখে যেয়ো না — নিজে কোণ বদলাও, বেগ বদলাও। কী হচ্ছে বোঝার চেষ্টা করো।"
        />
        <div className="mx-auto mt-8 max-w-4xl">
          <ProjectileSim showCQ />
        </div>
      </section>

      {/* EXAM FEARS — v2 Section 03 */}
      <section className="bg-cream-2/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle
            kicker="HSC SCIENCE STUDENTS-এর পরিচিত কিছু সমস্যা"
            title="পরীক্ষার হলে এই সমস্যাগুলো কি তোমারও হয়?"
          />
          <div className="mx-auto mt-8 grid max-w-4xl gap-3">
            {fears.map((f, i) => (
              <div
                key={f}
                className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/10"
              >
                <span className="text-xl font-bold text-mustard-2">
                  ০{["১", "২", "৩", "৪", "৫"][i]}
                </span>
                <p className="font-medium leading-relaxed">{f}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-navy/75">
            এগুলো কাটিয়ে উঠতে হলে শুধু বেশি বেশি অঙ্ক করলেই হবে না।
            বিষয়গুলো ভালোভাবে বুঝতে হবে।
          </p>
        </div>
      </section>

      {/* APPROACH — v2 Section 04 */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionTitle
          title="এবার একটু অন্যভাবে পড়ে দেখো।"
          sub="বইয়ের যে বিষয়টা বুঝতে সমস্যা হচ্ছে, সেটার সিমুলেশন চালাও।"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.name} className="rounded-3xl bg-navy p-5 text-cream">
              <p className="text-sm font-bold text-mustard">ধাপ {i + 1}</p>
              <h3 className="mt-1 text-xl font-bold">{s.name}।</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/85">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CQ FOCUS — v2 Section 06 */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center">
          <p className="text-sm font-bold tracking-widest text-mustard">
            CQ PRACTICE — আমাদের মূল ফোকাস
          </p>
          <h2 className="mx-auto mt-2 max-w-3xl text-2xl font-bold leading-snug sm:text-3xl">
            CQ দেখেই ঘাবড়ে যেও না। আগে উদ্দীপকটা বোঝো।
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-cream/85">
            একটি সৃজনশীল প্রশ্নে কী দেওয়া আছে, কী জানতে চেয়েছে এবং কোন
            ধারণাটি ব্যবহার করতে হবে — এসব বুঝে তারপর সমাধান শুরু করো।
            Kinetics-এ উদ্দীপকটাই সিমুলেশন হয়ে চোখের সামনে জীবন্ত হয়, আর
            স্লাইডার বদলালে প্রশ্নের সংখ্যা আর সমাধানও সঙ্গে সঙ্গে বদলে যায়।
            MCQ অনুশীলনও থাকছে — তবে মূল জোর CQ-তেই।
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/simulations"
              className="inline-block rounded-full bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-2"
            >
              CQ ডেমো চালাও
            </Link>
            <Link
              href="/physics/work-power-energy"
              className="inline-block rounded-full border border-mustard px-6 py-3 font-bold text-mustard hover:bg-mustard hover:text-navy"
            >
              পূর্ণাঙ্গ অধ্যায় ডেমো: কাজ, শক্তি ও ক্ষমতা
            </Link>
          </div>
        </div>
      </section>

      {/* SUBJECTS — v2 Section 05 */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionTitle title="তোমার HSC-এর বিষয়গুলো" />
        <SubjectsGrid />
      </section>

      {/* MEMBERSHIP TEASER */}
      <section className="bg-cream-2/60">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center">
          <SectionTitle
            title="এবার পুরো অধ্যায় ধরে অনুশীলন করো।"
            sub="একটা সিমুলেশন দিয়ে শুরু করো। ভালো লাগলে মেম্বারশিপ নাও — এককালীন পেমেন্ট, মাসে মাসে নয়।"
          />
          <p className="mt-6 text-lg">
            <span className="font-bold text-navy/50 line-through">৳১,২০০</span>{" "}
            <span className="text-3xl font-bold text-mustard-2">৳১৯৯</span>{" "}
            <span className="text-sm font-semibold">
              — স্বাধীনতার মাস উপলক্ষে, পুরো ডিসেম্বর জুড়ে এই অফার
            </span>
          </p>
          <Link
            href="/membership"
            className="mt-5 inline-block rounded-full bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
          >
            মেম্বারশিপের বিবরণ দেখো
          </Link>
        </div>
      </section>

      {/* FAQ TEASER — v2 Section 08 (first 3) */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <SectionTitle title="সাধারণ জিজ্ঞাসা" />
        <div className="mt-8 space-y-3">
          {faqs.slice(0, 3).map((f) => (
            <div key={f.q} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/10">
              <h3 className="font-bold">{f.q}</h3>
              <p className="mt-1 leading-relaxed text-navy/75">{f.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 text-center">
          <Link href="/faq" className="font-semibold text-mustard-2 underline">
            সব প্রশ্ন দেখো →
          </Link>
        </div>
      </section>

      {/* FINAL CTA — v2 Section 09 */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center">
          <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
            বুঝে পড়ো। নিজে করে দেখো। আত্মবিশ্বাস নিয়ে পরীক্ষায় বসো।
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-cream/85">
            বিজ্ঞানের বিষয়গুলো কঠিন মনে হলে থেমে যেয়ো না। যে জায়গায় আটকে
            যাচ্ছ, সেখান থেকেই আবার শুরু করো।
          </p>
          <Link
            href="/simulations"
            className="mt-6 inline-block rounded-full bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-2"
          >
            একটি সিমুলেশন চালিয়ে দেখো
          </Link>
          <p className="mt-8 font-bold tracking-wide">
            KINETICS<span className="text-mustard">.</span>
          </p>
          <p className="text-cream/75">পড়ো বুঝে, পরীক্ষা করো নিজে।</p>
        </div>
      </section>
    </>
  );
}
