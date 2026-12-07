"use client";

import { useState } from "react";

/**
 * Prediction prompt above the hero two-spring sim — Predict → Run →
 * Compare (Physics Aviary "with Prediction" / TeachSimLab pattern from
 * the 2026-12-06 simulation-sites study). Lab-styled sibling of the
 * chapter pages' PredictBox: the sim below is never locked; picking an
 * answer only reveals the compare line. The physics is the hero sim's
 * own series mode: the tension is mg in BOTH springs, so each one
 * stretches and the total stretch is the sum — more than a single
 * spring alone would give.
 */
export default function HomeHeroPredict() {
  const options = ["বাড়বে", "কমবে", "একই থাকবে"];
  const answer = 0;
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked !== null && picked === answer;

  return (
    <div className="lab-card p-4 sm:p-5">
      <p className="lab-label">আগে অনুমান করো</p>
      <p className="mt-1.5 font-semibold leading-relaxed">
        সিমটা চালানোর আগে বলো: দুটো স্প্রিং একটার নিচে আরেকটা জুড়লে
        (series) মোট প্রসারণ একটা স্প্রিংয়ের তুলনায় কেমন হবে?
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === answer;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={isPicked}
              className={`rounded-md px-3.5 py-2 text-sm font-bold ${
                picked === null
                  ? "border border-[#b9d2f2] bg-white text-[#1d4ed8] hover:border-[#2563eb]"
                  : isAnswer
                    ? "bg-[#2563eb] text-white"
                    : isPicked
                      ? "border border-[#c93a2e] bg-[#c93a2e]/10 text-[#c93a2e]"
                      : "border border-[#d9e6f5] bg-white opacity-50"
              }`}
            >
              {picked !== null && isAnswer ? "✓ " : ""}
              {picked !== null && isPicked && !isAnswer ? "✗ " : ""}
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className="mt-3 leading-relaxed text-[#33506e]" aria-live="polite">
          <span className={correct ? "font-bold text-[#102a43]" : "font-bold text-[#c93a2e]"}>
            {correct
              ? "অনুমান মিলেছে। "
              : "অনুমানটা মেলেনি — ভুল অনুমানটাই বেশি মনে থাকে। "}
          </span>
          series-এ দুটো স্প্রিংয়ের প্রতিটার ওপর দিয়েই পুরো টান mg যায়,
          তাই দুটোই নিজে নিজে বাড়ে — মোট প্রসারণ দুটোর যোগফল। নিচের সিমে
          k₁ = k₂ = 100 রেখে মিলিয়ে দেখো: মোট প্রসারণ একটা স্প্রিংয়ের
          ঠিক দ্বিগুণ। তারপর “পাশাপাশি (parallel)” মোডে গিয়ে উল্টোটা
          দেখো — সেখানে প্রসারণ কমে যায়, বল ভাগ হয়ে যায়।
        </p>
      )}
    </div>
  );
}
