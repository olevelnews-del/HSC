import Link from "next/link";
import ProjectileSim from "@/components/ProjectileSim";
import HomeSpringSim from "@/components/HomeSpringSim";
import HeroCanvas from "@/components/HeroCanvas";
import {
  SectionTitle,
  SubjectsGrid,
  FearsList,
  StepsList,
  FaqRows,
  faqs,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      {/* HERO — ink, asymmetric: text left, the live simulation fills the right */}
      <section id="projectile-sim" className="relative scroll-mt-24 bg-navy text-cream">
        <HeroCanvas />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-cream/70">
              HSC বিজ্ঞান বিভাগ · একাদশ ও দ্বাদশ শ্রেণি ·{" "}
              <span className="mono text-mustard">HSC 2027</span>
            </p>
            <h1 className="mt-4 text-3xl leading-snug sm:text-4xl">
              বিজ্ঞানে ভালো ফল করতে হলে, শুধু পড়লে হবে না।{" "}
              <span className="red-underline">বুঝতে হবে।</span>
            </h1>
            <p className="mt-5 leading-relaxed text-cream/85">
              বইয়ের সূত্রগুলো পড়ছ, অঙ্কও করছ। কিন্তু কিছু বিষয় এখনো পরিষ্কার
              হচ্ছে না? বিজ্ঞানের বিষয়গুলো বুঝতে হলে ঘটনাগুলো কীভাবে ঘটছে,
              সেটাও দেখতে হবে। KINETICS-এ পদার্থবিজ্ঞানসহ বিজ্ঞানের বিভিন্ন
              বিষয়ের সিমুলেশন নিজে চালিয়ে দেখো।
            </p>
            <p className="mt-4 font-semibold text-mustard">
              HSC 2027: বিজ্ঞান কি কঠিন মনে হয়? একটা সিমুলেশন চালিয়ে দেখলেই
              বুঝবে — কঠিন না, শুধু দেখা হয়নি।
            </p>
            <p className="annot mt-5 text-lg">
              ডানদিকের সিমুলেশনটা নিজে চালিয়ে দেখো ↓
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/physics/work-power-energy"
                className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
              >
                সিমুলেশন চালিয়ে দেখো
              </Link>
              <Link
                href="/subjects"
                className="rounded-md border border-cream/50 px-6 py-3 font-semibold hover:border-mustard hover:text-mustard"
              >
                বিষয়গুলো দেখো
              </Link>
              <Link
                href="/physics/work-power-energy"
                className="rounded-md border border-cream/50 px-6 py-3 font-semibold hover:border-mustard hover:text-mustard"
              >
                ফ্রি ডেমো
              </Link>
            </div>
          </div>
          <div className="text-ink lg:col-span-7">
            <ProjectileSim />
          </div>
        </div>
      </section>

      {/* SECOND LIVE DEMO — spring (a different sim from the hero's projectile) */}
      <section id="spring-sim" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
        <SectionTitle
          no="০১"
          label="লাইভ সিমুলেশন"
          title="এবার স্প্রিং টেনে দেখো"
          sub="ওপরে বল ছোড়া হলো। এবার আরেকরকম ঘটনা — একটা স্প্রিংকে টেনে ছেড়ে দাও। দেখো, কতটা শক্তি জমে, ছাড়লে ব্লকটা কত জোরে ছুটে যায়। শুধু দেখে যেয়ো না — নিজে k বদলাও, টান বদলাও, ভর বদলাও।"
        />
        <div className="mt-8 max-w-4xl">
          <HomeSpringSim />
        </div>
        <p className="annot mt-4 text-lg">
          এই স্প্রিংয়ের পুরো হিসাবটাই অধ্যায় ৫-এর নোট ৪-এ — CQ-সহ পুরো অধ্যায়{" "}
          <Link
            href="/physics/work-power-energy#s4"
            className="underline underline-offset-4 hover:text-ink"
          >
            এখানে →
          </Link>
        </p>
      </section>

      {/* EXAM FEARS */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            no="০২"
            label="সমস্যা"
            title="পরীক্ষার হলে এই সমস্যাগুলো কি তোমারও হয়?"
          />
          <div className="max-w-4xl">
            <FearsList />
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-navy/75">
            এগুলো কাটিয়ে উঠতে হলে শুধু বেশি বেশি অঙ্ক করলেই হবে না।
            বিষয়গুলো ভালোভাবে বুঝতে হবে।
          </p>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          no="০৩"
          label="পদ্ধতি"
          title="এবার একটু অন্যভাবে পড়ে দেখো।"
          sub="বইয়ের যে বিষয়টা বুঝতে সমস্যা হচ্ছে, সেটার সিমুলেশন চালাও।"
        />
        <StepsList />
      </section>

      {/* CQ FOCUS — the one full-bleed ink section */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            dark
            no="০৪"
            label="CQ অনুশীলন — আমাদের মূল ফোকাস"
            title="CQ দেখেই ঘাবড়ে যেও না। আগে উদ্দীপকটা বোঝো।"
          />
          <p className="mt-4 max-w-3xl leading-relaxed text-cream/85">
            একটি সৃজনশীল প্রশ্নে কী দেওয়া আছে, কী জানতে চেয়েছে এবং কোন
            ধারণাটি ব্যবহার করতে হবে — এসব বুঝে তারপর সমাধান শুরু করো।
            Kinetics-এ উদ্দীপকটাই সিমুলেশন হয়ে চোখের সামনে জীবন্ত হয়, আর
            স্লাইডার বদলালে প্রশ্নের সংখ্যা আর সমাধানও সঙ্গে সঙ্গে বদলে যায়।
            MCQ অনুশীলনও থাকছে — তবে মূল জোর CQ-তেই।
          </p>
          <p className="mt-4 text-cream/85">
            মনে রাখো: <span className="mono text-mustard">প্রতিটি CQ = ১০ নম্বর</span> —
            ক, খ, গ, ঘ মিলিয়ে। উদ্দীপকটা বোঝা মানেই অর্ধেক কাজ এগিয়ে যাওয়া।
          </p>
          <p className="annot mt-5 text-lg">
            Kinetics ‘কমন’ আসার গ্যারান্টি বিক্রি করে না — আমরা শেখাই উদ্দীপক
            ডিকোড আর উত্তর যাচাই, যাতে নতুন বা কঠিন প্রশ্ন এলেও নিজে সামলাতে
            পারো →
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/physics/work-power-energy#cq"
              className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
            >
              CQ ডেমো চালাও
            </Link>
            <Link
              href="/physics/work-power-energy"
              className="rounded-md border border-mustard px-6 py-3 font-bold text-mustard hover:bg-mustard hover:text-navy"
            >
              পূর্ণাঙ্গ অধ্যায় ডেমো: কাজ, শক্তি ও ক্ষমতা
            </Link>
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle no="০৫" label="বিষয়সমূহ" title="তোমার HSC-এর বিষয়গুলো" />
        <SubjectsGrid />
      </section>

      {/* MEMBERSHIP TEASER */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            no="০৬"
            label="মেম্বারশিপ"
            title="এবার পুরো অধ্যায় ধরে অনুশীলন করো।"
            sub="একটা সিমুলেশন দিয়ে শুরু করো। ভালো লাগলে মেম্বারশিপ নাও — এককালীন পেমেন্ট, মাসে মাসে নয়।"
          />
          <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="mono text-lg text-navy/50 line-through">৳১,২০০</span>
            <span className="mono text-4xl font-semibold">৳১৯৯</span>
            <span className="font-semibold">
              স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর জুড়ে এই অফার
            </span>
          </div>
          <Link
            href="/membership"
            className="mt-6 inline-block rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
          >
            মেম্বারশিপের বিবরণ দেখো
          </Link>
        </div>
      </section>

      {/* FAQ TEASER */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle no="০৭" label="জিজ্ঞাসা" title="সাধারণ জিজ্ঞাসা" />
        <div className="mt-2 max-w-4xl">
          <FaqRows items={faqs.slice(0, 4)} />
        </div>
        <p className="mt-6">
          <Link
            href="/faq"
            className="font-semibold text-mustard-deep underline underline-offset-4"
          >
            সব প্রশ্ন দেখো →
          </Link>
        </p>
      </section>

      {/* FINAL CTA */}
      <section className="border-t-2 border-ink">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="max-w-3xl text-2xl leading-snug sm:text-3xl">
            বুঝে পড়ো। নিজে করে দেখো। আত্মবিশ্বাস নিয়ে পরীক্ষায় বসো।
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-navy/75">
            বিজ্ঞানের বিষয়গুলো কঠিন মনে হলে থেমে যেয়ো না। যে জায়গায় আটকে
            যাচ্ছ, সেখান থেকেই আবার শুরু করো।
          </p>
          <Link
            href="/physics/work-power-energy"
            className="mt-6 inline-block rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
          >
            একটি সিমুলেশন চালিয়ে দেখো
          </Link>
          <p className="mt-10 text-sm text-navy/60">
            <span className="font-display text-lg text-ink">Kinetics</span> —
            পড়ো বুঝে, পরীক্ষা করো নিজে।
          </p>
        </div>
      </section>
    </>
  );
}
