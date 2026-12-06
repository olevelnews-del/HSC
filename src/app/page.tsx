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
          The H1 is the founder's exact line; the sim is the proof. */}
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
              মনে হয়?
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-cream/90">
              কঠিন না — শুধু এখনো চোখে দেখা হয়নি। বিজ্ঞানে ভালো ফল করতে হলে
              শুধু পড়লে হবে না, <span className="font-semibold text-mustard">বুঝতে হবে</span>:
              ঘটনাটা <span className="font-semibold">দেখো</span>, মান{" "}
              <span className="font-semibold">বদলাও</span>, কেন হলো{" "}
              <span className="font-semibold">বোঝো</span>, তারপর প্রশ্নে{" "}
              <span className="font-semibold">প্রয়োগ করো</span>।
            </p>
            <p className="mt-4 leading-relaxed text-cream/85">
              বইয়ের সূত্রগুলো পড়ছ, অঙ্কও করছ — তবু কিছু বিষয় পরিষ্কার হচ্ছে
              না? ডানদিকের সিমুলেশনটা নিজে চালিয়ে দেখো। আর পুরো একটা অধ্যায়
              — নোট, সিমুলেশন, CQ, MCQ আর প্রশ্ন ব্যাংকসহ — ফ্রি ডেমোতে খোলা
              আছে, লগইন ছাড়াই।
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/physics/work-power-energy"
                className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
              >
                ফ্রি ডেমো চালাও — অধ্যায় ৫ পুরোটা খোলা
              </Link>
              <Link
                href="/membership"
                className="font-semibold text-cream/85 underline underline-offset-4 hover:text-mustard"
              >
                মেম্বারশিপ দেখো →
              </Link>
            </div>
            <p className="annot mt-5 text-lg">
              আগে নিজে চালিয়ে দেখো, তারপর সিদ্ধান্ত ↓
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

      {/* EXAM FEARS — the emotional core. Every fear is answered by a
          specific feature that exists, and the section closes INTO the
          offer: the fears are the reason the membership exists. */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            no="০২"
            label="সমস্যা"
            title="পরীক্ষার হলে এই সমস্যাগুলো কি তোমারও হয়?"
            sub="প্রাইভেট পড়ছ, কোচিং করছ, বইয়ের অঙ্কও শেষ — তবু হলে গিয়ে এই আটটা জায়গায় আটকে যাও। প্রতিটার পাশে Kinetics-এর নির্দিষ্ট উত্তরটা লিখে দিলাম; লিংকে গেলেই নিজে যাচাই করে দেখতে পারবে।"
          />
          <div className="max-w-4xl">
            <FearsList />
          </div>
          <div className="mt-10 max-w-3xl border-t-2 border-ink pt-6">
            <p className="font-display text-xl leading-snug sm:text-2xl">
              খেয়াল করো — একটাও ভয়ের উত্তর "আরও বেশি মুখস্থ করো" না। উত্তর
              একটাই: ঘটনাটা চোখে দেখে বোঝা। সেটাই Kinetics-এর পুরো ব্যবস্থা —
              আর সেটা শুরু হয় ফ্রি-তে।
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href="/physics/work-power-energy"
                className="rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
              >
                আগে ফ্রি ডেমোটা শেষ করো
              </Link>
              <Link
                href="/membership"
                className="font-semibold text-mustard-deep underline underline-offset-4"
              >
                তারপর পুরো ব্যবস্থাটা নাও — মেম্বারশিপ →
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
          title="এবার একটু অন্যভাবে পড়ে দেখো।"
          sub="বইয়ের যে বিষয়টা বুঝতে সমস্যা হচ্ছে, সেটার সিমুলেশন চালাও।"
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
            sub="আজকের দিনে সাইটে যা যা সত্যিই আছে, সংখ্যাসহ। প্রতিটা সংখ্যা লিংকে গিয়ে নিজে গুনে যাচাই করতে পারবে।"
          />
          <div className="mt-8 max-w-4xl border-t-2 border-ink">
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                অধ্যায় ৫ — কাজ, শক্তি ও ক্ষমতা
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                <span className="mono font-semibold text-ink">৮টি</span> নোট ·{" "}
                <span className="mono font-semibold text-ink">৪টি</span>{" "}
                সিমুলেশন ·{" "}
                <span className="mono font-semibold text-ink">৩টি</span> CQ
                অনুশীলন ·{" "}
                <span className="mono font-semibold text-ink">৮টি</span> MCQ ·{" "}
                <span className="mono font-semibold text-ink">৩৯১টি</span>{" "}
                প্রশ্নের ব্যাংক, টপিক ধরে সাজানো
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
                দুই দিকের লিংক
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                প্রতিটা প্রশ্ন থেকে তার নোটের ঠিক ওই অংশে, আবার নোট থেকে
                "প্রশ্ন দেখুন" চাপলেই ওই টপিকের সব প্রশ্ন — একটা প্রশ্ন যত
                টপিকের, তত জায়গায়।
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <Link
                  href="/physics/work-power-energy/questions"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  ব্যাংক দেখো →
                </Link>
              </p>
            </div>
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline">
              <p className="font-display text-xl leading-snug sm:col-span-4">
                পরীক্ষার হলের প্রস্তুতি
              </p>
              <p className="leading-relaxed text-navy/80 sm:col-span-6">
                উত্তর যাচাই (Sanity Check) — প্রশ্নে ভুল থাকলে ধরার উপায় · CQ
                সময়-পরিকল্পনা (প্রতি CQ প্রায়{" "}
                <span className="mono font-semibold text-ink">৩০</span> মিনিট,
                ক/খ/গ/ঘ ভাগসহ) · টাইমারসহ MCQ অনুশীলন
              </p>
              <p className="sm:col-span-2 sm:text-right">
                <Link
                  href="/physics/work-power-energy#sanity-check"
                  className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
                >
                  যাচাই শেখো →
                </Link>
              </p>
            </div>
          </div>
          <p className="annot mt-5 max-w-2xl text-lg">
            আর অধ্যায় আসছে পর্যায়ক্রমে — নতুন অধ্যায় এলেই এই একই
            মেম্বারশিপে খুলবে, বাড়তি খরচ ছাড়া →
          </p>
        </div>
      </section>

      {/* CQ FOCUS — the one full-bleed ink section */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            dark
            no="০৫"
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
        <SectionTitle no="০৬" label="বিষয়সমূহ" title="তোমার HSC-এর বিষয়গুলো" />
        <SubjectsGrid />
      </section>

      {/* OFFER — the natural conclusion of the fears section above. */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            no="০৭"
            label="মেম্বারশিপ"
            title="ভয়গুলোর উত্তর এক জায়গায় — পুরো ব্যবস্থাটা"
            sub="ফ্রি ডেমোতে অধ্যায় ৫ দিয়ে শুরু করেছ। মেম্বারশিপে বাকি অধ্যায়গুলোও একইভাবে খুলবে — নোটের পাশে সিমুলেশন, প্রশ্নের পাশে নোট, সব লিংক করা। এককালীন পেমেন্ট, মাসে মাসে নয়।"
          />
          <div className="mt-8 max-w-3xl">
            <ul className="border-t border-line">
              <li className="border-b border-line py-3 leading-relaxed">
                <span className="font-semibold">অধ্যায় ৩ (গতিবিদ্যা) পুরোটা</span>{" "}
                — ৯টি নোট, ৩টি সিমুলেশন, CQ ও MCQ; এখন শুধু প্রিভিউ খোলা
              </li>
              <li className="border-b border-line py-3 leading-relaxed">
                <span className="font-semibold">এরপরের প্রতিটা নতুন অধ্যায়</span>{" "}
                — প্রকাশের সঙ্গে সঙ্গে একই মেম্বারশিপে, বাড়তি খরচ ছাড়া
              </li>
              <li className="border-b border-line py-3 leading-relaxed">
                <span className="font-semibold">অধ্যায় ৫ সবসময় ফ্রি</span> —
                মেম্বারশিপ না নিলেও ডেমো অধ্যায়টা সবার জন্য খোলা থাকবে
              </li>
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="mono text-lg text-navy/50 line-through">৳১,২০০</span>
            <span className="mono text-4xl font-semibold">৳১৯৯</span>
            <span className="font-semibold">
              স্বাধীনতার মাস উপলক্ষে — পুরো ডিসেম্বর জুড়ে এই অফার
            </span>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-navy/75">
            অনলাইন পেমেন্ট এখনো সক্রিয় হয়নি — আপাতত WhatsApp-এ মেসেজ করলেই
            মেম্বারশিপ নেওয়া যাবে।
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/membership"
              className="rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
            >
              মেম্বারশিপের বিবরণ দেখো
            </Link>
            <a
              href="https://wa.me/8801616200174"
              className="rounded-md border border-ink px-6 py-3 font-bold text-ink hover:bg-mustard hover:text-navy"
            >
              WhatsApp: 01616200174
            </a>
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
            বুঝে পড়ো। নিজে করে দেখো। আত্মবিশ্বাস নিয়ে পরীক্ষায় বসো।
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-navy/75">
            বিজ্ঞানের বিষয়গুলো কঠিন মনে হলে থেমে যেয়ো না। যে জায়গায় আটকে
            যাচ্ছ, সেখান থেকেই আবার শুরু করো।
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/physics/work-power-energy"
              className="rounded-md bg-mustard px-6 py-3 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
            >
              ফ্রি ডেমো চালাও
            </Link>
            <p className="leading-relaxed">
              <span className="mono text-navy/50 line-through">৳১,২০০</span>{" "}
              <span className="mono text-xl font-semibold">৳১৯৯</span>{" "}
              <span className="text-navy/75">
                — স্বাধীনতার মাস উপলক্ষে, পুরো ডিসেম্বর জুড়ে।
              </span>{" "}
              <Link
                href="/membership"
                className="font-semibold whitespace-nowrap text-mustard-deep underline underline-offset-4"
              >
                মেম্বারশিপ নাও →
              </Link>
            </p>
          </div>
          <p className="mt-10 text-sm text-navy/60">
            <span className="font-display text-lg text-ink">Kinetics</span> —
            পড়ো বুঝে, পরীক্ষা করো নিজে।
          </p>
        </div>
      </section>
    </>
  );
}
