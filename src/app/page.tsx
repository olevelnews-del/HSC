import Link from "next/link";
import ProjectileSim from "@/components/ProjectileSim";
import HomeSpringSim from "@/components/HomeSpringSim";
import HomeSpringPractice from "@/components/HomeSpringPractice";
import HeroCanvas from "@/components/HeroCanvas";
import {
  SectionTitle,
  SubjectsGrid,
  FearsList,
  StepsList,
  FaqRows,
  faqs,
} from "@/components/Sections";

/**
 * Home as a sales page, in the guidebook voice. Funnel:
 * ভয় (Exam Fears) → ফ্রি-তে নিজে চালিয়ে দেখো → পদ্ধতি → যা যা আছে তার
 * হিসাব → অফার → শেষে আবার ছোট করে অফার।
 * Honesty rules: no user counts, no testimonials, no percentages, no
 * result guarantees. The only price facts: ৳১,২০০ → ৳১৯৯, one-time,
 * স্বাধীনতার মাস offer for the whole of December.
 */
export default function Home() {
  return (
    <>
      {/* HERO — ink, asymmetric: text left, the live simulation fills the right.
          The H1 keeps the founder's difficulty theme (his rewrite); the
          supporting lines were tightened to outcome copy in the 2026-12-06
          research pass, after he delegated site copy. The sim is the proof. */}
      <section id="projectile-sim" className="relative scroll-mt-24 bg-navy text-cream">
        <HeroCanvas />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-cream/70">
              HSC বিজ্ঞান বিভাগ · একাদশ ও দ্বাদশ শ্রেণি
            </p>
            <p className="annot mt-3 text-lg">✎ HSC 2027 ব্যাচের জন্য</p>
            <h1 className="mt-4 text-3xl leading-snug sm:text-4xl">
              HSC 2027: বিজ্ঞান কি <span className="red-underline">কঠিন</span>{" "}
              লাগে?
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-cream/90">
              শুধু পড়া যথেষ্ট নয় — <span className="font-semibold">বুঝতে হবে।</span>{" "}
              প্রতিটা ধারণা সিমুলেশনে চালিয়ে, মান বদলে, নিজে যাচাই করে
              বোঝো।
            </p>
            <p className="mt-4 leading-relaxed text-cream/85">
              পদার্থবিজ্ঞান ১ম পত্রের নোটের ঠিক পাশেই লাইভ সিমুলেশন —
              সূত্রের মান-বসানো হিসাব, CQ-এর জীবন্ত উদ্দীপক আর টপিক ধরে
              সাজানো প্রশ্ন ব্যাংক, সব এক জায়গায়।
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/physics/work-power-energy"
                className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
              >
                ডেমো চালাও
              </Link>
            </div>
            <p className="annot mt-4 text-base">
              অধ্যায় ৫-এর পুরো ডেমো ফ্রি — প্রথমবার শুধু নাম, স্কুল আর
              মোবাইল নম্বর।
            </p>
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
          sub="স্প্রিং নিক্তিতে ভর ঝোলাও — k বদলালে প্রসারণ x = mg/k কীভাবে বদলায়, সূত্রসহ চোখে দেখো।"
        />
        <div className="mt-8 max-w-4xl">
          <HomeSpringSim />
        </div>
        <p className="annot mt-4 text-lg">
          <Link
            href="/physics/work-power-energy#s4"
            className="underline underline-offset-4 hover:text-ink"
          >
            বিস্তারিত →
          </Link>
        </p>
        <div className="mt-8 max-w-4xl">
          <HomeSpringPractice />
        </div>
      </section>

      {/* EXAM FEARS — the emotional core. Every fear is answered by a
          specific feature that exists, and the section closes INTO the
          offer: the fears are the reason the membership exists. */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            no="০২"
            label="সমস্যা"
            title="পরীক্ষার হলে তোমারও কি এই সমস্যাগুলো হয়?"
          />
          <div className="max-w-4xl">
            <FearsList />
          </div>
          <div className="mt-10 max-w-3xl border-t-2 border-ink pt-6">
            <p className="mb-4 max-w-2xl leading-relaxed text-navy/80">
              এই আটটা সমস্যার প্রতিটার উত্তর এই সাইটেই তৈরি আছে — নিচে
              হিসাবটা দেখো, তার আগে ডেমোটা নিজে চালিয়ে দেখো।
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/physics/work-power-energy"
                className="rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
              >
                ডেমো চালাও
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          no="০৩"
          label="পদ্ধতি"
          title="এবার একটু ভিন্নভাবে পড়ে দেখো।"
          sub="বইয়ের যে অংশটা বুঝতে পারছ না, সেটা সিমুলেশন করে দেখো।"
        />
        <StepsList />
      </section>

      {/* INVENTORY — proof without lying: only counts that exist on the
          site today, each checkable by clicking through. */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            no="০৪"
            label="যা যা পাচ্ছো"
            title="কথা না — হিসাবটা দেখো"
            sub="সাইটে আজ যা যা সত্যিই আছে — সংখ্যাসহ। প্রতিটা সংখ্যা লিংকে গিয়ে নিজে গুনে যাচাই করতে পারবে।"
          />
          <div className="mt-8 max-w-4xl border-t-2 border-ink">
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                অধ্যায় ৫ — কাজ, শক্তি ও ক্ষমতা
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                <span className="mono font-semibold text-ink">৮টি</span> নোট ·{" "}
                <span className="mono font-semibold text-ink">৫টি</span>{" "}
                সিমুলেশন ·{" "}
                <span className="mono font-semibold text-ink">৩টি</span> CQ
                অনুশীলন ·{" "}
                <span className="mono font-semibold text-ink">৮টি</span> MCQ ·{" "}
                <span className="mono font-semibold text-ink">৩৯১টি</span>{" "}
                প্রশ্নের ব্যাংক, টপিক অনুযায়ী সাজানো
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <span className="font-semibold text-mustard-deep">
                  ফ্রি ডেমো · পুরোটা খোলা
                </span>{" "}
                <Link
                  href="/physics/work-power-energy"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  যাও →
                </Link>
              </p>
            </div>
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                অধ্যায় ৩ — গতিবিদ্যা
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                <span className="mono font-semibold text-ink">৯টি</span> নোট ·{" "}
                <span className="mono font-semibold text-ink">৩টি</span>{" "}
                সিমুলেশন (প্রাস, v–t লেখ, নদী-নৌকা) ·{" "}
                <span className="mono font-semibold text-ink">৩টি</span> CQ ·{" "}
                <span className="mono font-semibold text-ink">৮টি</span> MCQ —
                ভূমিকা আর প্রথম নোট ফ্রি প্রিভিউ
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <span className="font-semibold text-mustard-deep">
                  মেম্বারশিপে খুলবে
                </span>{" "}
                <Link
                  href="/physics/dynamics"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  প্রিভিউ দেখো →
                </Link>
              </p>
            </div>
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                অধ্যায় ২ — ভেক্টর
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                <span className="mono font-semibold text-ink">৯টি</span> নোট ·{" "}
                <span className="mono font-semibold text-ink">৩টি</span>{" "}
                সিমুলেশন (লব্ধি, নদী-নৌকা, বৃষ্টি-ছাতা) ·{" "}
                <span className="mono font-semibold text-ink">৩টি</span> CQ ·{" "}
                <span className="mono font-semibold text-ink">৮টি</span> MCQ —
                ভূমিকা আর প্রথম নোট ফ্রি প্রিভিউ
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <span className="font-semibold text-mustard-deep">
                  মেম্বারশিপে খুলবে
                </span>{" "}
                <Link
                  href="/physics/vector"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  প্রিভিউ দেখো →
                </Link>
              </p>
            </div>
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                দুই দিকের লিংক
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                প্রতিটি প্রশ্ন থেকে তার নোটের সেই অংশে যাবে, আবার নোটে
                "প্রশ্ন দেখুন" চাপলে ওই টপিকের সব প্রশ্ন দেখাবে। একটা প্রশ্ন
                যত টপিকে আছে, তত জায়গায় থাকবে।
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <Link
                  href="/physics/work-power-energy/questions"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  ব্যাংকে দেখো →
                </Link>
              </p>
            </div>
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                পরীক্ষার হলের প্রস্তুতি
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                উত্তর যাচাই (Sanity Check), প্রশ্নে ভুল থাকলে চিনতে শেখা · CQ
                সময় ঠিক রাখা (প্রতি CQ মোটামুটি{" "}
                <span className="mono font-semibold text-ink">৩০</span> মিনিট,
                ক/খ/গ/ঘ ভাগসহ) · টাইমার দিয়ে MCQ অনুশীলন
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <Link
                  href="/physics/work-power-energy#sanity-check"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  যাচাই করা শিখে নাও →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CQ FOCUS — the one full-bleed ink section */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            dark
            no="০৫"
            label="CQ অনুশীলন — আমাদের মূল ফোকাস"
            title="CQ দেখলে ভয় পেও না। আগে উদ্দীপকটা বুঝে নাও।"
          />
          <p className="mt-4 max-w-3xl leading-relaxed text-cream/85">
            সৃজনশীল প্রশ্নে আগে তিনটা জিনিস বুঝে নাও — কী দেওয়া আছে, কী
            জানতে চায়, কোন ধারণাটা লাগবে। তারপর সমাধান। Kinetics-এ
            উদ্দীপকটাই সিমুলেশন হয়ে সামনে আসে; স্লাইডার বদলালে প্রশ্নের
            সংখ্যা আর সমাধানও সঙ্গে সঙ্গে বদলে যায়। MCQ অনুশীলনও আছে —
            মূল জোর CQ-তে।
          </p>
          <p className="mt-4 text-cream/85">
            মনে রাখো, প্রতিটি CQ-তে ক, খ, গ, ঘ মিলিয়ে{" "}
            <span className="mono text-mustard">মোট ১০ নম্বর</span> থাকে।
            উদ্দীপকটা বুঝলে অর্ধেক কাজ হয়ে যাবে।
          </p>
          <p className="annot mt-5 text-lg">
            Kinetics ‘কমন’ হবে বলে কথা দেয় না। আমরা শেখাই কিভাবে উদ্দীপক
            বুঝে নিতে হয় আর কিভাবে উত্তর ঠিক আছে কিনা যাচাই করতে হয়। নতুন
            বা কঠিন প্রশ্ন এলেও এইভাবে নিজেই ম্যানেজ করতে পারবে।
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
        <SectionTitle no="০৬" label="বিষয়সমূহ" title="তোমার HSC-এর বিষয়গুলো" />
        <SubjectsGrid />
      </section>

      {/* PRICING — home keeps only this one compact pricing button;
          all membership selling lives on the chapter pages and /membership. */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="mono text-lg text-navy/50 line-through">৳১,২০০</span>
            <span className="mono text-4xl font-semibold">৳১৯৯</span>
            <span className="font-semibold">
              স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর জুড়ে এই অফার
            </span>
            <Link
              href="/membership"
              className="rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
            >
              প্রাইসিং
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ TEASER */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle no="০৮" label="জিজ্ঞাসা" title="সাধারণ জিজ্ঞাসা" />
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

      {/* FINAL — tagline + the offer once more, compact, so a convinced
          reader never has to scroll back up. */}
      <section className="border-t-2 border-ink">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="max-w-3xl text-2xl leading-snug sm:text-3xl">
            বুঝে পড়ো। নিজে চেষ্টা করো। আত্মবিশ্বাস নিয়ে পরীক্ষায় যাও।
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-navy/75">
            বিজ্ঞানের বিষয়গুলো কঠিন লাগলে থেমো না। যেখানে আটকে যাচ্ছ,
            সেখান থেকেই আবার শুরু করো।
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/physics/work-power-energy"
              className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
            >
              ডেমো চালাও
            </Link>
          </div>
          <p className="mt-10 text-sm text-navy/60">
            <span className="font-display text-lg text-ink">Kinetics</span>,
            পড়ে বুঝো আর নিজেরা পরীক্ষা করে দেখো।
          </p>
        </div>
      </section>
    </>
  );
}
