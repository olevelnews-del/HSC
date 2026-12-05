import type { Metadata } from "next";
import { SectionTitle, steps } from "@/components/Sections";

export const metadata: Metadata = { title: "আমাদের সম্পর্কে — Kinetics" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionTitle
        kicker="ABOUT KINETICS"
        title="বিজ্ঞানকে শুধু পড়ো না — নিজেই পরীক্ষা করে বোঝো।"
      />
      <div className="mt-8 space-y-4 leading-relaxed text-navy/85">
        <p>
          Kinetics তৈরি হচ্ছে বাংলাদেশের HSC বিজ্ঞান বিভাগের শিক্ষার্থীদের
          জন্য। আমাদের মূল ধারণা সহজ: পাঠ্যবইয়ের প্রতিটি ধারণার পাশাপাশি
          থাকবে তার interactive simulation — যাতে পড়তে পড়তেই ধারণাটা নিজে
          চালিয়ে, মান বদলে, ফলাফল দেখে বুঝতে পারো।
        </p>
        <p>
          আমাদের সবচেয়ে বেশি জোর <b>CQ (সৃজনশীল প্রশ্ন)</b>-তে। উদ্দীপক
          পড়ে ঘটনাটা বোঝা, দেওয়া তথ্য থেকে সূত্র বেছে নেওয়া, আর ঘ নম্বরে
          যুক্তি দিয়ে রায় দেওয়া — এই পুরো প্রক্রিয়াটাই আমরা সিমুলেশনের
          মাধ্যমে সহজ ভাষায় শেখাই, যাতে একটি অধ্যায় শেষ করে তুমি যেকোনো
          প্রশ্ন নিজে সমাধান করতে পারো। MCQ অনুশীলনও থাকছে পাশাপাশি।
        </p>
        <p>
          Kinetics বই বা শিক্ষকের বিকল্প নয় — এটি তোমার পড়ার সঙ্গী, যা
          কঠিন ধারণাগুলোকে চোখের সামনে জীবন্ত করে তোলে।
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.name} className="rounded-3xl bg-navy p-5 text-cream">
            <p className="text-sm font-bold text-mustard">ধাপ {i + 1}</p>
            <h3 className="mt-1 text-xl font-bold">{s.name}।</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/85">{s.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-lg font-bold">
        Experience. Experiment. Understand.
      </p>
    </section>
  );
}
