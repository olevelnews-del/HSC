import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Practice block under the home hanging-spring sim: three real bank
 * exercises on springs, each with its provenance stated and the worked
 * answer hidden behind a "উত্তর দেখো" <details>. The numbers are the
 * same ones verified in python/test_physics.py (bank C-31, A-12, F-102
 * families) — exercise 2 is exactly the scene the sim above draws, so a
 * student can set m = 1.2 kg, k = 147 in the sim and check the stretch.
 */

function Exercise({
  source,
  children,
  answer,
  note,
}: {
  source: string;
  children: ReactNode;
  answer: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <p className="text-sm font-semibold text-mustard-deep">{source}</p>
      <p className="mt-1 leading-relaxed">{children}</p>
      <details className="mt-2">
        <summary className="cursor-pointer text-sm font-bold text-mustard-deep underline-offset-4 hover:underline">
          উত্তর দেখো
        </summary>
        <div className="mt-2 border border-line border-l-4 border-l-mustard bg-cream-2 px-4 py-3 text-sm leading-relaxed">
          {answer}
          {note && <p className="mt-2 text-navy/75">{note}</p>}
        </div>
      </details>
    </div>
  );
}

export default function HomeSpringPractice() {
  return (
    <div className="rounded-md border border-line bg-card p-5 sm:p-6">
      <p className="text-sm font-semibold text-mustard-deep">
        অনুশীলনী · নিজে করে মেলাও
      </p>
      <h4 className="mt-1 text-lg font-bold">স্প্রিংয়ের অনুশীলনী</h4>

      <div className="mt-2 divide-y divide-line">
        <Exercise
          source="বোর্ড MCQ · চট্টগ্রাম বোর্ড ২০১৯"
          answer={
            <p>
              k = F/x = 5 / 0.10 ={" "}
              <span className="font-mono font-bold">50 N/m</span>। সঞ্চিত
              শক্তি U = ½kx² = ½ × 50 × 0.10² ={" "}
              <span className="font-mono font-bold">0.25 J</span>।
            </p>
          }
        >
          কোনো স্প্রিংকে 5 N বল দ্বারা টেনে 10 cm প্রসারিত করা হলে, স্প্রিং
          ধ্রুবক কত হবে?
        </Exercise>

        <Exercise
          source="গাণিতিক · ঠিক এই সিমের ঘটনা"
          answer={
            <p>
              সাম্যাবস্থায় mg = kx, তাই k = 1.2 × 9.8 / 0.08 ={" "}
              <span className="font-mono font-bold">147 N/m</span>; U = ½kx² =
              ½ × 147 × 0.08² ={" "}
              <span className="font-mono font-bold">0.47 J</span>।
            </p>
          }
          note="সিমে m = 1.2 kg আর k = 147 বসিয়ে মিলিয়ে দেখো।"
        >
          একটি খাড়া স্প্রিংয়ে 1.2 kg ভরের বস্তু জুড়ে দেয়ায় স্প্রিংটি
          0.08 m প্রসারিত হয়। স্প্রিং ধ্রুবক ও সঞ্চিত স্থিতি শক্তি নির্ণয়
          করো।
        </Exercise>

        <Exercise
          source="গাণিতিক"
          answer={
            <p>
              k = 500 / 0.10 ={" "}
              <span className="font-mono font-bold">5000 N/m</span>; W = ½kx²
              = ½ × 5000 × 0.20² ={" "}
              <span className="font-mono font-bold">100 J</span>।
            </p>
          }
        >
          একটি স্প্রিংকে 10 cm প্রসারিত করতে 500 N বল প্রয়োজন। স্প্রিংটিকে
          20 cm প্রসারিত করতে কৃতকাজের পরিমাণ নির্ণয় করো।
        </Exercise>
      </div>

      <div className="mt-4 border-t border-line pt-3">
        <Link
          href="/physics/work-power-energy/questions/topic/spring"
          className="font-semibold text-mustard-deep underline underline-offset-4"
        >
          স্প্রিং টপিকের সব প্রশ্ন (৫৪টি) →
        </Link>
      </div>
    </div>
  );
}
